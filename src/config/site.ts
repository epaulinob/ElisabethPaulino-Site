export type Lang = 'es' | 'en'

export const serviceIds = [
  'bookkeeping',
  'taxes',
  'payroll',
  'exploration',
] as const
export type ServiceId = (typeof serviceIds)[number]

/**
 * Single source of truth for links, contact details, and bilingual copy.
 * To swap the booking calendar (for example from Google Calendar to Cal.com),
 * change `bookingUrl` only.
 *
 * To add a portrait later: place a clean headshot in /public (for example
 * /portrait.jpg) and set `portraitSrc` to that path. Leave it null to keep
 * the logo-led layout. Do not add an empty photo placeholder.
 */
function publicAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\.?\//, '')}`
}

export const siteConfig = {
  brandName: 'Elisabeth Paulino',
  siteUrl: 'https://elisabethpaulino.com',
  bookingUrl: 'https://calendar.app.google/5zDZ7CDGgScJSpAh6',
  whatsappUrl: 'https://wa.me/19073028116',
  email: 'office@elisabethpaulino.com',
  emailHref: 'mailto:office@elisabethpaulino.com',
  phoneDisplay: '+1 (401) 206-0128',
  phoneHref: 'tel:+14012060128',
  whatsappDisplay: '+1 (907) 302-8116',
  logoSrc: publicAsset('logo-hex.png'),
  markSrc: publicAsset('logo-mark.png'),
  portraitSrc: null as string | null,
  copyrightYear: 2026,
  storageKey: 'ep-lang',
} as const

export function portraitUrl() {
  return siteConfig.portraitSrc ? publicAsset(siteConfig.portraitSrc) : null
}

export const navItems = [
  { href: '#servicios', key: 'services' },
  { href: '#como-funciona', key: 'how' },
  { href: '#pagos', key: 'payments' },
  { href: '#credenciales', key: 'credentials' },
  { href: '#preguntas', key: 'faq' },
  { href: '#contacto', key: 'contact' },
] as const

type NavKey = (typeof navItems)[number]['key']

export type Credential = {
  id: string
  title: string
  issuer: string
  detail?: string
  href: string
  imageSrc: string | null
  imageAlt: string
}

export type Copy = {
  metaTitle: string
  metaDescription: string
  skip: string
  menuOpen: string
  menuClose: string
  langLabel: string
  nav: Record<NavKey, string>
  heroEyebrow: string
  subtitle: string
  motto: string
  heroLead: string
  ctaPrimary: string
  ctaSublabel: string
  ctaPolicy: string
  ctaWhatsapp: string
  selectorTitle: string
  selectorHint: string
  serviceChoose: string
  serviceLabels: Record<ServiceId, string>
  serviceSummaries: Record<ServiceId, string>
  whatsappMessages: Record<ServiceId, string>
  trustServices: string
  trustTimezone: string
  trustAudience: string
  servicesEyebrow: string
  servicesTitle: string
  servicesLead: string
  services: {
    id: ServiceId
    title: string
    body: string
    points: string[]
  }[]
  howEyebrow: string
  howTitle: string
  howLead: string
  steps: { title: string; body: string }[]
  midCtaTitle: string
  midCtaBody: string
  paymentsEyebrow: string
  paymentsTitle: string
  paymentsBody: string
  paymentsNote: string
  aboutEyebrow: string
  aboutTitle: string
  aboutBody: string[]
  aboutFacts: { label: string; value: string }[]
  portraitAlt: string
  credentialsEyebrow: string
  credentialsTitle: string
  credentialsLead: string
  credentialsVerify: string
  credentials: Credential[]
  faqEyebrow: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  contactEyebrow: string
  contactTitle: string
  contactLead: string
  contactEmail: string
  contactPhone: string
  contactWhatsapp: string
  contactHours: string
  footerBlurb: string
  footerRights: string
}

const workforceBadge = publicAsset('badges/quickbooks-workforce.png')
const certifiedUserBadge = publicAsset('badges/quickbooks-certified-user.png')
const taxPrepBadge = publicAsset('badges/intuit-tax-preparation.png')
const wesBadge = publicAsset('badges/wes-academic-qualifications.png')

export const copy: Record<Lang, Copy> = {
  es: {
    metaTitle:
      'Elisabeth Paulino | Bookkeeping, Organización Contable, Payroll y Preparación de Impuestos',
    metaDescription:
      'Bookkeeping, organización contable, payroll y preparación de impuestos para personas y pequeños negocios. Agenda una cita de exploración gratuita de 30 minutos.',
    skip: 'Saltar al contenido',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    langLabel: 'Idioma',
    nav: {
      services: 'Servicios',
      how: 'Cómo funciona',
      payments: 'Pagos',
      credentials: 'Credenciales',
      faq: 'Preguntas',
      contact: 'Contacto',
    },
    heroEyebrow: 'Personas y pequeños negocios',
    subtitle:
      'Bookkeeping, Organización Contable, Payroll y Preparación de Impuestos',
    motto: 'Tú haz crecer tu negocio; yo me encargo de tus números.',
    heroLead:
      'Te ayudo a ordenar tus libros, entender tus números y preparar tus impuestos con un proceso claro y a tu ritmo.',
    ctaPrimary: 'Agenda tu cita gratuita (30 min)',
    ctaSublabel: 'Cita de exploración y preguntas concretas',
    ctaPolicy: 'Al agendar podrás revisar nuestras políticas de servicios.',
    ctaWhatsapp: 'Escríbeme por WhatsApp',
    selectorTitle: '¿Qué tipo de servicio buscas?',
    selectorHint: 'Elige un servicio para ver qué esperar y preparar tu mensaje.',
    serviceChoose: 'Elegir y agendar',
    serviceLabels: {
      bookkeeping: 'Bookkeeping',
      taxes: 'Taxes',
      payroll: 'Payroll (Nómina)',
      exploration: 'Exploración de servicios',
    },
    serviceSummaries: {
      bookkeeping:
        'Bookkeeping mensual en QuickBooks Online, conciliaciones, informes claros y puesta al día de libros atrasados.',
      taxes:
        'Preparación de impuestos personales y de pequeños negocios, con guía para la temporada 2027 y una lista clara para reunir tus documentos.',
      payroll:
        'Payroll (Nómina) para pequeños negocios, con un proceso claro para pagar a tu equipo y mantener los registros al día.',
      exploration:
        'Cita gratuita de 30 minutos para hacer preguntas concretas y definir el siguiente paso.',
    },
    whatsappMessages: {
      bookkeeping: 'Hola Elisabeth, me interesa el servicio de Bookkeeping.',
      taxes: 'Hola Elisabeth, me interesa el servicio de Taxes.',
      payroll: 'Hola Elisabeth, me interesa el servicio de Payroll (Nómina).',
      exploration:
        'Hola Elisabeth, me interesa la Exploración de servicios.',
    },
    trustServices: 'Bookkeeping, Taxes y Payroll',
    trustTimezone: 'Cita gratuita de 30 minutos',
    trustAudience: 'Personas y pequeños negocios',
    servicesEyebrow: 'Servicios',
    servicesTitle: 'Claridad contable, sin complicaciones',
    servicesLead:
      'Bookkeeping, Taxes, Payroll y una exploración de servicios para definir el siguiente paso.',
    services: [
      {
        id: 'bookkeeping',
        title: 'Bookkeeping',
        body: 'Bookkeeping mensual en QuickBooks Online, con conciliaciones, informes claros y puesta al día de registros atrasados.',
        points: [
          'Bookkeeping mensual en QuickBooks Online',
          'Conciliaciones e informes claros para decidir con confianza',
          'Clean-up y puesta al día de libros atrasados',
        ],
      },
      {
        id: 'taxes',
        title: 'Taxes',
        body: 'Preparación de impuestos personales y de pequeños negocios, con orientación proactiva para la temporada 2027.',
        points: [
          'Declaraciones personales y de pequeños negocios',
          'Guía proactiva para la temporada de impuestos 2027',
          'Lista clara para reunir tus documentos',
        ],
      },
      {
        id: 'payroll',
        title: 'Payroll (Nómina)',
        body: 'Nómina para pequeños negocios, con un proceso claro para pagar a tu equipo y mantener los registros organizados.',
        points: [
          'Procesamiento de nómina para pequeños negocios',
          'Registro claro de pagos a tu equipo',
          'Acompañamiento para mantener la nómina al día',
        ],
      },
      {
        id: 'exploration',
        title: 'Exploración de servicios',
        body: 'Cita gratuita de 30 minutos para hacer preguntas concretas y definir el siguiente paso.',
        points: [
          'Cita de exploración gratuita de 30 minutos',
          'Cita agendada en línea',
          'Preguntas concretas y un siguiente paso claro',
        ],
      },
    ],
    howEyebrow: 'Cómo funciona',
    howTitle: 'Tres pasos para empezar',
    howLead:
      'Empiezas con una conversación breve y sin costo. Si avanzamos, seguimos con un plan claro.',
    steps: [
      {
        title: 'Agenda tu cita',
        body: 'Agenda tu cita de exploración gratuita (30 min).',
      },
      {
        title: 'Revisamos tu situación',
        body: 'Conversamos sobre tu situación y te envío un plan claro.',
      },
      {
        title: 'Avanzamos con tus números',
        body: 'Mantenemos tus libros, nómina e impuestos al día, con un proceso claro.',
      },
    ],
    midCtaTitle: '¿Lista o listo para ordenar tus números?',
    midCtaBody:
      'La cita de exploración dura 30 minutos, no tiene costo y se agenda en línea.',
    paymentsEyebrow: 'Pagos',
    paymentsTitle: 'Pagos a plazos con Affirm',
    paymentsBody:
      'Las facturas elegibles de QuickBooks Payments pueden ofrecer pagos a plazos con Affirm, para que puedas manejar con más comodidad cuentas de impuestos o de contabilidad de mayor monto.',
    paymentsNote:
      'Affirm está disponible a través de las facturas de QuickBooks Payments, sujeto a la elegibilidad de Affirm. Este sitio no procesa pagos ni muestra tasas.',
    aboutEyebrow: 'Sobre el servicio',
    aboutTitle: 'Un acompañamiento cercano',
    aboutBody: [
      'Soy Elisabeth Paulino. Trabajo con personas y pequeños negocios que quieren sus libros en orden y sus impuestos preparados con tiempo y claridad.',
      'Conversamos, revisamos documentos y avanzamos con un proceso claro, para que sepas qué sigue en cada paso.',
    ],
    aboutFacts: [
      { label: 'Servicios', value: 'Bookkeeping, Taxes y Payroll' },
      { label: 'Cita de exploración', value: '30 minutos, sin costo' },
      { label: 'Enfoque', value: 'Personas y pequeños negocios' },
    ],
    portraitAlt: 'Retrato de Elisabeth Paulino',
    credentialsEyebrow: 'Credenciales',
    credentialsTitle: 'Credenciales y certificaciones',
    credentialsLead:
      'Estas credenciales verificadas respaldan el trabajo de bookkeeping, payroll e impuestos. Cada tarjeta abre el enlace oficial de verificación.',
    credentialsVerify: 'Verificar credencial',
    credentials: [
      {
        id: 'workforce',
        title: 'QuickBooks Workforce Certification',
        issuer: 'Emitido por Intuit',
        detail: 'Antes llamada QuickBooks Online Payroll Certification',
        href: 'https://www.credly.com/badges/4ed47bcd-7c1a-4ca2-bd34-b368c6bff5fa/public_url',
        imageSrc: workforceBadge,
        imageAlt: 'Insignia QuickBooks Workforce Certification de Intuit',
      },
      {
        id: 'certified-user',
        title: 'QuickBooks Certified User — Online Version',
        issuer: 'Emitido por Intuit Job Readiness',
        href: 'https://www.credly.com/badges/c645982a-2957-4970-9893-f4ae09a5d260/public_url',
        imageSrc: certifiedUserBadge,
        imageAlt: 'Insignia QuickBooks Certified User Online',
      },
      {
        id: 'tax-prep',
        title: 'Intuit Academy Tax Preparation Training',
        issuer: 'Emitido por Intuit',
        href: 'https://www.credly.com/badges/4ecc3c68-f230-4647-951e-6bf6bf5438ac/public_url',
        imageSrc: taxPrepBadge,
        imageAlt: 'Insignia Intuit Academy Tax Preparation Training',
      },
      {
        id: 'wes',
        title: 'Verified International Academic Qualifications',
        issuer: 'Emitido por World Education Services (WES)',
        href: 'https://www.credly.com/badges/e89537c8-718f-4f57-9d3a-45451ad4a686',
        imageSrc: wesBadge,
        imageAlt: 'Insignia Verified International Academic Qualifications de WES',
      },
      {
        id: 'alaska-license',
        title: 'Licencia comercial de Alaska #2229560',
        issuer:
          'Alaska Department of Commerce, Community, and Economic Development',
        detail: 'DBA Elisabeth Paulino · Vigente del 1 dic 2026 al 31 dic 2027',
        href: 'https://drive.google.com/file/d/1mj_YJkQSaEZxWNyupIMlluIFOxIK8CM-/view',
        imageSrc: null,
        imageAlt: 'Licencia comercial de Alaska #2229560',
      },
    ],
    faqEyebrow: 'Preguntas',
    faqTitle: 'Respuestas claras antes de empezar',
    faqs: [
      {
        q: '¿Ofreces servicio de payroll?',
        a: 'Sí. Además de bookkeeping y taxes, ofrezco Payroll (Nómina) para pequeños negocios. En la cita de exploración definimos si ese servicio encaja con lo que necesitas.',
      },
      {
        q: '¿Cómo se agendan las citas?',
        a: 'Las citas se agendan en línea. El enlace del calendario muestra los horarios disponibles para que confirmes la hora antes de reservar.',
      },
      {
        q: '¿Cómo funcionan los pagos a plazos con Affirm?',
        a: 'Los pagos a plazos con Affirm están disponibles en facturas elegibles de QuickBooks Payments, sujetos a la elegibilidad de Affirm. Las condiciones se confirman al pagar la factura; este sitio no procesa el pago.',
      },
      {
        q: '¿Qué debo tener listo para la cita gratuita de 30 minutos?',
        a: 'No necesitas enviar documentos para agendar. Ten a mano un resumen breve de tu situación —impuestos personales, libros del negocio o ambos—, las preguntas que quieras resolver y, si lo sabes, si tus registros están al día. Si decidimos trabajar juntos, después te indicaré qué reunir. Al agendar podrás revisar nuestras políticas de servicios.',
      },
    ],
    contactEyebrow: 'Contacto',
    contactTitle: 'Hablemos de tus libros e impuestos',
    contactLead:
      'Agenda la cita de exploración gratuita o escríbeme. Respondo tus mensajes y te indico el siguiente paso con claridad.',
    contactEmail: 'Correo',
    contactPhone: 'Teléfono',
    contactWhatsapp: 'WhatsApp',
    contactHours: 'Cita de exploración',
    footerBlurb:
      'Bookkeeping, organización contable, payroll y preparación de impuestos.',
    footerRights: '© 2026 Elisabeth Paulino',
  },
  en: {
    metaTitle:
      'Elisabeth Paulino | Bookkeeping, Financial Organization, Payroll & Tax Preparation',
    metaDescription:
      'Bookkeeping, financial organization, payroll, and tax preparation for individuals and small businesses. Book a free 30-minute discovery call.',
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language',
    nav: {
      services: 'Services',
      how: 'How it works',
      payments: 'Payments',
      credentials: 'Credentials',
      faq: 'FAQ',
      contact: 'Contact',
    },
    heroEyebrow: 'Individuals and small businesses',
    subtitle:
      'Bookkeeping, Financial Organization, Payroll & Tax Preparation',
    motto: 'You grow your business—I handle your numbers.',
    heroLead:
      'I help you organize your books, understand your numbers, and prepare your taxes through a clear process that moves at your pace.',
    ctaPrimary: 'Book a Free 30-Min Call',
    ctaSublabel: 'Discovery & Q&A call',
    ctaPolicy: "You'll be able to review our service policies when booking.",
    ctaWhatsapp: 'Message on WhatsApp',
    selectorTitle: 'Which service are you looking for?',
    selectorHint: 'Choose a service to see what to expect and prepare your message.',
    serviceChoose: 'Choose and book',
    serviceLabels: {
      bookkeeping: 'Bookkeeping',
      taxes: 'Taxes',
      payroll: 'Payroll',
      exploration: 'Service Exploration',
    },
    serviceSummaries: {
      bookkeeping:
        'Monthly QuickBooks Online bookkeeping, reconciliations, clear reports, and catch-up for records that fell behind.',
      taxes:
        'Personal and small-business tax preparation, with 2027 tax-season guidance and a clear checklist for gathering your documents.',
      payroll:
        'Payroll for small businesses, with a clear process to pay your team and keep records current.',
      exploration:
        'A free 30-minute call to ask concrete questions and map out the right next step.',
    },
    whatsappMessages: {
      bookkeeping: "Hi Elisabeth, I'm interested in Bookkeeping.",
      taxes: "Hi Elisabeth, I'm interested in Taxes.",
      payroll: "Hi Elisabeth, I'm interested in Payroll.",
      exploration: "Hi Elisabeth, I'm interested in Service Exploration.",
    },
    trustServices: 'Bookkeeping, Taxes, and Payroll',
    trustTimezone: 'Free 30-minute call',
    trustAudience: 'Individuals and small businesses',
    servicesEyebrow: 'Services',
    servicesTitle: 'Clear books, without the clutter',
    servicesLead:
      'Bookkeeping, Taxes, Payroll, and a service exploration call to map the right next step.',
    services: [
      {
        id: 'bookkeeping',
        title: 'Bookkeeping',
        body: 'Monthly QuickBooks Online bookkeeping, with reconciliations, clear reports, and catch-up for behind-the-book records.',
        points: [
          'Monthly QuickBooks Online bookkeeping',
          'Reconciliations and clear reports for confident decisions',
          'Clean-up and catch-up for records that fell behind',
        ],
      },
      {
        id: 'taxes',
        title: 'Taxes',
        body: 'Personal and small-business tax preparation, with proactive guidance for the 2027 tax season.',
        points: [
          'Personal and small-business tax preparation',
          'Proactive guidance for tax season 2027',
          'A clear checklist for gathering your documents',
        ],
      },
      {
        id: 'payroll',
        title: 'Payroll',
        body: 'Payroll for small businesses, with a clear process to pay your team and keep records organized.',
        points: [
          'Payroll processing for small businesses',
          'Clear records of payments to your team',
          'Support to keep payroll current',
        ],
      },
      {
        id: 'exploration',
        title: 'Service Exploration',
        body: 'A free 30-minute discovery call to ask concrete questions and map out the right next step.',
        points: [
          'Free 30-minute discovery call',
          'Appointment scheduled online',
          'Concrete questions and a clear next step',
        ],
      },
    ],
    howEyebrow: 'How it works',
    howTitle: 'Three steps to get started',
    howLead:
      'You start with a short call at no cost. If we move forward, we continue with a clear plan.',
    steps: [
      {
        title: 'Book your call',
        body: 'Book your free 30-minute discovery call.',
      },
      {
        title: 'We review your needs',
        body: 'We review your needs and send a clear proposal.',
      },
      {
        title: 'We move your numbers forward',
        body: 'We keep your books, payroll, and taxes organized with a clear process.',
      },
    ],
    midCtaTitle: 'Ready to get your numbers in order?',
    midCtaBody:
      'The discovery call lasts 30 minutes, has no cost, and is scheduled online.',
    paymentsEyebrow: 'Payments',
    paymentsTitle: 'Installment payments with Affirm',
    paymentsBody:
      'Eligible QuickBooks Payments invoices can offer Affirm installment options, so larger tax or bookkeeping bills are easier to manage.',
    paymentsNote:
      'Affirm is available through QuickBooks Payments invoices, subject to Affirm eligibility. This site does not process payments or quote rates.',
    aboutEyebrow: 'About the practice',
    aboutTitle: 'Close, personal support',
    aboutBody: [
      'I am Elisabeth Paulino. I work with individuals and small businesses who want organized books and taxes prepared with time and clarity.',
      'We talk, review documents, and move the work forward with a clear process, so you know what comes next at each step.',
    ],
    aboutFacts: [
      { label: 'Services', value: 'Bookkeeping, Taxes, and Payroll' },
      { label: 'Discovery call', value: '30 minutes, no cost' },
      { label: 'Who I serve', value: 'Individuals and small businesses' },
    ],
    portraitAlt: 'Portrait of Elisabeth Paulino',
    credentialsEyebrow: 'Credentials',
    credentialsTitle: 'Credentials & Certifications',
    credentialsLead:
      'These verified credentials support the bookkeeping, payroll, and tax work. Each card opens the official verification link.',
    credentialsVerify: 'Verify credential',
    credentials: [
      {
        id: 'workforce',
        title: 'QuickBooks Workforce Certification',
        issuer: 'Issued by Intuit',
        detail: 'Formerly QuickBooks Online Payroll Certification',
        href: 'https://www.credly.com/badges/4ed47bcd-7c1a-4ca2-bd34-b368c6bff5fa/public_url',
        imageSrc: workforceBadge,
        imageAlt: 'Intuit QuickBooks Workforce Certification badge',
      },
      {
        id: 'certified-user',
        title: 'QuickBooks Certified User — Online Version',
        issuer: 'Issued by Intuit Job Readiness',
        href: 'https://www.credly.com/badges/c645982a-2957-4970-9893-f4ae09a5d260/public_url',
        imageSrc: certifiedUserBadge,
        imageAlt: 'QuickBooks Certified User Online badge',
      },
      {
        id: 'tax-prep',
        title: 'Intuit Academy Tax Preparation Training',
        issuer: 'Issued by Intuit',
        href: 'https://www.credly.com/badges/4ecc3c68-f230-4647-951e-6bf6bf5438ac/public_url',
        imageSrc: taxPrepBadge,
        imageAlt: 'Intuit Academy Tax Preparation Training badge',
      },
      {
        id: 'wes',
        title: 'Verified International Academic Qualifications',
        issuer: 'Issued by World Education Services (WES)',
        href: 'https://www.credly.com/badges/e89537c8-718f-4f57-9d3a-45451ad4a686',
        imageSrc: wesBadge,
        imageAlt: 'WES Verified International Academic Qualifications badge',
      },
      {
        id: 'alaska-license',
        title: 'Alaska Business License #2229560',
        issuer:
          'Alaska Department of Commerce, Community, and Economic Development',
        detail: 'DBA Elisabeth Paulino · Valid Dec 1, 2026 – Dec 31, 2027',
        href: 'https://drive.google.com/file/d/1mj_YJkQSaEZxWNyupIMlluIFOxIK8CM-/view',
        imageSrc: null,
        imageAlt: 'Alaska Business License #2229560',
      },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Clear answers before we begin',
    faqs: [
      {
        q: 'Do you offer payroll?',
        a: 'Yes. Along with bookkeeping and taxes, I offer Payroll for small businesses. On the discovery call we confirm whether that service fits what you need.',
      },
      {
        q: 'How are appointments scheduled?',
        a: 'Appointments are booked online. The calendar link shows available times so you can confirm before booking.',
      },
      {
        q: 'How do Affirm installment payments work?',
        a: 'Affirm installment payments are available on eligible QuickBooks Payments invoices, subject to Affirm eligibility. Terms are confirmed when you pay the invoice; this website does not process the payment.',
      },
      {
        q: 'What should I bring to the free 30-min call?',
        a: "You do not need to send documents to book. Have a short summary of your situation — personal taxes, business books, or both — the questions you want answered, and, if you know, whether your records are current. If we decide to work together, I will tell you what to gather afterward. You'll be able to review our service policies when booking.",
      },
    ],
    contactEyebrow: 'Contact',
    contactTitle: 'Let’s talk about your books and taxes',
    contactLead:
      'Book the free discovery call or send a message. I reply to messages and outline a clear next step.',
    contactEmail: 'Email',
    contactPhone: 'Phone',
    contactWhatsapp: 'WhatsApp',
    contactHours: 'Discovery call',
    footerBlurb:
      'Bookkeeping, financial organization, payroll, and tax preparation.',
    footerRights: '© 2026 Elisabeth Paulino',
  },
}

export function whatsappHref(lang: Lang, service: ServiceId | null) {
  if (!service) return siteConfig.whatsappUrl
  const text = copy[lang].whatsappMessages[service]
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`
}
