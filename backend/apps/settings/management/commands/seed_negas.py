from django.core.management.base import BaseCommand

from apps.networks.models import Network
from apps.products.models import Product
from apps.settings.models import SiteSettings

USDC_NETWORKS = "Ethereum, Base, Optimism, Arbitrum, Polygon PoS or Solana"
USDT_NETWORKS = "Ethereum, Tron, BNB Smart Chain, Solana, Polygon PoS or Arbitrum"
# Stablecoins sold "on any network": slug -> networks the customer can choose from.
ANY_NETWORK = {"usdc": USDC_NETWORKS, "usdt": USDT_NETWORKS}

# name, slug, coin, logo, chain badge, color
NETWORKS = [
    ("Solana", "solana", "SOL", "sol", "", "#9945FF", "Fast, low-fee network. Transaction fees are paid in SOL."),
    ("Ethereum", "ethereum", "ETH", "eth", "", "#627EEA", "Ethereum mainnet. Gas fees are paid in ETH."),
    ("Base", "base", "ETH", "eth", "base", "#0000FF", "Base (Ethereum layer 2). Gas fees are paid in ETH."),
    ("Optimism", "optimism", "ETH", "eth", "optimism", "#FF0420",
     "OP Mainnet (Ethereum layer 2). Gas fees are paid in ETH."),
    ("Arbitrum One", "arbitrum", "ETH", "eth", "arbitrum", "#12AAFF",
     "Arbitrum One (Ethereum layer 2). Gas fees are paid in ETH."),
    ("Robinhood Chain", "robinhood", "ETH", "eth", "robinhood", "#CCFF00",
     "Robinhood Chain (Ethereum layer 2). Gas fees are paid in ETH."),
    ("Polygon PoS", "polygon-pos", "POL", "pol", "", "#6C00F6",
     "Polygon PoS chain. Gas fees are paid in POL (formerly MATIC)."),
    ("BNB Smart Chain", "bnb", "BNB", "bnb", "", "#F3BA2F", "BNB Smart Chain. Gas fees are paid in BNB."),
    ("Sui", "sui", "SUI", "sui", "", "#4DA2FF", "Sui network. Gas fees are paid in SUI."),
    ("USDC (any network)", "usdc", "USDC", "usdc", "", "#2775CA",
     f"USDC on the network you choose: {USDC_NETWORKS}."),
    ("USDT (any network)", "usdt", "USDT", "usdt", "", "#26A17B",
     f"USDT on the network you choose: {USDT_NETWORKS}."),
]


class Command(BaseCommand):
    help = "Create the starter networks, products and site settings (safe to run twice)."

    def handle(self, *args, **options):
        SiteSettings.load()
        for order, (name, slug, coin, logo, badge, color, description) in enumerate(NETWORKS, start=1):
            network, _ = Network.objects.update_or_create(slug=slug, defaults={
                "name": name, "native_asset": coin, "logo": logo, "chain_badge": badge,
                "color": color, "description": description, "sort_order": order,
            })
            if slug in ANY_NETWORK:
                product_name = f"{coin} (any network)"
                product_desc = f"{coin} sent to your wallet on the network you choose: {ANY_NETWORK[slug]}."
                delivery = (f"Tell us which network you want the {coin} on and send a wallet address for that "
                            "network. We send it after you confirm your order and payment with us.")
            else:
                product_name = f"{coin} on {name}"
                product_desc = f"{coin} sent to your {name} wallet so you can pay transaction fees right away."
                delivery = (f"After you confirm your order and payment with us, we send the {coin} to your "
                            f"{name} wallet address. Double-check that the address is for the {name} network.")
            product, _ = Product.objects.get_or_create(network=network, defaults={
                "name": product_name, "description": product_desc,
                "delivery_info": delivery, "is_featured": True,
            })
            self.stdout.write(f"  {network}: {product.name}, minimum PHP {product.min_price_php:,.0f}")
        self.stdout.write(self.style.SUCCESS("NEGAS sample data ready."))
