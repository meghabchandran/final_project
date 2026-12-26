from django.urls import path
from .views import (
    IncidentCreateView,
    CitizenIncidentHistoryView,
    TrafficAdminIncidentMonitoringView,
    AmbulanceAvailableIncidentView,
    AmbulanceClaimIncidentView,
    AmbulancePatientConditionUpdateView,
    AmbulanceCloseIncidentView,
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

    path(
        "<int:incident_id>/claim/",
        AmbulanceClaimIncidentView.as_view(),
        name="ambulance-claim-incident"
    ),

    path(
        "<int:incident_id>/condition/",
        AmbulancePatientConditionUpdateView.as_view(),
        name="ambulance-patient-condition-update"
    ),

    path(
        "<int:incident_id>/close/",
        AmbulanceCloseIncidentView.as_view(),
        name="ambulance-close-incident"
    ),
]