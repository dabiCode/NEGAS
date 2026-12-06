import { Zap, BadgePercent, ShieldCheck } from 'lucide-react'
import { useSite } from '../context/SiteContext'

const VALUES = [
  { icon: Zap, title: 'Convenient', text: 'Order in a chat you and just pay, and we send the gas to your wallet.' },
  { icon: BadgePercent, title: 'Affordable', text: 'Orders start at just ₱50, so you only buy the gas you need.' },
  { icon: ShieldCheck, title: 'Reliable', text: 'Clear network labels and a person confirming every order before it is sent.' },
]

export default function About() {
  const { settings } = useSite()
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl font-bold">About {settings.brand_name}</h1>
      <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-muted">{settings.about_text}</p>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {VALUES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-line bg-surface p-6">
            <Icon className="text-flame" size={24} />
            <p className="mt-4 font-display text-lg font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
