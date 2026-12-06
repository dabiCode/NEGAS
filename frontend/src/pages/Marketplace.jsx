import { Link, useSearchParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { getNetworks, getProducts } from '../services/api'
import useApi from '../services/useApi'
import ProductCard from '../components/ProductCard'
import CoinLogo from '../components/CoinLogo'
import { networkLabel } from '../services/coins'
import { CardSkeletons, EmptyState, ErrorState } from '../components/States'

export default function Marketplace() {
  const [params, setParams] = useSearchParams()
  const active = params.get('network') || ''
  const networks = useApi(getNetworks)
  const products = useApi(() => getProducts(active ? { network: active } : {}), [active])

  const chip = (slug, label, network) => (
    <button
      key={slug || 'all'}
      onClick={() => setParams(slug ? { network: slug } : {})}
      aria-pressed={active === slug}
      className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition ${
        active === slug ? 'border-flame bg-flame text-ink font-semibold' : 'border-line text-muted hover:text-text'
      }`}
    >
      {network && <CoinLogo network={network} size="sm" />}
      {label}
    </button>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Marketplace</h1>
      <p className="mt-2 text-muted">Gas for every network we support, plus USDC and USDT. Orders start at ₱50.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        {chip('', 'All networks')}
        {networks.data?.map((n) => chip(n.slug, networkLabel(n), n))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.loading && <CardSkeletons count={6} />}
        {products.data?.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      {products.error && <ErrorState />}
      {products.data?.length === 0 && <EmptyState>Nothing listed on this network right now. Check back soon.</EmptyState>}

      <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl border border-flame/30 bg-flame/5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">No chain or gas fee you're looking for?</h2>
          <p className="mt-1 text-sm text-muted">Tell us which coin and network you need, and we'll see what we can do.</p>
        </div>
        <Link
          to="/contact"
          className="flex shrink-0 items-center gap-2 rounded-xl bg-flame px-5 py-3 font-semibold text-ink transition hover:bg-flame-dark"
        >
          <MessageCircle size={18} /> Contact us
        </Link>
      </div>
    </div>
  )
}
