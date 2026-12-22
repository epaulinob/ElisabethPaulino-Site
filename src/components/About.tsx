import { portraitUrl, siteConfig } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'

export function About() {
  const { t } = useLanguage()
  const portraitSrc = portraitUrl()

  return (
    <section id="sobre" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div className="flex justify-center">
          {/*
            Portrait hook: when siteConfig.portraitSrc is set, the headshot
            appears here. Until then the official logo keeps the layout complete.
          */}
          {portraitSrc ? (
            <img
              src={portraitSrc}
              alt={t.portraitAlt}
              className="hero-portrait"
            />
          ) : (
            <img
              src={siteConfig.logoSrc}
              alt={siteConfig.brandName}
              width={442}
              height={380}
              className="w-full max-w-xs"
            />
          )}
        </div>
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
            {t.aboutEyebrow}
          </p>
          <div className="section-rule mt-3" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.aboutTitle}
          </h2>
          {t.aboutBody.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted">
              {paragraph}
            </p>
          ))}
          <blockquote className="mt-6 border-l-2 border-gold-deep pl-4 font-display text-lg text-navy">
            {t.motto}
          </blockquote>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {t.aboutFacts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-cream px-4 py-3">
                <dt className="text-xs font-semibold tracking-wide text-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-display text-sm font-semibold text-navy">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
