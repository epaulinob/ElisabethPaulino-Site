import { useLanguage } from '../i18n/LanguageContext'
import { useServiceChoice } from '../i18n/ServiceContext'

export function Services() {
  const { t } = useLanguage()
  const { chooseService } = useServiceChoice()

  return (
    <section id="servicios" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
          {t.servicesEyebrow}
        </p>
        <div className="section-rule mt-3" />
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {t.servicesTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-muted">{t.servicesLead}</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 text-left shadow-[0_12px_30px_rgba(13,43,62,0.06)] transition hover:border-gold"
              onClick={() => chooseService(service.id, true)}
            >
              <span className="font-display text-sm font-semibold text-navy">
                0{index + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-navy">
                {service.title}
              </h3>
              <p className="mt-3 text-muted">{service.body}</p>
              <ul className="mt-5 space-y-2 text-sm text-navy">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-6 font-display text-sm font-semibold text-navy">
                {t.serviceChoose}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
