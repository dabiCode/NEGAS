from rest_framework import serializers

from .models import Network


class NetworkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Network
        fields = ["id", "name", "slug", "native_asset", "logo", "chain_badge", "description", "color"]
