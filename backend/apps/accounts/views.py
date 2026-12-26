
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from django.contrib.auth import authenticate
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect

from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.serializers import TokenRefreshSerializer
from rest_framework_simplejwt.exceptions import TokenError

from django.contrib.auth import get_user_model
from rest_framework_simplejwt.settings import api_settings

from .serializers import (
    UserRegistrationSerializer,
    UserProfileSerializer,
    TrafficStaffCreateSerializer,
    AmbulanceCreateSerializer,
    HospitalCreateSerializer,
    ChangePasswordSerializer
)
from rest_framework.permissions import AllowAny, IsAuthenticated
from .permissions import (
    IsTrafficAdmin,
    IsTrafficStaff,
    HasCompletedPasswordChange
)


@method_decorator(csrf_protect, name='dispatch')
class UserRegistrationView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):

        serializer = UserRegistrationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            user = serializer.save()

            return Response(
                {
                    "message": "Registration successful.",
                    "user": UserProfileSerializer(user).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

@method_decorator(csrf_protect, name='dispatch')
class UserLoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):

        username = request.data.get("username")
        password = request.data.get("password")

        # Check required fields
        if not username or not password:
            return Response(
                {"error": "Username and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Verify user credentials
        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {"error": "Invalid username or password."},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not user.is_active:
            return Response(
                {"error": "This account is inactive."},
                status=status.HTTP_403_FORBIDDEN
            )

        # Generate JWT tokens
        refresh = RefreshToken.for_user(user)
        access = refresh.access_token

        # Prepare response
        response = Response(
            {
                "message": "Login successful.",
                "user": UserProfileSerializer(user).data
            },
            status=status.HTTP_200_OK
        )

        # Set access token cookie
        response.set_cookie(
            key="access_token",
            value=str(access),
            httponly=True,
            secure=not settings.DEBUG,  # True in production with HTTPS
            samesite="Lax",
            path="/",
            max_age=900
        )

        # Set refresh token cookie
        response.set_cookie(
            key="refresh_token",
            value=str(refresh),
            httponly=True,
            secure=not settings.DEBUG,  # True in production with HTTPS
            samesite="Lax",
            path="/",
            max_age=86400
        )

        return response


class CurrentUserView(APIView):
    """
    Returns the profile of the currently authenticated user.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserProfileSerializer(request.user)

        return Response(
            {
                "user": serializer.data
            },
            status=status.HTTP_200_OK
        )


@method_decorator(csrf_protect, name='dispatch')
class CookieTokenRefreshView(APIView):

    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):

        # 1. Get refresh token from HttpOnly cookie
        refresh_token = request.COOKIES.get("refresh_token")

        if not refresh_token:
            return Response(
                {"error": "Refresh token not found."},
                status=status.HTTP_401_UNAUTHORIZED
            )

        try:
            # 2. Validate token signature, expiry and blacklist status
            token = RefreshToken(refresh_token)

            # 3. Identify the user associated with this token
            user_id = token.get(api_settings.USER_ID_CLAIM)

            User = get_user_model()

            user = User.objects.filter(
                **{
                    api_settings.USER_ID_FIELD: user_id
                }
            ).first()

            # 4. Reject missing or inactive users
            if user is None or not user.is_active:
                return Response(
                    {"error": "This account is inactive or no longer exists."},
                    status=status.HTTP_401_UNAUTHORIZED
                )

            # 5. Generate new tokens
            serializer = TokenRefreshSerializer(
                data={"refresh": refresh_token}
            )

            serializer.is_valid(raise_exception=True)

        except TokenError:
            return Response(
                {"error": "Invalid or expired refresh token."},
                status=status.HTTP_401_UNAUTHORIZED
            )

        data = serializer.validated_data

        response = Response(
            {"message": "Token refreshed successfully."},
            status=status.HTTP_200_OK
        )

        # 6. Set new access token cookie
        response.set_cookie(
            key="access_token",
            value=data["access"],
            httponly=True,
            secure=not settings.DEBUG,
            samesite="Lax",
            path="/",
            max_age=900
        )

        # 7. Update refresh token cookie after rotation
        if "refresh" in data:
            response.set_cookie(
                key="refresh_token",
                value=data["refresh"],
                httponly=True,
                secure=not settings.DEBUG,
                samesite="Lax",
                path="/",
                max_age=86400
            )

        return response


@ensure_csrf_cookie
def csrf_token_view(request):
    return JsonResponse({
        "message": "CSRF cookie set successfully."
    })


@method_decorator(csrf_protect, name='dispatch')
class UserLogoutView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()

            except TokenError:
                pass

        response = Response(
            {"message": "Logout successful."},
            status=status.HTTP_200_OK
        )

        response.delete_cookie(
            "access_token",
            path="/",
            samesite="Lax"
        )

        response.delete_cookie(
            "refresh_token",
            path="/",
            samesite="Lax"
        )

        return response


class TrafficStaffCreateView(APIView):
    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsTrafficAdmin
    ]

    def post(self, request):
        serializer = TrafficStaffCreateSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            staff = serializer.save()

            return Response(
                {
                    "message": "Traffic Staff account created successfully.",
                    "user": UserProfileSerializer(staff).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AmbulanceCreateView(APIView):
    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsTrafficStaff
    ]

    def post(self, request):
        serializer = AmbulanceCreateSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            ambulance = serializer.save()
            return Response(
                {
                    "message": "Ambulance account created successfully.",
                    "user": UserProfileSerializer(ambulance).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class HospitalCreateView(APIView):
    permission_classes = [
        IsAuthenticated,
        HasCompletedPasswordChange,
        IsTrafficStaff
    ]

    def post(self, request):
        serializer = HospitalCreateSerializer(
            data=request.data,
            context={"request": request}
        )

        if serializer.is_valid():
            hospital = serializer.save()
            return Response(
                {
                    "message": "Hospital account created successfully.",
                    "user": UserProfileSerializer(hospital).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


@method_decorator(csrf_protect, name='dispatch')
class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = ChangePasswordSerializer(
            data=request.data,
            context={"request": request}
        )

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        user = request.user
        new_password = serializer.validated_data["new_password"]

        # Save the new password
        user.set_password(new_password)
        user.must_change_password = False
        user.save(update_fields=["password", "must_change_password"])

        # Invalidate the refresh token
        refresh_token = request.COOKIES.get("refresh_token")

        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()
            except TokenError:
                pass

        # Clear authentication cookies
        response = Response(
            {
                "message": "Password changed successfully. Please log in again."
            },
            status=status.HTTP_200_OK
        )

        response.delete_cookie(
            "access_token",
            path="/",
            samesite="Lax"
        )

        response.delete_cookie(
            "refresh_token",
            path="/",
            samesite="Lax"
        )

        return response
