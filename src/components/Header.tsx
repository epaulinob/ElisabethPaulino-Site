import { useEffect, useState } from 'react'
import { navItems, siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { MenuIcon } from './Icons'

export function Header() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-deep">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <img
            src={siteConfig.markSrc}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-md"
          />
          <span className="truncate font-display text-sm font-semibold tracking-tight text-white sm:text-base">
            {siteConfig.brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition hover:text-gold"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex rounded-lg border border-white/20 p-0.5"
            role="group"
            aria-label={t.langLabel}
          >
            <button
              type="button"
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${lang === 'es' ? 'bg-gold text-navy-deep' : 'text-white'}`}
              aria-pressed={lang === 'es'}
              onClick={() => setLang('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${lang === 'en' ? 'bg-gold text-navy-deep' : 'text-white'}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>

          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-gold px-3 py-2 font-display text-sm font-semibold text-navy-deep transition hover:bg-gold-deep xl:inline-flex"
          >
            {t.ctaPrimary}
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/10 bg-navy-deep px-4 py-4 xl:hidden"
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-white hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
              </a>
            ))}
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-lg bg-gold px-4 py-3 text-center font-display text-sm font-semibold text-navy-deep"
              onClick={() => setOpen(false)}
            >
              {t.ctaPrimary}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
