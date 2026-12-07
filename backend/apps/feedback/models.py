from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Feedback(models.Model):
    name = models.CharField(max_length=60, blank=True,
                            help_text="Optional. Left blank when the customer posts anonymously.")
    rating = models.PositiveSmallIntegerField(validators=[MinValueValidator(1), MaxValueValidator(5)])
    comment = models.TextField(max_length=1000)
    photo = models.ImageField(upload_to="feedback/%Y/%m/", blank=True,
                              help_text="Optional picture from the customer, e.g. a screenshot of their order.")
    is_approved = models.BooleanField(default=False, help_text="Only approved feedback is shown publicly.")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "feedback"

    @property
    def display_name(self):
        return self.name or "Anonymous"

    def __str__(self):
        return f"{self.display_name} ({self.rating}★)"


class Proof(models.Model):
    """A picture the admin posts as proof of real orders (e.g. a delivery screenshot).

    Only added from the admin; visitors can only view the visible ones.
    """

    image = models.ImageField(upload_to="proofs/%Y/%m/")
    caption = models.CharField(max_length=140, blank=True,
                               help_text="Optional short text shown under the picture.")
    is_visible = models.BooleanField(default=True, help_text="Only visible proofs are shown on the site.")
    sort_order = models.PositiveIntegerField(default=0, help_text="Lower numbers show first.")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["sort_order", "-created_at"]
        verbose_name = "proof"
        verbose_name_plural = "proofs"

    def __str__(self):
        return self.caption or f"Proof #{self.pk}"
