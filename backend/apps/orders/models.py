from django.db import models

from apps.products.models import Product


class Order(models.Model):
    """Orders are arranged over Messenger/Discord and recorded here by the seller."""

    class Platform(models.TextChoices):
        MESSENGER = "messenger", "Facebook Messenger"
        DISCORD = "discord", "Discord"

    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        CONFIRMED = "confirmed", "Confirmed"
        COMPLETED = "completed", "Completed"
        CANCELLED = "cancelled", "Cancelled"

    customer_name = models.CharField(max_length=100)
    contact_platform = models.CharField(max_length=10, choices=Platform.choices)
    contact_handle = models.CharField(max_length=100, blank=True, help_text="Messenger name or Discord username.")
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True, blank=True, related_name="orders")
    product_snapshot = models.CharField(max_length=200, blank=True, editable=False,
                                        help_text="Product name at the time of the order.")
    receive_network = models.CharField(max_length=60, blank=True,
                                       help_text="Network the customer receives on (useful for USDC).")
    total_php = models.DecimalField("Total (PHP)", max_digits=12, decimal_places=2, blank=True, null=True,
                                    help_text="Amount the customer paid, in pesos.")
    wallet_address = models.CharField(max_length=120, blank=True)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.PENDING)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if self.product and not self.product_snapshot:
            self.product_snapshot = str(self.product)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Order #{self.pk} by {self.customer_name}"
