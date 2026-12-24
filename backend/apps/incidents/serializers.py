from rest_framework import serializers
from .models import Incident


class IncidentCreateSerializer(serializers.ModelSerializer):

    latitude = serializers.FloatField(
        min_value=-90,
        max_value=90
    )

    longitude = serializers.FloatField(
        min_value=-180,
        max_value=180
    )

    class Meta:
        model = Incident
        fields = [
            "id",
            "description",
            "latitude",
            "longitude",
            "status",
            "patient_condition",
            "created_at",
        ]

        read_only_fields = [
            "id",
            "status",
            "patient_condition",
            "created_at",
        ]

    def create(self, validated_data):
        return Incident.objects.create(
            reporter=self.context["request"].user,
            **validated_data
        )