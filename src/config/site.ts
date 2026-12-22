export type Lang = 'es' | 'en'

export const serviceIds = ['bookkeeping', 'taxes', 'exploration'] as const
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
  { href: '#preguntas', key: 'faq' },
  { href: '#contacto', key: 'contact' },
] as const

type NavKey = (typeof navItems)[number]['key']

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
  trustVirtual: string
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
  faqEyebrow: string
  faqTitle: string
  faqs: { q: string; a: string }[]
  contactEyebrow: string
  contactTitle: string
  contactLead: string
  contactEmail: string
  contactPhone: string
  contactWhatsapp: string
  contactModality: string
  contactHours: string
  footerBlurb: string
  footerRights: string
}

export const copy: Record<Lang, Copy> = {
  es: {
    metaTitle:
      'Elisabeth Paulino | Bookkeeping, Organización Contable y Preparación de Impuestos Virtual',
    metaDescription:
      'Bookkeeping, organización contable y preparación de impuestos 100% virtual para personas y pequeños negocios. Agenda una cita de exploración gratuita de 30 minutos en horario de Alaska.',
    skip: 'Saltar al contenido',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    langLabel: 'Idioma',
    nav: {
      services: 'Servicios',
      how: 'Cómo funciona',
      payments: 'Pagos',
      faq: 'Preguntas',
      contact: 'Contacto',
    },
    heroEyebrow: '100% virtual · Personas y pequeños negocios',
    subtitle:
      'Bookkeeping, Organización Contable y Preparación de Impuestos Virtual',
    motto: 'Disfrutar de la vida mientras emprendes todo lo que se te ocurra.',
    heroLead:
      'Te ayudo a ordenar tus libros, entender tus números y preparar tus impuestos con un proceso claro, remoto y a tu ritmo.',
    ctaPrimary: 'Agenda tu cita gratuita (30 min)',
    ctaSublabel:
      'Cita de exploración y preguntas concretas · Horario de Alaska',
    ctaPolicy: 'Al agendar podrás revisar nuestras políticas de servicios.',
    ctaWhatsapp: 'Escríbeme por WhatsApp',
    selectorTitle: '¿Qué tipo de servicio buscas?',
    selectorHint: 'Elige un servicio para ver qué esperar y preparar tu mensaje.',
    serviceChoose: 'Elegir y agendar',
    serviceLabels: {
      bookkeeping: 'Bookkeeping',
      taxes: 'Taxes',
      exploration: 'Exploración de servicios',
    },
    serviceSummaries: {
      bookkeeping:
        'Bookkeeping mensual en QuickBooks Online, conciliaciones, informes claros y puesta al día de libros atrasados.',
      taxes:
        'Preparación de impuestos personales y de pequeños negocios, con guía para la temporada 2027 y una lista clara para el proceso virtual.',
      exploration:
        'Cita gratuita de 30 minutos en horario de Alaska (AKST/AKDT) para hacer preguntas concretas y definir el siguiente paso.',
    },
    whatsappMessages: {
      bookkeeping: 'Hola Elisabeth, me interesa el servicio de Bookkeeping.',
      taxes: 'Hola Elisabeth, me interesa el servicio de Taxes.',
      exploration:
        'Hola Elisabeth, me interesa la Exploración de servicios.',
    },
    trustVirtual: 'Atención 100% virtual',
    trustTimezone: 'Citas en horario de Alaska (AKST / AKDT)',
    trustAudience: 'Personas y pequeños negocios',
    servicesEyebrow: 'Servicios',
    servicesTitle: 'Claridad contable, sin complicaciones',
    servicesLead:
      'Bookkeeping, Taxes y una exploración de servicios para definir el siguiente paso, con un proceso 100% virtual.',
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
          'Lista clara para el proceso virtual',
        ],
      },
      {
        id: 'exploration',
        title: 'Exploración de servicios',
        body: 'Cita gratuita de 30 minutos, en horario de Alaska (AKST/AKDT), para hacer preguntas concretas y definir el siguiente paso.',
        points: [
          'Cita de exploración gratuita de 30 minutos',
          'Horario de Alaska (AKST / AKDT)',
          'Preguntas concretas y un siguiente paso claro',
        ],
      },
    ],
    howEyebrow: 'Cómo funciona',
    howTitle: 'Tres pasos, todo a distancia',
    howLead:
      'Empiezas con una conversación breve y sin costo. Si avanzamos, el trabajo sigue de forma virtual.',
    steps: [
      {
        title: 'Agenda tu cita',
        body: 'Agenda tu cita de exploración gratuita (30 min, horario de Alaska).',
      },
      {
        title: 'Revisamos tu situación',
        body: 'Conversamos sobre tu situación y te envío un plan claro.',
      },
      {
        title: 'Trabajamos en línea',
        body: 'Trabajamos 100% virtual para mantener tus libros e impuestos al día.',
      },
    ],
    midCtaTitle: '¿Lista o listo para ordenar tus números?',
    midCtaBody:
      'La cita de exploración dura 30 minutos, no tiene costo y se agenda en horario de Alaska.',
    paymentsEyebrow: 'Pagos',
    paymentsTitle: 'Pagos a plazos con Affirm',
    paymentsBody:
      'Las facturas elegibles de QuickBooks Payments pueden ofrecer pagos a plazos con Affirm, para que puedas manejar con más comodidad cuentas de impuestos o de contabilidad de mayor monto.',
    paymentsNote:
      'Affirm está disponible a través de las facturas de QuickBooks Payments, sujeto a la elegibilidad de Affirm. Este sitio no procesa pagos ni muestra tasas.',
    aboutEyebrow: 'Sobre el servicio',
    aboutTitle: 'Un acompañamiento cercano, 100% virtual',
    aboutBody: [
      'Soy Elisabeth Paulino. Trabajo con personas y pequeños negocios que quieren sus libros en orden y sus impuestos preparados con tiempo y claridad.',
      'Todo el servicio es remoto: conversamos, revisamos documentos y avanzamos sin necesidad de una oficina física.',
    ],
    aboutFacts: [
      { label: 'Modalidad', value: '100% virtual' },
      { label: 'Horario de citas', value: 'Horario de Alaska (AKST / AKDT)' },
      { label: 'Enfoque', value: 'Personas y pequeños negocios' },
    ],
    portraitAlt: 'Retrato de Elisabeth Paulino',
    faqEyebrow: 'Preguntas',
    faqTitle: 'Respuestas claras antes de empezar',
    faqs: [
      {
        q: '¿Todo el servicio es virtual?',
        a: 'Sí. El servicio es 100% virtual. Trabajo de forma remota con personas y pequeños negocios, sin visitas a una oficina.',
      },
      {
        q: '¿En qué horario se agendan las citas?',
        a: 'Las citas se agendan en horario de Alaska (AKST / AKDT). Si estás en otra zona horaria, el enlace del calendario muestra la hora equivalente para que la confirmes antes de reservar.',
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
      'Agenda la cita de exploración gratuita o escríbeme. Respondo en horario de Alaska y el trabajo se realiza 100% virtual.',
    contactEmail: 'Correo',
    contactPhone: 'Teléfono',
    contactWhatsapp: 'WhatsApp',
    contactModality: 'Modalidad',
    contactHours: 'Horario de citas',
    footerBlurb:
      'Bookkeeping, organización contable y preparación de impuestos virtual.',
    footerRights: '© 2026 Elisabeth Paulino',
  },
  en: {
    metaTitle:
      'Elisabeth Paulino | Virtual Bookkeeping, Financial Organization & Tax Preparation',
    metaDescription:
      '100% virtual bookkeeping, financial organization, and tax preparation for individuals and small businesses. Book a free 30-minute discovery call in Alaska Time.',
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langLabel: 'Language',
    nav: {
      services: 'Services',
      how: 'How it works',
      payments: 'Payments',
      faq: 'FAQ',
      contact: 'Contact',
    },
    heroEyebrow: '100% virtual · Individuals and small businesses',
    subtitle: 'Virtual Bookkeeping, Financial Organization & Tax Preparation',
    motto: 'Enjoy life while building everything you imagine.',
    heroLead:
      'I help you organize your books, understand your numbers, and prepare your taxes through a clear, remote process that moves at your pace.',
    ctaPrimary: 'Book a Free 30-Min Call',
    ctaSublabel: 'Discovery & Q&A call · Alaska Time',
    ctaPolicy: "You'll be able to review our service policies when booking.",
    ctaWhatsapp: 'Message on WhatsApp',
    selectorTitle: 'Which service are you looking for?',
    selectorHint: 'Choose a service to see what to expect and prepare your message.',
    serviceChoose: 'Choose and book',
    serviceLabels: {
      bookkeeping: 'Bookkeeping',
      taxes: 'Taxes',
      exploration: 'Service Exploration',
    },
    serviceSummaries: {
      bookkeeping:
        'Monthly QuickBooks Online bookkeeping, reconciliations, clear reports, and catch-up for records that fell behind.',
      taxes:
        'Personal and small-business tax preparation, with 2027 tax-season guidance and a clear virtual checklist.',
      exploration:
        'A free 30-minute call in Alaska Time (AKST/AKDT) to ask concrete questions and map out the right next step.',
    },
    whatsappMessages: {
      bookkeeping: "Hi Elisabeth, I'm interested in Bookkeeping.",
      taxes: "Hi Elisabeth, I'm interested in Taxes.",
      exploration: "Hi Elisabeth, I'm interested in Service Exploration.",
    },
    trustVirtual: '100% virtual service',
    trustTimezone: 'Appointments in Alaska Time (AKST / AKDT)',
    trustAudience: 'Individuals and small businesses',
    servicesEyebrow: 'Services',
    servicesTitle: 'Clear books, without the clutter',
    servicesLead:
      'Bookkeeping, Taxes, and a service exploration call to map the right next step, all 100% virtual.',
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
          'A clear checklist for the virtual process',
        ],
      },
      {
        id: 'exploration',
        title: 'Service Exploration',
        body: 'A free 30-minute discovery call in Alaska Time (AKST/AKDT) to ask concrete questions and map out the right next step.',
        points: [
          'Free 30-minute discovery call',
          'Alaska Time (AKST / AKDT)',
          'Concrete questions and a clear next step',
        ],
      },
    ],
    howEyebrow: 'How it works',
    howTitle: 'Three steps, all remote',
    howLead:
      'You start with a short call at no cost. If we move forward, the work continues virtually.',
    steps: [
      {
        title: 'Book your call',
        body: 'Book your free 30-minute discovery call (Alaska time).',
      },
      {
        title: 'We review your needs',
        body: 'We review your needs and send a clear proposal.',
      },
      {
        title: 'We work online',
        body: 'We work 100% virtually to keep your books and taxes organized.',
      },
    ],
    midCtaTitle: 'Ready to get your numbers in order?',
    midCtaBody:
      'The discovery call lasts 30 minutes, has no cost, and is scheduled in Alaska Time.',
    paymentsEyebrow: 'Payments',
    paymentsTitle: 'Installment payments with Affirm',
    paymentsBody:
      'Eligible QuickBooks Payments invoices can offer Affirm installment options, so larger tax or bookkeeping bills are easier to manage.',
    paymentsNote:
      'Affirm is available through QuickBooks Payments invoices, subject to Affirm eligibility. This site does not process payments or quote rates.',
    aboutEyebrow: 'About the practice',
    aboutTitle: 'Close support, 100% virtual',
    aboutBody: [
      'I am Elisabeth Paulino. I work with individuals and small businesses who want organized books and taxes prepared with time and clarity.',
      'Every engagement is remote: we talk, review documents, and move the work forward without an office visit.',
    ],
    aboutFacts: [
      { label: 'Modality', value: '100% virtual' },
      { label: 'Appointment time', value: 'Alaska Time (AKST / AKDT)' },
      { label: 'Who I serve', value: 'Individuals and small businesses' },
    ],
    portraitAlt: 'Portrait of Elisabeth Paulino',
    faqEyebrow: 'FAQ',
    faqTitle: 'Clear answers before we begin',
    faqs: [
      {
        q: 'Is everything virtual?',
        a: 'Yes. The service is 100% virtual. I work remotely with individuals and small businesses, with no office visit.',
      },
      {
        q: 'What time zone are appointments in?',
        a: 'Appointments are scheduled in Alaska Time (AKST / AKDT). If you are in another time zone, the calendar link shows the equivalent time so you can confirm it before booking.',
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
      'Book the free discovery call or send a message. I respond on Alaska Time, and the work is done 100% virtually.',
    contactEmail: 'Email',
    contactPhone: 'Phone',
    contactWhatsapp: 'WhatsApp',
    contactModality: 'Modality',
    contactHours: 'Appointment time',
    footerBlurb:
      'Virtual bookkeeping, financial organization, and tax preparation.',
    footerRights: '© 2026 Elisabeth Paulino',
  },
}

export function whatsappHref(lang: Lang, service: ServiceId | null) {
  if (!service) return siteConfig.whatsappUrl
  const text = copy[lang].whatsappMessages[service]
  return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(text)}`
}
