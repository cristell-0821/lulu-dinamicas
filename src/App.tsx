import ComoParticipar from './components/ComoParticipar'
import Condiciones from './components/Condiciones'
import EnVivo from './components/EnVivo'
import Footer from './components/Footer'
import Hero from './components/Hero'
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
        <EnVivo />
        <Condiciones />
      </main>
      <Footer />
    </div>
  )
}
