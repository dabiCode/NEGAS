// Stablecoins sold "on any network", keyed by logo: the networks a customer can pick when buying them.
export const ANY_NETWORK_CHOICES = {
  usdc: ['Ethereum', 'Base', 'Optimism', 'Arbitrum One', 'Polygon PoS', 'Solana'],
  usdt: ['Ethereum', 'Tron', 'BNB Smart Chain', 'Solana', 'Polygon PoS', 'Arbitrum One'],
}

export const isAnyNetwork = (network) => network.logo in ANY_NETWORK_CHOICES

export const networkChoices = (network) => ANY_NETWORK_CHOICES[network.logo] || []

// "Base (ETH)", or "USDC (any network)" for stablecoins.
export const networkLabel = (network) =>
  isAnyNetwork(network) ? `${network.native_asset} (any network)` : `${network.name} (${network.native_asset})`
