import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-bold text-flame">404</p>
      <p className="mt-4 text-muted">This page ran out of gas.</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-flame px-6 py-3 font-semibold text-ink">Go home</Link>
    </div>
  )
}
