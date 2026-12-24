from django.contrib import admin
from .models import Incident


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