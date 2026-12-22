import { siteConfig, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { useServiceChoice } from '../i18n/ServiceContext'
import { WhatsAppIcon } from './Icons'

type CtaButtonsProps = {
  tone?: 'dark' | 'light'
  align?: 'start' | 'center'
  showSublabel?: boolean
  stacked?: boolean
}

export function CtaButtons({
  tone = 'dark',
  align = 'start',
  showSublabel = true,
  stacked = false,
}: CtaButtonsProps) {
  const { lang, t } = useLanguage()
  const { selected } = useServiceChoice()
  const secondary =
    tone === 'dark'
      ? 'border-white/30 text-white hover:border-gold hover:text-gold'
      : 'border-navy/20 text-navy hover:border-navy hover:bg-white'

  return (
    <div
      className={`flex flex-col gap-3 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}
    >
      <div
        className={`flex w-full flex-col gap-3 ${stacked ? '' : 'sm:w-auto sm:flex-row'} ${align === 'center' ? 'sm:justify-center' : ''}`}
      >
        <a
          href={siteConfig.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg bg-gold px-5 py-3 text-center font-display text-sm font-semibold text-navy-deep shadow-sm transition hover:bg-gold-deep sm:text-base"
        >
          {t.ctaPrimary}
        </a>
        <a
          href={whatsappHref(lang, selected)}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-5 py-3 text-center font-display text-sm font-semibold transition sm:text-base ${secondary}`}
        >
          <WhatsAppIcon />
          {t.ctaWhatsapp}
        </a>
      </div>
      {showSublabel ? (
        <p
          className={`max-w-xl text-sm ${tone === 'dark' ? 'text-white/80' : 'text-muted'}`}
        >
          {t.ctaSublabel}
        </p>
      ) : null}
      <p
        className={`max-w-xl text-sm ${tone === 'dark' ? 'text-white/80' : 'text-muted'}`}
      >
        {t.ctaPolicy}
      </p>
    </div>
  )
}
