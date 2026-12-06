from django.db import models


class SiteSettings(models.Model):
    """Single-row table for brand details and contact links (edit in the admin)."""

    brand_name = models.CharField(max_length=60, default="NEGAS")
    tagline = models.CharField(max_length=120, default="Convenient. Affordable. Reliable.")
    announcement = models.CharField(max_length=200, blank=True, help_text="Shown in a bar at the top of the site.")
    about_text = models.TextField(
        default="NEGAS helps you top up the gas you need on Solana, Ethereum, Base, Optimism, "
                "Arbitrum and Polygon PoS, plus USDC on any network, quickly and at a fair price. "
                "Orders start at just ₱50. Message us, and we send it straight to your wallet."
    )
    facebook_name = models.CharField(max_length=100, default="Neggy Chiong",
                                     help_text="Name shown on the Contact page.")
    facebook_url = models.URLField(default="https://www.facebook.com/neggy.chiong",
                                   help_text="Your Facebook page or profile link.")
    messenger_url = models.URLField(default="https://m.me/neggy.chiong",
                                    help_text="Your m.me link, e.g. https://m.me/neggy.chiong")
    discord_url = models.URLField(default="https://discord.gg/your-invite",
                                  help_text="Server invite or ticket channel link.")
    discord_instructions = models.CharField(
        max_length=200,
        default="Join our server, open a ticket in #orders, and paste your order details.",
    )

    class Meta:
        verbose_name = "Site settings"
        verbose_name_plural = "Site settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return "Site settings"
