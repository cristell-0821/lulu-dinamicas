import ComoParticipar from './components/ComoParticipar'
import Condiciones from './components/Condiciones'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Icon from './components/Icon'
import Premios from './components/Premios'
import WhatsApp from './components/WhatsApp'

export default function App() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Hero />
      <main className="flex-1 w-full pb-16 flex flex-col gap-16 md:gap-20">
        <Premios />
        <ComoParticipar />
        <WhatsApp />
        <Condiciones />
      </main>
      <Footer />
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <a href="#como-participar" className="min-h-13 px-6 rounded-full bg-amarillo text-on-amarillo glow-yellow font-extrabold inline-flex items-center gap-2 whitespace-nowrap transition-transform active:scale-95">
          Participa por S/2 <Icon name="confirmation_number" />
        </a>
      </div>
    </div>
  )
}
