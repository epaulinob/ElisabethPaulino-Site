import { useLanguage } from '../i18n/LanguageContext'
import { CtaButtons } from './CtaButtons'
import { ServiceSelector } from './ServiceSelector'

export function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section id="como-funciona" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
          {t.howEyebrow}
        </p>
        <div className="section-rule mt-3" />
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {t.howTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-muted">{t.howLead}</p>

        <ol className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-navy/10 bg-cream p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-sm font-semibold text-gold">
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>

        <div
          id="agenda"
          className="mt-12 scroll-mt-28 rounded-2xl bg-navy-deep px-6 py-8 text-white sm:px-8"
        >
          <h3 className="font-display text-2xl font-semibold">{t.midCtaTitle}</h3>
          <p className="mt-2 max-w-2xl text-white/80">{t.midCtaBody}</p>
          <div className="mt-6">
            <ServiceSelector />
          </div>
          <div className="mt-6">
            <CtaButtons />
          </div>
        </div>
      </div>
    </section>
  )
}
