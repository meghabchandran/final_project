from rest_framework import serializers
from .models import Incident,PatientConditionUpdate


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

class IncidentMonitoringSerializer(serializers.ModelSerializer):

    reporter_username = serializers.CharField(
        source="reporter.username",
        read_only=True
    )

    ambulance_username = serializers.CharField(
        source="assigned_ambulance.username",
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = Incident
        fields = [
            "id",
            "reporter_username",
            "description",
            "latitude",
            "longitude",
            "status",
            "patient_condition",
            "ambulance_username",
            "created_at",
            "updated_at",
            "committed_at",
            "closed_at",
        ]

class IncidentAvailableSerializer(serializers.ModelSerializer):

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

class IncidentClaimSerializer(serializers.ModelSerializer):

    ambulance_username = serializers.CharField(
        source="assigned_ambulance.username",
        read_only=True
    )

    class Meta:
        model = Incident
        fields = [
            "id",
            "status",
            "assigned_ambulance",
            "ambulance_username",
            "committed_at",
        ]

class PatientConditionUpdateSerializer(serializers.ModelSerializer):

    ambulance_username = serializers.CharField(
        source="ambulance.username",
        read_only=True
    )

    class Meta:
        model = PatientConditionUpdate
        fields = [
            "id",
            "incident",
            "ambulance_username",
            "patient_condition",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "incident",
            "ambulance_username",
            "created_at",
        ]

class IncidentClosureSerializer(serializers.ModelSerializer):

    class Meta:
        model = Incident
        fields = [
            "id",
            "status",
            "closed_at",
        ]
        read_only_fields = fields