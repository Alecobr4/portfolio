import { useEffect, useState } from 'react'
import { PortfolioPage } from '../features/portfolio/PortfolioPage'
import type { Locale } from '../i18n/portfolio'

export function App() {
  const [locale, setLocale] = useState<Locale>('es')
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <PortfolioPage
      locale={locale}
      dark={dark}
      onToggleLocale={() =>
        setLocale((current) => (current === 'es' ? 'en' : 'es'))
      }
      onToggleTheme={() => setDark((current) => !current)}
    />
  )
}
