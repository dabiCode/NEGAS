from django import template
from django.db.models import Avg, Count, Q, Sum

from apps.feedback.models import Feedback
from apps.orders.models import Order
from apps.products.models import Product

register = template.Library()


@register.simple_tag
def negas_stats():
    orders = Order.objects.aggregate(
        total=Count("id"),
        pending=Count("id", filter=Q(status=Order.Status.PENDING)),
        revenue=Sum("total_php", filter=Q(status=Order.Status.COMPLETED)),
    )
    feedback = Feedback.objects.aggregate(
        approved=Count("id", filter=Q(is_approved=True)),
        awaiting=Count("id", filter=Q(is_approved=False)),
        average=Avg("rating", filter=Q(is_approved=True)),
    )
    return {
        "products": Product.objects.filter(is_published=True).count(),
        "orders": orders["total"],
        "pending_orders": orders["pending"],
        "revenue": orders["revenue"] or 0,
        "feedback_approved": feedback["approved"],
        "feedback_awaiting": feedback["awaiting"],
        "average_rating": round(feedback["average"], 1) if feedback["average"] else "–",
    }
