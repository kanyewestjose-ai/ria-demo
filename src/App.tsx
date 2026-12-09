import { About } from './components/About'
import { AppointmentSteps } from './components/AppointmentSteps'
import { Clinic } from './components/Clinic'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { DemoNotice, Header } from './components/Header'
import { Hero } from './components/Hero'
import { Reviews } from './components/Reviews'
import { ServicesStrip } from './components/ServicesStrip'
import { Treatments } from './components/Treatments'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
      >
        Pular para o conteúdo
      </a>
      <DemoNotice />
      <Header />
      <main id="conteudo">
        <Hero />
        <ServicesStrip />
        <About />
        <Clinic />
        <Treatments />
        <AppointmentSteps />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
