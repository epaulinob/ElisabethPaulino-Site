import { portraitUrl, siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { CtaButtons } from './CtaButtons'

export function Hero() {
  const { t } = useLanguage()
  const portraitSrc = portraitUrl()
  const hasPortrait = Boolean(portraitSrc)

  return (
    <section id="inicio" className="hero-panel text-white">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-gold uppercase">
            {t.heroEyebrow}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.brandName}
          </h1>
          <p className="mt-4 max-w-xl font-display text-lg font-medium text-white sm:text-xl">
            {t.subtitle}
          </p>
          <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
            {t.heroLead}
          </p>
          <blockquote className="mt-6 max-w-xl border-l-2 border-gold pl-4 font-display text-base text-gold sm:text-lg">
            {t.motto}
          </blockquote>
          <div className="mt-8">
            <CtaButtons />
          </div>
        </div>

        {/*
          Portrait hook: set siteConfig.portraitSrc to a headshot path.
          With no portrait, the official logo anchors the hero.
        */}
        <div className={`hero-visual ${hasPortrait ? 'has-portrait' : ''}`}>
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={t.portraitAlt}
              className="hero-portrait"
            />
          ) : null}
          <img
            src={siteConfig.logoSrc}
            alt={siteConfig.brandName}
            width={442}
            height={380}
            className="hero-logo"
          />
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-navy">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-sm text-white sm:grid-cols-3 sm:px-6">
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            {t.trustServices}
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            {t.trustTimezone}
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            {t.trustAudience}
          </li>
        </ul>
      </div>
    </section>
  )
}
