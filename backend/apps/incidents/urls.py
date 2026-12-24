from django.urls import path
from .views import (
    IncidentCreateView,
    CitizenIncidentHistoryView,
    TrafficAdminIncidentMonitoringView,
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
]