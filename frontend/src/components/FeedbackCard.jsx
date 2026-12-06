import StarRating from './StarRating'

export default function FeedbackCard({ item }) {
  const date = new Date(item.created_at).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
  return (
    <article className="rounded-2xl border border-line bg-surface p-5">
      <StarRating value={item.rating} />
      <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{item.comment}</p>
      {item.photo && (
        <a href={item.photo} target="_blank" rel="noopener noreferrer" className="mt-3 block">
          <img
            src={item.photo}
            alt={`Picture from ${item.name}`}
            loading="lazy"
            className="max-h-48 w-full rounded-xl border border-line object-cover transition hover:opacity-90"
          />
        </a>
      )}
      <p className="mt-4 text-xs text-muted">{item.name || 'Anonymous'} · {date}</p>
    </article>
  )
}
