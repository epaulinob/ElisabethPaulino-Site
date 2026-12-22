import { siteConfig, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { useServiceChoice } from '../i18n/ServiceContext'

export function Footer() {
  const { lang, t } = useLanguage()
  const { selected } = useServiceChoice()

  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex items-center gap-4">
            <img
              src={siteConfig.logoSrc}
              alt={siteConfig.brandName}
              width={160}
              height={138}
              className="h-28 w-auto"
            />
            <div>
              <p className="font-display text-lg font-semibold">
                {siteConfig.brandName}
              </p>
              <p className="text-sm text-white/75">{t.footerBlurb}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md font-display text-gold">{t.motto}</p>
          <div className="mt-6">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-gold px-5 py-3 font-display text-sm font-semibold text-navy-deep transition hover:bg-gold-deep"
            >
              {t.ctaPrimary}
            </a>
            <p className="mt-2 text-sm text-white/75">{t.ctaSublabel}</p>
            <p className="mt-1 text-sm text-white/75">{t.ctaPolicy}</p>
          </div>
        </div>

        <div className="text-sm text-white/85">
          <p>
            <a className="hover:text-gold" href={siteConfig.emailHref}>
              {siteConfig.email}
            </a>
          </p>
          <p className="mt-2">
            <a className="hover:text-gold" href={siteConfig.phoneHref}>
              {siteConfig.phoneDisplay}
            </a>
          </p>
          <p className="mt-2">
            <a
              className="hover:text-gold"
              href={whatsappHref(lang, selected)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {siteConfig.whatsappDisplay}
            </a>
          </p>
          <p className="mt-4">100% virtual · {t.aboutFacts[1].value}</p>
          <p className="mt-6 text-white/70">{t.footerRights}</p>
        </div>
      </div>
    </footer>
  )
}
