import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://127.0.0.1:8000/admin/'

export default function Footer() {
  const { settings } = useSite()

  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <img src="/brand/negas-logo.png" alt={settings.brand_name} className="h-20 w-auto" />
          <p className="mt-3 text-sm text-muted">{settings.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted">
          <Link to="/products" className="hover:text-text">Marketplace</Link>
          <Link to="/feedback" className="hover:text-text">Leave feedback</Link>
          <Link to="/contact" className="hover:text-text">Contact</Link>
        </div>
        <p className="text-xs leading-relaxed text-muted">
          Coins are not interchangeable across chains, so always give us a wallet address for the network
          you are buying on.
        </p>
      </div>
      <div className="border-t border-line px-4 py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {settings.brand_name} ·{' '}
        <a href={ADMIN_URL} className="hover:text-text">Admin</a>
      </div>
    </footer>
  )
}
