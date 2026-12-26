from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.contrib.auth import get_user_model
from django.utils import timezone

from .consumers import role_group
from .models import Notification


def _payload(message, event_type, data):
    return {
        "event_type": event_type,
        "message": message,
        "data": data or {},
        "timestamp": timezone.now().isoformat(),
    }


def notify_user(user, message, event_type="info", data=None):
    Notification.objects.create(
        user=user, message=message, event_type=event_type, data=data or {}
    )
    async_to_sync(get_channel_layer().group_send)(
        f"user_{user.id}",
        {"type": "notify", "payload": _payload(message, event_type, data)},
    )


def notify_group(role, message, event_type="info", data=None):
    User = get_user_model()
    if role == "traffic":
        users = User.objects.filter(role__in=["traffic_admin", "traffic_staff"])
    else:
        users = User.objects.filter(role=role)
    Notification.objects.bulk_create(
        [
            Notification(user=u, message=message, event_type=event_type, data=data or {})
            for u in users
        ]
    )
    async_to_sync(get_channel_layer().group_send)(
        role_group(role),
        {"type": "notify", "payload": _payload(message, event_type, data)},
    )