import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { ChevronIcon } from './Icons'

export function Faq() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="preguntas" className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
          {t.faqEyebrow}
        </p>
        <div className="section-rule mt-3" />
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {t.faqTitle}
        </h2>

        <div className="mt-8 divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 bg-white">
          {t.faqs.map((item, index) => {
            const open = openIndex === index
            const panelId = `faq-panel-${index}`
            const buttonId = `faq-button-${index}`
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold text-navy"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.q}</span>
                    <ChevronIcon open={open} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="px-5 pb-5 text-muted"
                >
                  <p>{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
