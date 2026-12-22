import { useLanguage } from '../i18n/LanguageContext'

export function Payments() {
  const { t } = useLanguage()

  return (
    <section id="pagos" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="overflow-hidden rounded-3xl bg-navy text-white">
          <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.14em] text-gold uppercase">
                {t.paymentsEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                {t.paymentsTitle}
              </h2>
            </div>
            <div>
              <p className="text-base text-white/90 sm:text-lg">{t.paymentsBody}</p>
              <p className="mt-4 border-l-2 border-gold pl-4 text-sm text-white/80">
                {t.paymentsNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
