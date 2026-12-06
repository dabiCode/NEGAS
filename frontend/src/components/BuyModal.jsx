import { useEffect, useRef } from 'react'
import { X, MessageCircle, MessagesSquare, ArrowUpRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatPeso } from '../services/api'
import SellerAvatar from './SellerAvatar'

function buildMessage(product, order) {
  const coin = product.network.native_asset
  return [
    "Hi NEGAS! I'd like to order:",
    `• Product: ${product.name}`,
    `• Network: ${order.receiveNetwork}`,
    `• Budget: ${formatPeso(order.amount)} worth of ${coin}`,
  ].join('\n')
}

// m.me links accept prefilled text via ?text=
function messengerLink(base, message) {
  try {
    const url = new URL(base)
    if (url.hostname.endsWith('m.me')) url.searchParams.set('text', message)
    return url.toString()
  } catch {
    return base
  }
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function BuyModal({ product, order, settings, onClose }) {
  const closeRef = useRef(null)
  const message = buildMessage(product, order)
  const coin = product.network.native_asset

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])

  const openPlatform = async (platform) => {
    const url = platform === 'messenger' ? messengerLink(settings.messenger_url, message) : settings.discord_url
    if (!url) {
      toast.error('This contact link is not set up yet.')
      return
    }
    // Copy the order details too, so they can be pasted if prefill isn't supported.
    if (await copy(message)) toast.success('Order details copied. Paste them in the chat.')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-title"
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl border border-line bg-surface p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="buy-title" className="font-display text-xl font-semibold">Choose Your Contact Platform</h2>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="-m-2 rounded-lg p-2 text-muted hover:bg-raised hover:text-text"
          >
            <X size={20} />
          </button>
        </div>

        {settings.facebook_name && (
          <div className="mt-4 flex items-center gap-3">
            <SellerAvatar name={settings.facebook_name} className="size-10" />
            <p className="text-sm">
              <span className="block text-muted">You'll be chatting with</span>
              <span className="font-medium">{settings.facebook_name}</span>
            </p>
          </div>
        )}

        <dl className="mt-5 grid grid-cols-2 gap-y-2 rounded-xl border border-line bg-ink/60 p-4 text-sm">
          <dt className="text-muted">Product</dt>
          <dd className="text-right font-medium">{product.name}</dd>
          <dt className="text-muted">Network</dt>
          <dd className="text-right">{order.receiveNetwork}</dd>
          <dt className="text-muted">Budget</dt>
          <dd className="text-right font-display text-lg font-semibold text-flame">{formatPeso(order.amount)}</dd>
        </dl>

        <div className="mt-5 grid gap-3">
          <button
            onClick={() => openPlatform('messenger')}
            className="group flex items-center gap-3 rounded-xl border border-line bg-raised px-4 py-3.5 text-left transition hover:border-[#0084ff]"
          >
            <SellerAvatar name={settings.facebook_name} badge={MessageCircle} badgeColor="#0084ff" className="size-10" />
            <span className="flex-1">
              <span className="block font-medium">Facebook Messenger</span>
              <span className="block text-xs text-muted">Opens a chat with your order details</span>
            </span>
            <ArrowUpRight size={18} className="text-muted group-hover:text-text" />
          </button>
          <button
            onClick={() => openPlatform('discord')}
            className="group flex items-center gap-3 rounded-xl border border-line bg-raised px-4 py-3.5 text-left transition hover:border-[#5865f2]"
          >
            <span className="grid size-10 place-items-center rounded-lg bg-[#5865f2] text-white"><MessagesSquare size={20} /></span>
            <span className="flex-1">
              <span className="block font-medium">Discord</span>
              <span className="block text-xs text-muted">{settings.discord_instructions || 'Join our server to order'}</span>
            </span>
            <ArrowUpRight size={18} className="text-muted group-hover:text-text" />
          </button>
        </div>

        <p className="mt-4 text-xs text-muted">
          You'll receive {coin} on the {order.receiveNetwork} network only. Send us a wallet address for that network.
          We'll confirm how much {coin} you get in the chat.
        </p>
      </div>
    </div>
  )
}
