import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Info } from 'lucide-react'
import { formatPeso, getProduct } from '../services/api'
import { isAnyNetwork, networkChoices, networkLabel } from '../services/coins'
import useApi from '../services/useApi'
import { useSite } from '../context/SiteContext'
import CoinLogo from '../components/CoinLogo'
import { ErrorState } from '../components/States'

function OrderForm({ product }) {
  const { openBuy } = useSite()
  const { network } = product
  const min = Number(product.min_price)
  const anyNetwork = isAnyNetwork(network)
  const [amount, setAmount] = useState(String(min))
  const [receiveNetwork, setReceiveNetwork] = useState(anyNetwork ? '' : network.name)

  const value = Number(amount)
  const amountOk = amount !== '' && value >= min
  const canBuy = amountOk && receiveNetwork

  const submit = (e) => {
    e.preventDefault()
    if (canBuy) openBuy(product, { amount: value, receiveNetwork })
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-surface p-6">
      <p className="text-sm text-muted">Minimum order</p>
      <p className="font-display text-3xl font-semibold">{formatPeso(min)}</p>

      <label htmlFor="amount" className="mt-6 block text-sm font-medium">How much do you want to spend?</label>
      <div className="mt-2 flex items-center rounded-xl border border-line bg-ink/60 focus-within:border-flame">
        <span className="pl-4 text-muted">₱</span>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          min={min}
          step="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full bg-transparent px-2 py-3 outline-none"
        />
      </div>
      {!amountOk && <p className="mt-1.5 text-xs text-red-400">The minimum order is {formatPeso(min)}.</p>}

      {anyNetwork && (
        <>
          <label htmlFor="receive" className="mt-5 block text-sm font-medium">Which network?</label>
          <select
            id="receive"
            value={receiveNetwork}
            onChange={(e) => setReceiveNetwork(e.target.value)}
            className="mt-2 w-full rounded-xl border border-line bg-ink/60 px-4 py-3 outline-none focus:border-flame"
          >
            <option value="" disabled>Choose a network</option>
            {networkChoices(network).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </>
      )}

      <button
        type="submit"
        disabled={!canBuy}
        className="mt-6 w-full rounded-xl bg-flame px-5 py-3 font-semibold text-ink transition hover:bg-flame-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
      >
        Buy Now
      </button>
      <p className="mt-3 text-xs text-muted">We'll confirm how much {network.native_asset} you get when you message us.</p>
    </form>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const { data: product, loading, error } = useApi(() => getProduct(id), [id])

  if (loading) return <div className="mx-auto mt-12 h-96 max-w-6xl animate-pulse rounded-2xl bg-surface" />
  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ErrorState message={error.response?.status === 404 ? 'This product is no longer available.' : undefined} />
        <Link to="/products" className="mt-4 inline-block text-sm text-flame hover:underline">Back to marketplace</Link>
      </div>
    )
  }

  const { network } = product
  const anyNetwork = isAnyNetwork(network)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link to="/products" className="inline-flex items-center gap-1 text-sm text-muted hover:text-text">
        <ArrowLeft size={16} /> Marketplace
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            {product.image
              ? <img src={product.image} alt="" className="size-16 rounded-xl object-cover" />
              : <CoinLogo network={network} size="lg" />}
            <div>
              <h1 className="font-display text-3xl font-bold leading-tight">{product.name}</h1>
              <p className="text-muted">{networkLabel(network)}</p>
            </div>
          </div>
          <p className="mt-6 leading-relaxed">{product.description}</p>
          {product.delivery_info && (
            <>
              <h2 className="mt-8 font-display text-lg font-semibold">Delivery</h2>
              <p className="mt-2 leading-relaxed text-muted">{product.delivery_info}</p>
            </>
          )}
          <div className="mt-8 flex gap-3 rounded-xl border border-flame/30 bg-flame/5 p-4 text-sm">
            <Info size={18} className="mt-0.5 shrink-0 text-flame" />
            {anyNetwork ? (
              <p>
                Choose the network you want your <strong>{network.native_asset}</strong> on, and give us a wallet
                address for that same network. Coins sent on the wrong network can be lost.
              </p>
            ) : (
              <p>
                This is <strong>{network.native_asset} on {network.name}</strong> only. Coins are not
                interchangeable across chains, so give us a {network.name} wallet address.
              </p>
            )}
          </div>
        </div>

        <div><OrderForm product={product} /></div>
      </div>
    </div>
  )
}
