import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useSite } from '../context/SiteContext'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Marketplace' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm transition ${isActive ? 'text-text bg-raised' : 'text-muted hover:text-text'}`

export default function Navbar() {
  const { settings } = useSite()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      {settings.announcement && (
        <div className="bg-flame px-4 py-1.5 text-center text-sm font-medium text-ink">{settings.announcement}</div>
      )}
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="/brand/negas-mark.png" alt="" className="h-8 w-auto" />
          <span className="font-display text-xl font-bold tracking-tight">{settings.brand_name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
        </div>

        <Link
          to="/products"
          className="hidden rounded-lg bg-flame px-4 py-2 text-sm font-semibold text-ink transition hover:bg-flame-dark md:inline-block"
        >
          Buy gas
        </Link>

        <button
          className="rounded-lg p-2 text-muted hover:text-text md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="grid gap-1 border-t border-line px-4 py-3 md:hidden">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
