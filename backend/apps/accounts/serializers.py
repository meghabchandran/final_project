from rest_framework import serializers
from django.contrib.auth import get_user_model


User = get_user_model()


class UserRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        trim_whitespace=False
    )

    password_confirm = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'password',
            'password_confirm',
            'first_name',
            'last_name',
            'email',
            'phone',
        ]

        extra_kwargs = {
            'id': {'read_only': True},
            'email': {'required': True},
            'first_name': {'required': True},
        }

    def validate_email(self, value):
        value = value.strip().lower()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({
                'password_confirm': 'Passwords do not match.'
            })

        return data

    def create(self, validated_data):

        validated_data.pop('password_confirm')

        password = validated_data.pop('password')

        user = User.objects.create_user(
            password=password,
            role='public',
            **validated_data
        )

        return user



class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'role',
            'phone',
            'latitude',
            'longitude',
            'speciality',
            'rating',
            'must_change_password',
        ]

        read_only_fields = [
            'id',
            'username',
            'role',
            'rating',
            'must_change_password',
        ]


class TrafficStaffCreateSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        trim_whitespace=False
    )

    password_confirm = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    class Meta:
        model = User

        fields = [
            "id",
            "username",
            "first_name",
            "last_name",
            "email",
            "phone",
            "password",
            "password_confirm",
        ]

        extra_kwargs = {
            "id": {"read_only": True},
            "email": {"required": True},
            "first_name": {"required": True},
        }

    def validate_email(self, value):
        value = value.strip().lower()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return value

    def validate(self, data):
        if data["password"] != data["password_confirm"]:
            raise serializers.ValidationError({
                "password_confirm": "Passwords do not match."
            })

        return data

    def create(self, validated_data):
        validated_data.pop("password_confirm")
        password = validated_data.pop("password")

        return User.objects.create_user(
            password=password,
            role="traffic_staff",
            created_by=self.context["request"].user,
            must_change_password=True,
            **validated_data
        )
