from django.contrib import admin
from .models import Incident,PatientConditionUpdate


@admin.register(Incident)
class IncidentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "reporter",
        "assigned_ambulance",
        "status",
        "created_at",
    )

    list_filter = ("status", "created_at")
    search_fields = ("description", "reporter__username")

@admin.register(PatientConditionUpdate)
class PatientConditionUpdateAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "incident",
        "ambulance",
        "patient_condition",
        "created_at",
    )
    list_filter = ("patient_condition", "created_at")
    search_fields = ("incident__id", "ambulance__username")