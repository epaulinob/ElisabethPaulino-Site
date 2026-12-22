# Elisabeth Paulino

Sitio bilingüe de [elisabethpaulino.com](https://elisabethpaulino.com): bookkeeping, organización contable, payroll y preparación de impuestos.

Bilingual site for [elisabethpaulino.com](https://elisabethpaulino.com): bookkeeping, financial organization, payroll, and tax preparation.

## Desarrollo / Develop

```bash
npm ci
npm run dev
```

## Publicar en GitHub Pages / Publish on GitHub Pages

1. En el repositorio, abre **Settings → Pages**.
2. En **Source**, elige **GitHub Actions**.
3. En **Custom domain**, escribe `elisabethpaulino.com` y guarda.
4. Cuando el DNS ya apunte a GitHub, activa **Enforce HTTPS**.

El workflow `.github/workflows/deploy-pages.yml` construye el sitio y lo publica en cada push a `main`.

## DNS en Squarespace / Squarespace DNS

En Squarespace DNS, para el dominio raíz crea estos registros **A**:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

Crea también un **CNAME**:

- Host: `www`
- Valor: `epaulinob.github.io`

No modifiques los registros **MX** ni **TXT**. Esos se quedan como están para el correo y la verificación del dominio.

Do not change the **MX** or **TXT** records.

## Enlace de agenda y retrato / Booking link and portrait

Los enlaces, el contacto y los textos en español e inglés están en `src/config/site.ts`.

- Para cambiar el calendario, edita solo `bookingUrl`.
- Para agregar un retrato después, coloca la imagen en `public/` (por ejemplo `public/portrait.jpg`) y asigna `portraitSrc` a `'portrait.jpg'`. Déjalo en `null` para conservar el diseño con el logo.
