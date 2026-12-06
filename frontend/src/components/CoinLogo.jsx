// Official coin logo, with a small network logo for ETH on layer 2s (Base, Optimism, Arbitrum).
const SIZES = {
  sm: { tile: 'size-6 p-0.5', badge: 'size-3 -bottom-0.5 -right-0.5' },
  md: { tile: 'size-12 p-2', badge: 'size-5 -bottom-1 -right-1' },
  lg: { tile: 'size-16 p-2.5', badge: 'size-6 -bottom-1 -right-1' },
}

export default function CoinLogo({ network, size = 'md' }) {
  const s = SIZES[size]
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full bg-white ${s.tile}`}>
      <img src={`/logos/${network.logo}.svg`} alt={network.native_asset} className="size-full object-contain" />
      {network.chain_badge && (
        <img
          src={`/logos/${network.chain_badge}.svg`}
          alt={network.name}
          className={`absolute rounded-full bg-white ring-2 ring-surface ${s.badge}`}
        />
      )}
    </span>
  )
}
