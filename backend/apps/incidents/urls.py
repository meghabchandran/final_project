from django.urls import path
from .views import (
    IncidentCreateView,
    CitizenIncidentHistoryView,
    TrafficAdminIncidentMonitoringView,
    AmbulanceAvailableIncidentView,
)

urlpatterns = [
    path("", IncidentCreateView.as_view(), name="incident-create"),

    path(
        "my/",
        CitizenIncidentHistoryView.as_view(),
        name="citizen-incident-history"
    ),

    path(
        "monitor/",
        TrafficAdminIncidentMonitoringView.as_view(),
        name="traffic-admin-incident-monitoring"
    ),

    path(
        "available/",
        AmbulanceAvailableIncidentView.as_view(),
        name="ambulance-available-incidents"
    ),
]