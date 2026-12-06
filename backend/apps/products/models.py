from decimal import Decimal

from django.core.validators import MinValueValidator
from django.db import models

from apps.networks.models import Network

MIN_ORDER_PHP = Decimal("50")


class Product(models.Model):
    name = models.CharField(max_length=120)
    network = models.ForeignKey(Network, on_delete=models.PROTECT, related_name="products")
    description = models.TextField(help_text="What the customer gets.")
    delivery_info = models.TextField(blank=True, help_text="How delivery works.")
    min_price_php = models.DecimalField(
        "Minimum order (PHP)", max_digits=10, decimal_places=2, default=MIN_ORDER_PHP,
        validators=[MinValueValidator(MIN_ORDER_PHP)],
        help_text="Smallest order you accept, in pesos. Cannot be lower than ₱50.",
    )
    image = models.ImageField(upload_to="products/", blank=True,
                              help_text="Optional. Leave empty to show the coin logo.")
    is_published = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False, help_text="Show on the home page.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["network__sort_order", "name"]

    def __str__(self):
        return self.name
