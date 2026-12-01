import { ArrowRight, Smartphone, Layers, ShieldCheck, Zap, MessageSquare } from 'lucide-react'
import { COMPANY_INFO } from '../data/portfolioData'

export const Hero = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-light-grid bg-radial-vignette border-b border-slate-200/80">
      
      {/* Subtle ambient light gradient blur */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-blue-500/10 via-indigo-500/10 to-cyan-500/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        {/* Founder Live Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold mb-6 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          <span className="text-slate-900 font-mono">{COMPANY_INFO.name}</span>
          <span className="text-slate-300">|</span>
          <span className="text-blue-700 font-medium">Founder & Architect: {COMPANY_INFO.founder}</span>
        </div>

        {/* Big Bold Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-5 leading-[1.15]">
          Engineering Real-World <br className="hidden sm:inline" />
          <span className="text-gradient-blue">Mobile Apps</span> & <span className="text-gradient-purple">SaaS Platforms</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-normal">
          We architect and ship production-ready software—from hotel QR table ordering systems and dairy collection OS to real-time P2P sync engines and high-conversion client platforms.
        </p>

        {/* Action Buttons (Touch-Friendly on Mobile) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12 sm:mb-14">
          <a
            href="#products"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Explore Flagship Products</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#deployments"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-sm transition-all shadow-xs active:scale-95 flex items-center justify-center gap-2"
          >
            <span>View Deployed Projects</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span>Contact</span>
          </a>
        </div>

        {/* Quick Highlights Strip (Bento-style metrics) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
          
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-blue-600 text-xs font-semibold mb-1">
              <Smartphone className="w-4 h-4" />
              <span>Mobile-First</span>
            </div>
            <div className="text-slate-900 font-bold text-sm sm:text-base">React Native / Expo</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Android APK & iOS Ready</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-semibold mb-1">
              <Zap className="w-4 h-4" />
              <span>Real-Time Speed</span>
            </div>
            <div className="text-slate-900 font-bold text-sm sm:text-base">WebSockets & P2P</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Sub-50ms sync latency</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-semibold mb-1">
              <Layers className="w-4 h-4" />
              <span>Production Track</span>
            </div>
            <div className="text-slate-900 font-bold text-sm sm:text-base">7+ Shipped Projects</div>
            <div className="text-[11px] text-slate-500 mt-0.5">From SaaS to E-Commerce</div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="flex items-center gap-2 text-purple-600 text-xs font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Execution</span>
            </div>
            <div className="text-slate-900 font-bold text-sm sm:text-base">Zero Bloat</div>
            <div className="text-[11px] text-slate-500 mt-0.5">Direct Founder Delivery</div>
          </div>

        </div>

      </div>
    </section>
  )
}
