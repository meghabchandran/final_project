
from django.conf import settings
from django.db import models


class Incident(models.Model):

    STATUS_CHOICES = [
        ("reported", "Reported"),
        ("committed", "Ambulance Committed"),
        ("hospital_selected", "Hospital Selected"),
        ("closed", "Closed"),
        ("cancelled", "Cancelled"),
    ]

    PATIENT_CONDITION_CHOICES = [
        ("unknown", "Unknown"),
        ("stable", "Stable"),
        ("serious", "Serious"),
        ("critical", "Critical"),
    ]

    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="reported_incidents",
    )

    assigned_ambulance = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="assigned_incidents",
        limit_choices_to={"role": "ambulance"},
    )

    description = models.TextField()

    latitude = models.FloatField()
    longitude = models.FloatField()

    status = models.CharField(
        max_length=30,
        choices=STATUS_CHOICES,
        default="reported",
    )

    patient_condition = models.CharField(
        max_length=20,
        choices=PATIENT_CONDITION_CHOICES,
        default="unknown",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    committed_at = models.DateTimeField(null=True, blank=True)
    closed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Incident #{self.pk} - {self.status}"

class PatientConditionUpdate(models.Model):

    CONDITION_CHOICES = [
        ("unknown", "Unknown"),
        ("stable", "Stable"),
        ("serious", "Serious"),
        ("critical", "Critical"),
    ]

    incident = models.ForeignKey(
        Incident,
        on_delete=models.CASCADE,
        related_name="condition_updates",
    )

    ambulance = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="patient_condition_updates",
        limit_choices_to={"role": "ambulance"},
    )

    patient_condition = models.CharField(
        max_length=20,
        choices=CONDITION_CHOICES,
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return (
            f"Incident #{self.incident_id} - "
            f"{self.patient_condition}"
        )