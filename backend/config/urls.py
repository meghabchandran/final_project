"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
"""

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Accounts API
    path('api/accounts/', include('apps.accounts.urls')),

    # Notifications API
    path('api/notifications/', include('apps.notifications.urls')),

    # Incidents API
    path('api/incidents/', include('apps.incidents.urls')),
]