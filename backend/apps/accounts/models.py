
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    ROLE_CHOICES = [
        ("traffic_admin", "Traffic Admin"),
        ("traffic_staff", "Traffic Staff"),
        ("public", "Citizen"),
        ("ambulance", "Ambulance"),
        ("hospital", "Hospital"),
    ]

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES
    )

    phone = models.CharField(
        max_length=15,
        blank=True
    )

    latitude = models.FloatField(
        null=True,
        blank=True
    )

    longitude = models.FloatField(
        null=True,
        blank=True
    )

    # Hospital-specific information
    speciality = models.CharField(
        max_length=100,
        blank=True
    )

    rating = models.FloatField(
        null=True,
        blank=True
    )

    # Account management
    created_by = models.ForeignKey(
        "self",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="created_staff"
    )

    must_change_password = models.BooleanField(
        default=False
    )

    def __str__(self):
        return f"{self.username} ({self.role})"
