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
