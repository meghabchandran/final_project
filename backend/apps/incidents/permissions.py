from rest_framework.permissions import BasePermission


class IsCitizen(BasePermission):
    """
    Allows access only to authenticated citizen users.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "public"
        )

class IsAmbulance(BasePermission):
    """
    Allows access only to authenticated ambulance users.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == "ambulance"
        )