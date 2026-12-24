from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .permissions import IsCitizen
from .serializers import IncidentCreateSerializer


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