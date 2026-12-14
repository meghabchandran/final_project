from django.urls import path
from .views import (
    UserRegistrationView,
    UserLoginView,
    CookieTokenRefreshView,
    UserLogoutView,
    csrf_token_view
)
urlpatterns = [
    path(
        'register/',
        UserRegistrationView.as_view(),
        name='user-register'
    ),
    path(
        'login/',
        UserLoginView.as_view(),
        name='user-login'
    ),
    path(
        'token/refresh/',
        CookieTokenRefreshView.as_view(),
        name='token-refresh'
    ),
    path(
        'csrf/',
        csrf_token_view,
        name='csrf-token'
    ),
    path(
        'logout/',
        UserLogoutView.as_view(),
        name='user-logout'
    ),
]