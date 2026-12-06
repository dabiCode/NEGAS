export function CardSkeletons({ count = 3 }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className="h-52 animate-pulse rounded-2xl border border-line bg-surface" />
  ))
}

export function ErrorState({ message = "We couldn't load this right now. Check that the backend is running, then refresh." }) {
  return <p className="rounded-2xl border border-line bg-surface p-6 text-sm text-muted">{message}</p>
}

export function EmptyState({ children }) {
  return <div className="rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">{children}</div>
}
