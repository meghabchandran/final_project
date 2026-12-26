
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


class HasCompletedPasswordChange(BasePermission):
    """
    Allows access only if the user has changed their temporary password.
    """

    message = "You must change your temporary password before accessing this resource."

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and not request.user.must_change_password
        )


class IsTrafficStaff(BasePermission):
    """
    Allows access only to authenticated Traffic Staff users.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "traffic_staff"
        )
