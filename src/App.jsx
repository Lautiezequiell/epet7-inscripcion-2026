import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import RequisitosList from './components/RequisitosList'
import ContactInfo from './components/ContactInfo'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-200 via-primary-100 to-white">
      <a href="#requisitos" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 btn-primary">Saltar al contenido</a>
      <Header />
      <main>
        <Hero />
        <RequisitosList />
        <ContactInfo />
      </main>
      <Footer />
    </div>
  )
}

export default App
