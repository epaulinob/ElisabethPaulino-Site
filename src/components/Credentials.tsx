import { useLanguage } from '../i18n/LanguageContext'

export function Credentials() {
  const { t } = useLanguage()

  return (
    <section id="credenciales" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy uppercase">
          {t.credentialsEyebrow}
        </p>
        <div className="section-rule mt-3" />
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {t.credentialsTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-muted">{t.credentialsLead}</p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {t.credentials.map((credential, index) => (
            <li
              key={credential.id}
              className={
                index === 3
                  ? 'lg:col-span-2 lg:col-start-2'
                  : 'lg:col-span-2'
              }
            >
              <a
                href={credential.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_12px_30px_rgba(13,43,62,0.06)] transition hover:border-gold"
              >
                <div className="flex h-40 items-center justify-center rounded-xl bg-cream px-4">
                  {credential.imageSrc ? (
                    <img
                      src={credential.imageSrc}
                      alt={credential.imageAlt}
                      className="max-h-36 w-auto object-contain"
                    />
                  ) : (
                    <div
                      className="flex h-32 w-28 flex-col items-center justify-center rounded-lg border-2 border-gold bg-navy px-3 text-center text-white"
                      aria-hidden="true"
                    >
                      <span className="font-display text-[0.65rem] font-semibold tracking-[0.16em] text-gold uppercase">
                        Alaska
                      </span>
                      <span className="mt-2 font-display text-lg font-semibold leading-tight">
                        #2229560
                      </span>
                      <span className="mt-2 text-[0.65rem] text-white/80">
                        Business License
                      </span>
                    </div>
                  )}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy">
                  {credential.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{credential.issuer}</p>
                {credential.detail ? (
                  <p className="mt-2 text-sm text-navy">{credential.detail}</p>
                ) : null}
                <span className="mt-auto pt-5 font-display text-sm font-semibold text-navy">
                  {t.credentialsVerify}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
