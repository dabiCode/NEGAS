import { useEffect, useState } from 'react'
import { BadgeCheck, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getProofs } from '../services/api'
import useApi from '../services/useApi'

// How many pictures show before the visitor clicks "See all".
const PREVIEW_COUNT = 7

// Pictures the admin posts as proof of real orders. Visitors can only view them.
export default function ProofGallery() {
  const { data } = useApi(getProofs)
  const [open, setOpen] = useState(null) // index of the picture shown full size
  const [showAll, setShowAll] = useState(false)

  const count = data?.length || 0
  const step = (d) => setOpen((i) => (i + d + count) % count)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, count])

  // Nothing to show (none posted yet, or not loaded): leave the section out.
  if (!count) return null

  const current = open !== null ? data[open] : null

  return (
    <section className="mb-10">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
        <BadgeCheck size={22} className="text-flame" /> Proofs
      </h2>
      <p className="mt-1 text-sm text-muted">We post every new transaction as it happens. Old proofs are removed, so you know we're active.</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {(showAll ? data : data.slice(0, PREVIEW_COUNT)).map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setOpen(i)}
            className="group overflow-hidden rounded-xl border border-line bg-surface text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
          >
            <img
              src={p.image}
              alt={p.caption || 'Proof picture'}
              loading="lazy"
              className="aspect-square w-full object-cover transition group-hover:scale-105"
            />
            {p.caption && <p className="truncate px-3 py-2 text-xs text-muted">{p.caption}</p>}
          </button>
        ))}
      </div>

      {count > PREVIEW_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="mt-4 rounded-full border border-line px-5 py-2 text-sm font-medium text-text hover:border-flame hover:text-flame focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
        >
          {showAll ? 'Show less' : `See all (${count})`}
        </button>
      )}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Proof picture"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4"
        >
          <figure onClick={(e) => e.stopPropagation()} className="relative max-w-3xl">
            <img src={current.image} alt={current.caption || 'Proof picture'} className="max-h-[80vh] rounded-xl object-contain" />
            {current.caption && <figcaption className="mt-3 text-center text-sm text-text">{current.caption}</figcaption>}
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute -right-3 -top-3 grid size-9 place-items-center rounded-full bg-raised text-text ring-1 ring-line hover:bg-flame hover:text-ink"
            >
              <X size={18} />
            </button>
          </figure>
          {count > 1 && (
            <>
              <button type="button" aria-label="Previous picture" onClick={(e) => { e.stopPropagation(); step(-1) }}
                className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-raised/80 text-text hover:bg-flame hover:text-ink">
                <ChevronLeft size={22} />
              </button>
              <button type="button" aria-label="Next picture" onClick={(e) => { e.stopPropagation(); step(1) }}
                className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-raised/80 text-text hover:bg-flame hover:text-ink">
                <ChevronRight size={22} />
              </button>
            </>
          )}
        </div>
      )}
    </section>
  )
}
