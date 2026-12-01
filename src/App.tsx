import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { FlagshipSection } from './components/FlagshipSection'
import { DeploymentsSection } from './components/DeploymentsSection'
import { TechStackSection } from './components/TechStackSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { PhoneCall } from 'lucide-react'
import { COMPANY_INFO } from './data/portfolioData'

export function App() {
  const [contactFocusKey, setContactFocusKey] = useState(0)

  const handleOpenContact = () => {
    setContactFocusKey(prev => prev + 1)
    const contactElem = document.getElementById('contact')
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans selection:bg-blue-500/20 selection:text-blue-700">
      {/* Top Navbar */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero with domain branding & live statistics */}
        <Hero />

        {/* 2. Core Business Flagships: AtithiFlow POS, Smart Dairy OS, AutoDrop P2P */}
        <FlagshipSection />

        {/* 3. Client Deployments & Separated Game Labs */}
        <DeploymentsSection />

        {/* 4. Production Architecture & Capabilities */}
        <TechStackSection />

        {/* 5. Direct Founder Contact & WhatsApp Inquiry */}
        <ContactSection key={contactFocusKey} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Mobile Quick Action Pill (Sticky at bottom right) */}
      <div className="fixed bottom-5 right-5 z-40">
        <a
          href={`https://wa.me/${COMPANY_INFO.contact.whatsapp}?text=${encodeURIComponent(`Hello ${COMPANY_INFO.founder}! I visited ${COMPANY_INFO.domain} and want to discuss a software project.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xl shadow-emerald-600/30 transition-transform hover:scale-105 active:scale-95 group"
        >
          <PhoneCall className="w-4 h-4 fill-white" />
          <span className="hidden sm:inline">WhatsApp Rahul</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      </div>
    </div>
  )
}

export default App
