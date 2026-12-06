from django.db import models


class Network(models.Model):
    """A blockchain network (or "any network" for USDC / USDT) and the coin we send on it."""

    class Logo(models.TextChoices):
        SOL = "sol", "Solana (SOL)"
        ETH = "eth", "Ethereum (ETH)"
        POL = "pol", "Polygon (POL)"
        USDC = "usdc", "USD Coin (USDC)"
        USDT = "usdt", "Tether (USDT)"
        SUI = "sui", "Sui (SUI)"
        BNB = "bnb", "BNB"

    class ChainBadge(models.TextChoices):
        NONE = "", "None"
        BASE = "base", "Base"
        OPTIMISM = "optimism", "Optimism"
        ARBITRUM = "arbitrum", "Arbitrum"
        ROBINHOOD = "robinhood", "Robinhood Chain"

    name = models.CharField(max_length=60, unique=True, help_text='Precise label, e.g. "Polygon PoS".')
    slug = models.SlugField(unique=True)
    native_asset = models.CharField("Coin", max_length=12, help_text='Coin symbol, e.g. "POL".')
    logo = models.CharField(max_length=10, choices=Logo.choices, default=Logo.ETH,
                            help_text="Coin logo shown on the site.")
    chain_badge = models.CharField(max_length=10, choices=ChainBadge.choices, blank=True, default="",
                                   help_text="Small network logo shown on the coin logo (for ETH on Base, "
                                             "Optimism, Arbitrum or Robinhood Chain).")
    description = models.TextField(blank=True)
    color = models.CharField(max_length=7, default="#888888", help_text="Hex color used on cards.")
    sort_order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["sort_order", "name"]

    def __str__(self):
        return f"{self.name} ({self.native_asset})"
