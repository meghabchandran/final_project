from django.urls import path
from .views import (
    IncidentCreateView,
    CitizenIncidentHistoryView,
)

urlpatterns = [
    path("", IncidentCreateView.as_view(), name="incident-create"),

    path(
        "my/",
        CitizenIncidentHistoryView.as_view(),
        name="citizen-incident-history"
    ),
]