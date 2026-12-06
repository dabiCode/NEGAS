from rest_framework import serializers

from apps.networks.serializers import NetworkSerializer

from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    network = NetworkSerializer()
    min_price = serializers.DecimalField(source="min_price_php", max_digits=10, decimal_places=2)

    class Meta:
        model = Product
        fields = ["id", "name", "network", "description", "delivery_info", "image", "is_featured", "min_price"]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        # Relative URL (/media/...), so images load through the Vercel site over HTTPS.
        data["image"] = instance.image.url if instance.image else None
        return data
