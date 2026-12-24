from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .permissions import IsCitizen
from .serializers import IncidentCreateSerializer
from .models import Incident
from apps.accounts.permissions import IsTrafficAdmin
from .serializers import IncidentMonitoringSerializer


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