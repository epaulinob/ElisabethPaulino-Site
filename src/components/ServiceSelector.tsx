import { serviceIds } from '../config/site'
import { useLanguage } from '../i18n/LanguageContext'
import { useServiceChoice } from '../i18n/ServiceContext'

export function ServiceSelector({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { t } = useLanguage()
  const { selected, chooseService } = useServiceChoice()
  const idle =
    tone === 'dark'
      ? 'border-white/25 text-white hover:border-gold'
      : 'border-navy/15 text-navy hover:border-navy'
  const active = 'border-gold bg-gold text-navy-deep'

  return (
    <div>
      <p
        className={`font-display text-base font-semibold ${tone === 'dark' ? 'text-white' : 'text-navy'}`}
      >
        {t.selectorTitle}
      </p>
      <div
        className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap"
        role="radiogroup"
        aria-label={t.selectorTitle}
      >
        {serviceIds.map((id) => {
          const checked = selected === id
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={checked}
              className={`min-h-11 rounded-lg border px-4 py-2 text-left font-display text-sm font-semibold transition ${checked ? active : idle}`}
              onClick={() => chooseService(id)}
            >
              {t.serviceLabels[id]}
            </button>
          )
        })}
      </div>
      <p
        className={`mt-3 text-sm ${tone === 'dark' ? 'text-white/85' : 'text-muted'}`}
        aria-live="polite"
      >
        {selected ? t.serviceSummaries[selected] : t.selectorHint}
      </p>
    </div>
  )
}
