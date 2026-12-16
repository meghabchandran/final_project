
from rest_framework.permissions import BasePermission


class IsTrafficAdmin(BasePermission):
    """
    Allows access only to authenticated Traffic Admin users.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "traffic_admin"
        )
