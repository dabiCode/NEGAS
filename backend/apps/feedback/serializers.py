from django.conf import settings
from rest_framework import serializers

from .models import Feedback, Proof

PHOTO_FORMATS = {"JPEG", "PNG", "WEBP", "GIF"}


class FeedbackSerializer(serializers.ModelSerializer):
    anonymous = serializers.BooleanField(write_only=True, required=False, default=False)

    class Meta:
        model = Feedback
        fields = ["id", "name", "anonymous", "rating", "comment", "photo", "created_at"]
        read_only_fields = ["id", "created_at"]
        extra_kwargs = {"name": {"required": False, "allow_blank": True}, "photo": {"required": False}}

    def validate_photo(self, photo):
        if not photo:
            return photo
        max_mb = settings.MAX_FEEDBACK_PHOTO_MB
        if photo.size > max_mb * 1024 * 1024:
            raise serializers.ValidationError(f"The picture must be {max_mb} MB or smaller.")
        # ImageField has already opened the file with Pillow, so .image.format is the real format.
        fmt = getattr(getattr(photo, "image", None), "format", None)
        if fmt not in PHOTO_FORMATS:
            raise serializers.ValidationError("Upload a JPG, PNG, WEBP or GIF picture.")
        return photo

    def validate(self, attrs):
        if attrs.pop("anonymous", False):
            attrs["name"] = ""
        attrs["name"] = attrs.get("name", "").strip()
        return attrs

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["name"] = instance.display_name
        # Relative URL, so it works behind the Vite proxy and in production alike.
        data["photo"] = instance.photo.url if instance.photo else None
        return data


class ProofSerializer(serializers.ModelSerializer):
    class Meta:
        model = Proof
        fields = ["id", "image", "caption", "created_at"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data["image"] = instance.image.url  # relative, like feedback photos
        return data
