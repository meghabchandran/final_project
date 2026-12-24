from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .permissions import IsCitizen,IsAmbulance
from .serializers import (
    IncidentCreateSerializer,
    IncidentMonitoringSerializer,
    IncidentAvailableSerializer,
    IncidentClaimSerializer
)
from .models import Incident
from apps.accounts.permissions import IsTrafficAdmin,HasCompletedPasswordChange
from django.db import transaction
from django.utils import timezone



class IncidentCreateView(APIView):

    permission_classes = [IsAuthenticated, IsCitizen]

    def post(self, request):

        serializer = IncidentCreateSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            incident = serializer.save()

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