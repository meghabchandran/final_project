
import logging

from django.db import transaction

from apps.notifications.services import notify_group

logger = logging.getLogger(__name__)


def notify_incident_group(incident, role, message, event_type):
    """
    Schedule a group notification after the current database transaction commits.
    Notification failures must not affect the incident operation.
    """
    incident_id = incident.pk

    def send_notification():
        try:
            notify_group(
                role,
                message,
                event_type=event_type,
                data={"incident_id": incident_id},
            )
        except Exception:
            logger.exception(
                "Failed to send %s notification for incident %s",
                event_type,
                incident_id,
            )

    transaction.on_commit(send_notification)
