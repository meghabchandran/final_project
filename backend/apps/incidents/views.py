from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .permissions import IsCitizen,IsAmbulance
from .serializers import (
    IncidentCreateSerializer,
    IncidentMonitoringSerializer,
    IncidentAvailableSerializer,
    IncidentClaimSerializer,
    PatientConditionUpdateSerializer,
    IncidentClosureSerializer
)
from .models import Incident,PatientConditionUpdate
from apps.accounts.permissions import IsTrafficAdmin,HasCompletedPasswordChange
from django.db import transaction
from django.utils import timezone
from .notification_helpers import notify_incident_group



class IncidentCreateView(APIView):

    permission_classes = [IsAuthenticated, IsCitizen]

    def post(self, request):
        serializer = IncidentCreateSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            with transaction.atomic():
                incident = serializer.save()

                notify_incident_group(
                    incident,
                    "traffic",
                    "A new emergency incident has been reported.",
                    "incident_new",
                )

                notify_incident_group(
                    incident,
                    "ambulance",
                    "A new emergency incident is available for claiming.",
                    "incident_new",
                )

            return Response(
                IncidentCreateSerializer(incident).data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class CitizenIncidentHistoryView(APIView):

    permission_classes = [IsAuthenticated, IsCitizen]

    def get(self, request):

        incidents = Incident.objects.filter(
            reporter=request.user
        ).order_by("-created_at")

        serializer = IncidentCreateSerializer(
            incidents,
            many=True
        )

        return Response(serializer.data, status=status.HTTP_200_OK)

class TrafficAdminIncidentMonitoringView(APIView):

    permission_classes = [IsAuthenticated, IsTrafficAdmin]

    def get(self, request):

        incidents = Incident.objects.select_related(
            "reporter",
            "assigned_ambulance"
        ).order_by("-created_at")

        serializer = IncidentMonitoringSerializer(
            incidents,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

class AmbulanceAvailableIncidentView(APIView):

    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsAmbulance,
    ]

    def get(self, request):

        incidents = Incident.objects.filter(
            status="reported",
            assigned_ambulance__isnull=True
        ).order_by("-created_at")

        serializer = IncidentAvailableSerializer(
            incidents,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

class AmbulanceClaimIncidentView(APIView):

    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsAmbulance,
    ]

    def post(self, request, incident_id):

        try:
            with transaction.atomic():

                incident = Incident.objects.select_for_update().get(
                    pk=incident_id
                )

                # Check whether the incident is still available
                if (
                    incident.status != "reported"
                    or incident.assigned_ambulance is not None
                ):
                    return Response(
                        {
                            "detail": "This incident is no longer available."
                        },
                        status=status.HTTP_409_CONFLICT
                    )

                # Assign the incident to the requesting ambulance
                incident.assigned_ambulance = request.user
                incident.status = "committed"
                incident.committed_at = timezone.now()

                incident.save(
                    update_fields=[
                        "assigned_ambulance",
                        "status",
                        "committed_at",
                        "updated_at",
                    ]
                )

                notify_incident_group(
                    incident,
                    "traffic",
                    f"Ambulance {request.user.username} has claimed an incident.",
                    "incident_committed",
                )

        except Incident.DoesNotExist:
            return Response(
                {"detail": "Incident not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = IncidentClaimSerializer(incident)

        return Response(
            {
                "message": "Incident successfully claimed.",
                "incident": serializer.data,
            },
            status=status.HTTP_200_OK
        )

class AmbulancePatientConditionUpdateView(APIView):

    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsAmbulance,
    ]

    def patch(self, request, incident_id):

        serializer = PatientConditionUpdateSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        with transaction.atomic():

            try:
                incident = Incident.objects.select_for_update().get(
                    pk=incident_id
                )
            except Incident.DoesNotExist:
                return Response(
                    {"detail": "Incident not found."},
                    status=status.HTTP_404_NOT_FOUND
                )

            # Only the ambulance assigned to this incident can update it.
            if incident.assigned_ambulance_id != request.user.id:
                return Response(
                    {
                        "detail": (
                            "You are not assigned to this incident."
                        )
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            # Do not allow updates after the incident is closed/cancelled.
            if incident.status in ["closed", "cancelled"]:
                return Response(
                    {
                        "detail": (
                            "Patient condition cannot be updated "
                            "for a closed or cancelled incident."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            condition = serializer.validated_data["patient_condition"]

            # Update the current condition on the incident.
            incident.patient_condition = condition
            incident.save(update_fields=["patient_condition", "updated_at"])

            # Preserve the condition change in the history table.
            condition_update = PatientConditionUpdate.objects.create(
                incident=incident,
                ambulance=request.user,
                patient_condition=condition,
            )

            notify_incident_group(
                incident,
                "traffic",
                f"Patient condition updated to {condition} for incident #{incident.id}.",
                "condition_updated",
            )

        response_serializer = PatientConditionUpdateSerializer(
            condition_update
        )

        return Response(
            {
                "message": "Patient condition updated successfully.",
                "update": response_serializer.data,
            },
            status=status.HTTP_200_OK
        )

class AmbulanceCloseIncidentView(APIView):

    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsAmbulance,
    ]

    def post(self, request, incident_id):

        with transaction.atomic():

            try:
                incident = Incident.objects.select_for_update().get(
                    pk=incident_id
                )
            except Incident.DoesNotExist:
                return Response(
                    {"detail": "Incident not found."},
                    status=status.HTTP_404_NOT_FOUND
                )

            # Only the assigned ambulance can close the incident.
            if incident.assigned_ambulance_id != request.user.id:
                return Response(
                    {
                        "detail": (
                            "You are not assigned to this incident."
                        )
                    },
                    status=status.HTTP_403_FORBIDDEN
                )

            # Closure is allowed only after hospital selection.
            if incident.status != "hospital_selected":
                return Response(
                    {
                        "detail": (
                            "Only incidents with a selected hospital "
                            "can be closed."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            incident.status = "closed"
            incident.closed_at = timezone.now()

            incident.save(
                update_fields=[
                    "status",
                    "closed_at",
                    "updated_at",
                ]
            )

            notify_incident_group(
                incident,
                "traffic",
                f"Incident #{incident.id} has been successfully closed.",
                "incident_closed",
            )

        serializer = IncidentClosureSerializer(incident)

        return Response(
            {
                "message": "Incident successfully closed.",
                "incident": serializer.data,
            },
            status=status.HTTP_200_OK
        )