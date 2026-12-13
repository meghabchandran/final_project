
from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class UserRegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'password',
            'first_name',
            'last_name',
            'email',
            'role',
            'phone',
            'latitude',
            'longitude',
            'speciality',
        ]

        extra_kwargs = {
            'email': {'required': True},
            'first_name': {'required': True},
        }

    def validate_role(self, value):
        allowed_roles = [
            'public',
            'ambulance',
            'hospital',
        ]

        if value not in allowed_roles:
            raise serializers.ValidationError(
                "This role cannot register through public registration."
            )

        return value

    def create(self, validated_data):

        password = validated_data.pop('password')

        user = User(**validated_data)

        user.set_password(password)

        user.save()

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
