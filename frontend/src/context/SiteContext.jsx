import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { getSettings } from '../services/api'
import BuyModal from '../components/BuyModal'

const DEFAULT_SETTINGS = {
  brand_name: 'NEGAS',
  tagline: 'Convenient. Affordable. Reliable.',
  announcement: '',
  about_text: '',
  facebook_name: 'Neggy Chiong',
  facebook_url: 'https://www.facebook.com/neggy.chiong',
  messenger_url: 'https://m.me/neggy.chiong',
  discord_url: '',
  discord_instructions: '',
}

const SiteContext = createContext(null)

// Holds the site settings and the Buy Now modal, so any page can open it.
export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [selection, setSelection] = useState(null) // { product, order }

  useEffect(() => {
    getSettings().then(setSettings).catch(() => {})
  }, [])

  const openBuy = (product, order) => setSelection({ product, order })
  const closeBuy = useCallback(() => setSelection(null), [])

  return (
    <SiteContext.Provider value={{ settings, openBuy }}>
      {children}
      {selection && <BuyModal {...selection} settings={settings} onClose={closeBuy} />}
    </SiteContext.Provider>
  )
}

export const useSite = () => useContext(SiteContext)
