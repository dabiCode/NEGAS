from rest_framework import viewsets

from .models import Product
from .serializers import ProductSerializer


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """Public, read-only product listings. Filters: ?network=<slug>&featured=1"""

    serializer_class = ProductSerializer
    pagination_class = None

    def get_queryset(self):
        qs = Product.objects.filter(is_published=True, network__is_active=True).select_related("network")
        network = self.request.query_params.get("network")
        if network:
            qs = qs.filter(network__slug=network)
        if self.request.query_params.get("featured") == "1":
            qs = qs.filter(is_featured=True)
        return qs
