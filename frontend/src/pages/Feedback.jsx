import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { ImagePlus, Star, X } from 'lucide-react'
import { getFeedback, getFeedbackSummary, submitFeedback } from '../services/api'
import useApi from '../services/useApi'
import StarRating from '../components/StarRating'
import FeedbackCard from '../components/FeedbackCard'
import ProofGallery from '../components/ProofGallery'
import { EmptyState, ErrorState } from '../components/States'

const EMPTY = { name: '', anonymous: false, rating: 0, comment: '', photo: null }
const MAX_PHOTO_MB = 4
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export default function Feedback() {
  const list = useApi(getFeedback)
  const summary = useApi(getFeedbackSummary)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [preview, setPreview] = useState(null)
  const fileInput = useRef(null)

  // Show a preview of the chosen picture, and free it when it changes.
  useEffect(() => {
    if (!form.photo) return setPreview(null)
    const url = URL.createObjectURL(form.photo)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [form.photo])

  const pickPhoto = (file) => {
    if (!file) return
    if (!PHOTO_TYPES.includes(file.type)) return setErrors((e) => ({ ...e, photo: 'Choose a JPG, PNG, WEBP or GIF picture.' }))
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) return setErrors((e) => ({ ...e, photo: `The picture must be ${MAX_PHOTO_MB} MB or smaller.` }))
    set('photo')(file)
  }

  const removePhoto = () => {
    set('photo')(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  const set = (field) => (value) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const validate = () => {
    const e = {}
    if (!form.rating) e.rating = 'Choose a rating.'
    if (!form.comment.trim()) e.comment = 'Tell us a little about your experience.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSending(true)
    try {
      const data = new FormData()
      data.append('anonymous', form.anonymous ? 'true' : 'false')
      if (!form.anonymous) data.append('name', form.name.trim())
      data.append('rating', form.rating)
      data.append('comment', form.comment.trim())
      if (form.photo) data.append('photo', form.photo)
      await submitFeedback(data)
      removePhoto()
      setForm(EMPTY)
      toast.success('Thanks! Your feedback will appear after a quick review.')
    } catch (err) {
      const fieldErrors = err.response?.status === 400 ? err.response.data : null
      if (fieldErrors?.photo) setErrors((e) => ({ ...e, photo: [].concat(fieldErrors.photo)[0] }))
      toast.error(err.response?.status === 429
        ? "You've sent a lot of feedback recently. Please try again later."
        : fieldErrors
          ? 'Please check the form and try again.'
          : "Your feedback didn't send. Check your connection and try again.")
    } finally {
      setSending(false)
    }
  }

  const input = 'mt-1.5 w-full rounded-xl border border-line bg-ink px-4 py-2.5 text-text placeholder:text-muted/60 focus:border-flame focus:outline-none'

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[400px_1fr]">
      <div>
        <h1 className="font-display text-4xl font-bold">Feedback</h1>
        <p className="mt-2 text-muted">Bought from NEGAS? Tell others how it went.</p>

        <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 rounded-2xl border border-line bg-surface p-6">
          <div className="text-sm font-medium">
            <label htmlFor="fb-name">Your name <span className="font-normal text-muted">(optional)</span></label>
            <input
              id="fb-name"
              className={`${input} disabled:opacity-50`}
              value={form.anonymous ? '' : form.name}
              maxLength={60}
              disabled={form.anonymous}
              onChange={(e) => set('name')(e.target.value)}
              placeholder={form.anonymous ? 'Posting as Anonymous' : 'Juan D.'}
            />
            <label className="mt-2 flex cursor-pointer items-center gap-2 font-normal text-muted">
              <input
                type="checkbox"
                checked={form.anonymous}
                onChange={(e) => set('anonymous')(e.target.checked)}
                className="size-4 accent-flame"
              />
              Post anonymously
            </label>
          </div>
          <div className="text-sm font-medium">
            Rating
            <div className="mt-1.5"><StarRating value={form.rating} onChange={set('rating')} size={26} /></div>
            {errors.rating && <span className="mt-1 block text-xs text-red-400">{errors.rating}</span>}
          </div>
          <label className="text-sm font-medium">
            Comment
            <textarea className={`${input} min-h-28`} value={form.comment} maxLength={1000} onChange={(e) => set('comment')(e.target.value)} placeholder="Fast delivery, easy to order…" />
            {errors.comment && <span className="mt-1 block text-xs text-red-400">{errors.comment}</span>}
          </label>
          <div className="text-sm font-medium">
            Picture <span className="font-normal text-muted">(optional)</span>
            {preview ? (
              <div className="relative mt-1.5 w-fit">
                <img src={preview} alt="Your picture" className="max-h-40 rounded-xl border border-line object-cover" />
                <button
                  type="button"
                  onClick={removePhoto}
                  aria-label="Remove picture"
                  className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full bg-raised text-text ring-1 ring-line hover:bg-red-500"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line px-4 py-4 font-normal text-muted transition hover:border-flame hover:text-text"
              >
                <ImagePlus size={18} /> Add a picture (JPG, PNG, WEBP or GIF, up to {MAX_PHOTO_MB} MB)
              </button>
            )}
            <input
              ref={fileInput}
              type="file"
              accept={PHOTO_TYPES.join(',')}
              className="hidden"
              onChange={(e) => pickPhoto(e.target.files?.[0])}
            />
            {errors.photo && <span className="mt-1 block text-xs text-red-400">{errors.photo}</span>}
          </div>
          <button disabled={sending} className="rounded-xl bg-flame py-3 font-semibold text-ink transition hover:bg-flame-dark disabled:opacity-60">
            {sending ? 'Sending…' : 'Send feedback'}
          </button>
        </form>
      </div>

      <div>
        <ProofGallery />

        <div className="flex items-center gap-2">
          <h2 className="font-display text-2xl font-semibold">What customers say</h2>
          {summary.data?.count > 0 && (
            <span className="ml-auto flex items-center gap-1.5 text-muted">
              <Star size={16} className="fill-flame text-flame" />
              <span className="font-semibold text-text">{summary.data.average}</span> / 5 · {summary.data.count}
            </span>
          )}
        </div>
        <div className="mt-6 grid items-start gap-4 sm:grid-cols-2">
          {list.data?.map((f) => <FeedbackCard key={f.id} item={f} />)}
        </div>
        {list.error && <ErrorState />}
        {list.data?.length === 0 && <EmptyState>No reviews yet. Yours could be the first.</EmptyState>}
      </div>
    </div>
  )
}
