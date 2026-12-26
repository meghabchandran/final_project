
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    fieldsets = UserAdmin.fieldsets + (
        ("IntelliTraffic Information", {
            "fields": (
                "role",
                "phone",
                "latitude",
                "longitude",
                "speciality",
                "rating",
                "created_by",
                "must_change_password",
            )
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ("IntelliTraffic Information", {
            "fields": (
                "role",
                "phone",
                "created_by",
                "must_change_password",
            )
        }),
    )

    list_display = (
        "username",
        "email",
        "role",
        "created_by",
        "must_change_password",
        "is_active",
    )

    list_filter = (
        "role",
        "must_change_password",
        "is_active",
    )
