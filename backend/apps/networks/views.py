from rest_framework import viewsets

from .models import Network
from .serializers import NetworkSerializer


class NetworkViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Network.objects.filter(is_active=True)
    serializer_class = NetworkSerializer
    pagination_class = None
