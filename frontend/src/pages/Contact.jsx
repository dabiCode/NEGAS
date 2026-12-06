import { MessageCircle, MessagesSquare, ArrowUpRight } from 'lucide-react'
import { useSite } from '../context/SiteContext'
import SellerAvatar from '../components/SellerAvatar'
import FacebookIcon from '../components/FacebookIcon'

export default function Contact() {
  const { settings } = useSite()
  const cards = [
    { icon: FacebookIcon, name: settings.facebook_name || 'Facebook', color: '#1877f2', url: settings.facebook_url, text: 'Visit our Facebook page.', avatar: true },
    { icon: MessageCircle, name: 'Facebook Messenger', color: '#0084ff', url: settings.messenger_url, text: `Message ${settings.facebook_name || 'us'} to order or ask a question.`, avatar: true },
    { icon: MessagesSquare, name: 'Discord', color: '#5865f2', url: settings.discord_url, text: settings.discord_instructions },
  ]

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold">Contact</h1>
      <p className="mt-2 text-muted">These are the only official {settings.brand_name} contact channels.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ icon: Icon, name, color, url, text, avatar }) => (
          <a
            key={name}
            href={url || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition hover:border-muted/50"
          >
            <div className="flex items-center justify-between">
              {avatar ? (
                <SellerAvatar name={settings.facebook_name} badge={Icon} badgeColor={color} />
              ) : (
                <span className="grid size-12 place-items-center rounded-xl text-white" style={{ background: color }}><Icon size={24} /></span>
              )}
              <ArrowUpRight className="text-muted group-hover:text-text" />
            </div>
            <p className="mt-5 font-display text-xl font-semibold">{name}</p>
            <p className="mt-1 text-sm text-muted">{text}</p>
            <p className="mt-auto truncate pt-4 text-sm text-flame">{url}</p>
          </a>
        ))}
      </div>
    </div>
  )
}
