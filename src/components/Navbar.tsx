import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Sparkles, Smartphone, Globe, Code2 } from 'lucide-react'
import { COMPANY_INFO } from '../data/portfolioData'

interface NavbarProps {
  onOpenContact?: () => void
}

export const Navbar = ({ onOpenContact }: NavbarProps) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-xs py-3' 
        : 'bg-transparent py-4 sm:py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-md shadow-blue-500/20">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 text-lg tracking-tighter">
                  AC
                </span>
              </div>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  {COMPANY_INFO.name}
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  {COMPANY_INFO.domain}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 tracking-wide">
                By {COMPANY_INFO.founder}
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/90 p-1.5 rounded-full border border-slate-200 shadow-xs backdrop-blur-md">
            <a 
              href="#products" 
              className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all flex items-center gap-1.5"
            >
              <Smartphone className="w-3.5 h-3.5 text-blue-600" />
              Flagship Products
            </a>
            <a 
              href="#deployments" 
              className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              Deployments
            </a>
            <a 
              href="#stack" 
              className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5 text-purple-600" />
              Capabilities
            </a>
          </nav>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              onClick={onOpenContact}
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-bold rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-md shadow-blue-500/20 active:scale-95 gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 active:scale-95 transition shadow-xs"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Touch-Optimized Light Theme) */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-col gap-2">
          <a
            href="#products"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl text-slate-700 hover:bg-slate-100 font-medium text-sm transition"
          >
            <Smartphone className="w-4 h-4 text-blue-600" />
            <span>Flagship Products & MVPs</span>
          </a>
          <a
            href="#deployments"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl text-slate-700 hover:bg-slate-100 font-medium text-sm transition"
          >
            <Globe className="w-4 h-4 text-indigo-600" />
            <span>Live Deployments</span>
          </a>
          <a
            href="#stack"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl text-slate-700 hover:bg-slate-100 font-medium text-sm transition"
          >
            <Code2 className="w-4 h-4 text-purple-600" />
            <span>Tech Capabilities</span>
          </a>

          <div className="pt-2 border-t border-slate-100 mt-1">
            <a
              href="#contact"
              onClick={() => {
                setMobileMenuOpen(false)
                if (onOpenContact) onOpenContact()
              }}
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md shadow-blue-500/20"
            >
              <span>Direct Founder Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
