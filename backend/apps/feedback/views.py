from django.db.models import Avg, Count
from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .models import Feedback, Proof
from .serializers import FeedbackSerializer, ProofSerializer


class VisitorRateThrottle(ScopedRateThrottle):
    """Limits each visitor, not each proxy.

    Requests reach Django through Vercel and PythonAnywhere's own proxy, so REMOTE_ADDR is a
    proxy address shared by everyone. Vercel replaces X-Forwarded-For with the visitor's real
    address, so its first entry identifies the visitor.
    """

    def get_ident(self, request):
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "")
        first = forwarded.split(",")[0].strip()
        return first or request.META.get("REMOTE_ADDR", "")


class FeedbackViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    """GET lists approved feedback. POST submits new feedback for moderation."""

    serializer_class = FeedbackSerializer
    pagination_class = None
    throttle_scope = "feedback"

    def get_queryset(self):
        qs = Feedback.objects.filter(is_approved=True)
        limit = self.request.query_params.get("limit")
        return qs[: int(limit)] if limit and limit.isdigit() else qs

    def get_throttles(self):
        return [VisitorRateThrottle()] if self.action == "create" else []

    def perform_create(self, serializer):
        serializer.save(is_approved=False)

    @action(detail=False)
    def summary(self, request):
        data = Feedback.objects.filter(is_approved=True).aggregate(average=Avg("rating"), count=Count("id"))
        data["average"] = round(data["average"], 1) if data["average"] else None
        return Response(data)


class ProofViewSet(viewsets.ReadOnlyModelViewSet):
    """GET lists visible proofs. Read-only: proofs are added by the admin only."""

    serializer_class = ProofSerializer
    pagination_class = None
    queryset = Proof.objects.filter(is_visible=True)
