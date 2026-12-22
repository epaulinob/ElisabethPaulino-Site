import { siteConfig, whatsappHref } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { useServiceChoice } from '../i18n/ServiceContext'
import { CtaButtons } from './CtaButtons'
import { ServiceSelector } from './ServiceSelector'

export function Contact() {
  const { lang, t } = useLanguage()
  const { selected } = useServiceChoice()

  return (
    <section id="contacto" className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:py-20">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
            {t.contactEyebrow}
          </p>
          <div className="section-rule mt-3" />
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.contactTitle}
          </h2>
          <p className="mt-4 max-w-xl text-muted">{t.contactLead}</p>
          <div className="mt-8">
            <ServiceSelector tone="light" />
          </div>
          <div className="mt-6">
            <CtaButtons tone="light" stacked />
          </div>
        </div>

        <dl className="rounded-2xl border border-navy/10 bg-cream p-6 sm:p-8">
          <div className="border-b border-navy/10 py-4 first:pt-0">
            <dt className="text-sm font-semibold text-muted">{t.contactEmail}</dt>
            <dd className="mt-1">
              <a
                className="font-display text-lg font-semibold text-navy underline-offset-4 hover:underline"
                href={siteConfig.emailHref}
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div className="border-b border-navy/10 py-4">
            <dt className="text-sm font-semibold text-muted">{t.contactPhone}</dt>
            <dd className="mt-1">
              <a
                className="font-display text-lg font-semibold text-navy underline-offset-4 hover:underline"
                href={siteConfig.phoneHref}
              >
                {siteConfig.phoneDisplay}
              </a>
            </dd>
          </div>
          <div className="border-b border-navy/10 py-4">
            <dt className="text-sm font-semibold text-muted">
              {t.contactWhatsapp}
            </dt>
            <dd className="mt-1">
              <a
                className="font-display text-lg font-semibold text-navy underline-offset-4 hover:underline"
                href={whatsappHref(lang, selected)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {siteConfig.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div className="border-b border-navy/10 py-4">
            <dt className="text-sm font-semibold text-muted">
              {t.contactModality}
            </dt>
            <dd className="mt-1 font-display text-lg font-semibold text-navy">
              100% virtual
            </dd>
          </div>
          <div className="py-4 pb-0">
            <dt className="text-sm font-semibold text-muted">{t.contactHours}</dt>
            <dd className="mt-1 font-display text-lg font-semibold text-navy">
              {t.aboutFacts[1].value}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
