import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { copy, siteConfig, type Copy, type Lang } from '../config/site'

type LanguageContextValue = {
  lang: Lang
  t: Copy
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(siteConfig.storageKey)
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    // Ignore private-mode storage failures and keep the Spanish default.
  }
  return 'es'
}

function applyDocumentLang(lang: Lang) {
  const t = copy[lang]
  document.documentElement.lang = lang
  document.title = t.metaTitle

  const description = document.querySelector('meta[name="description"]')
  description?.setAttribute('content', t.metaDescription)

  const ogTitle = document.querySelector('meta[property="og:title"]')
  ogTitle?.setAttribute('content', 'Elisabeth Paulino')
  const ogDescription = document.querySelector('meta[property="og:description"]')
  ogDescription?.setAttribute('content', t.metaDescription)
  const ogLocale = document.querySelector('meta[property="og:locale"]')
  ogLocale?.setAttribute('content', lang === 'es' ? 'es_US' : 'en_US')

  const twitterTitle = document.querySelector('meta[name="twitter:title"]')
  twitterTitle?.setAttribute('content', t.metaTitle)
  const twitterDescription = document.querySelector(
    'meta[name="twitter:description"]',
  )
  twitterDescription?.setAttribute('content', t.metaDescription)
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() =>
    typeof window === 'undefined' ? 'es' : readStoredLang(),
  )

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(siteConfig.storageKey, next)
    } catch {
      // Preference still applies for this visit if storage is unavailable.
    }
  }, [])

  useEffect(() => {
    applyDocumentLang(lang)
  }, [lang])

  const value = useMemo(
    () => ({ lang, t: copy[lang], setLang }),
    [lang, setLang],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return ctx
}
