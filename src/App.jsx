import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(129,140,248,0.12),transparent_30%),radial-gradient(circle_at_80%_5%,rgba(236,72,153,0.1),transparent_28%),radial-gradient(circle_at_45%_85%,rgba(16,185,129,0.1),transparent_26%)] blur-3xl"
        aria-hidden="true"
      ></div>

      <div className="relative z-10">
        <Header />
        <Hero />
        <Features />
        <Services />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
