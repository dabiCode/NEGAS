import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatPeso } from '../services/api'
import { networkLabel } from '../services/coins'
import CoinLogo from './CoinLogo'

export default function ProductCard({ product }) {
  const { network } = product

  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-muted/50"
    >
      <div className="flex items-center gap-3">
        {product.image ? (
          <img src={product.image} alt="" className="size-12 rounded-xl object-cover" />
        ) : (
          <CoinLogo network={network} />
        )}
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight">{product.name}</h3>
          <p className="text-sm text-muted">{networkLabel(network)}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-muted">{product.description}</p>

      <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
        <div>
          <p className="text-xs text-muted">Minimum order</p>
          <p className="font-display text-xl font-semibold">{formatPeso(product.min_price)}</p>
        </div>
        <span className="flex items-center gap-1 text-sm font-medium text-flame">
          Buy Now
          <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
