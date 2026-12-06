import { Link } from 'react-router-dom'
import { ArrowRight, MousePointerClick, MessageCircle, Send, Star } from 'lucide-react'
import { useSite } from '../context/SiteContext'
import { getFeedback, getFeedbackSummary, getNetworks, getProducts } from '../services/api'
import useApi from '../services/useApi'
import ProductCard from '../components/ProductCard'
import FeedbackCard from '../components/FeedbackCard'
import CoinLogo from '../components/CoinLogo'
import { isAnyNetwork } from '../services/coins'
import { CardSkeletons, EmptyState, ErrorState } from '../components/States'

const STEPS = [
  { icon: MousePointerClick, title: 'Pick a coin', text: 'Choose the network and how much you want to spend, from ₱50.' },
  { icon: MessageCircle, title: 'Tap Buy Now', text: 'Message us on Messenger or Discord with your order details.' },
  { icon: Send, title: 'Receive your gas', text: 'We confirm your order and send it to your wallet.' },
]

export default function Home() {
  const { settings } = useSite()
  const networks = useApi(getNetworks)
  const featured = useApi(() => getProducts({ featured: 1 }))
  const reviews = useApi(() => getFeedback({ limit: 3 }))
  const summary = useApi(getFeedbackSummary)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-flame/15 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-flame">Gas fees for every chain · We also buy cryptocurrencies</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            {settings.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Out of gas? Get the coin you need to pay network fees, from just ₱50, sent straight to your wallet.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="flex items-center gap-2 rounded-xl bg-flame px-6 py-3 font-semibold text-ink transition hover:bg-flame-dark">
              Shop now <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="rounded-xl border border-line px-6 py-3 font-semibold transition hover:bg-raised">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Networks */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">Supported networks</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {networks.loading && <CardSkeletons />}
          {networks.error && <ErrorState />}
          {networks.data?.map((n) => (
            <Link
              key={n.id}
              to={`/products?network=${n.slug}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition hover:border-muted/50"
            >
              <CoinLogo network={n} />
              <div>
                <p className="font-display font-semibold">{isAnyNetwork(n) ? n.native_asset : n.name}</p>
                <p className="text-sm text-muted">{isAnyNetwork(n) ? 'Any network' : `Gas paid in ${n.native_asset}`}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold">Featured</h2>
          <Link to="/products" className="text-sm text-flame hover:underline">See all</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.loading && <CardSkeletons />}
          {featured.error && <ErrorState />}
          {featured.data?.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {featured.data?.length === 0 && <EmptyState>Nothing featured yet.</EmptyState>}
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">How it works</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-flame/15 text-flame"><Icon size={20} /></span>
                <span className="font-display text-sm text-muted">Step {i + 1}</span>
              </div>
              <p className="mt-4 font-display text-lg font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Ratings */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold">Customer ratings</h2>
            {summary.data?.count > 0 && (
              <p className="mt-1 flex items-center gap-1.5 text-muted">
                <Star size={16} className="fill-flame text-flame" />
                <span className="font-semibold text-text">{summary.data.average}</span> out of 5 from {summary.data.count} review{summary.data.count === 1 ? '' : 's'}
              </p>
            )}
          </div>
          <Link to="/feedback" className="text-sm text-flame hover:underline">Leave feedback</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {reviews.data?.map((f) => <FeedbackCard key={f.id} item={f} />)}
        </div>
        {reviews.data?.length === 0 && (
          <EmptyState>
            No reviews yet. Bought from us? <Link to="/feedback" className="text-flame hover:underline">Be the first to rate NEGAS.</Link>
          </EmptyState>
        )}
      </section>
    </>
  )
}
