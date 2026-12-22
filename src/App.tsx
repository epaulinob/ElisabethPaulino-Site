import { About } from './components/About'
import { Contact } from './components/Contact'
import { Credentials } from './components/Credentials'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Payments } from './components/Payments'
import { Services } from './components/Services'
import { useLanguage } from './i18n/LanguageContext'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.skip}
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Services />
        <HowItWorks />
        <Payments />
        <About />
        <Credentials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
