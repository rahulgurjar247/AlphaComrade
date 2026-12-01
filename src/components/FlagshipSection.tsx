import { useState } from 'react'
import { 
  Layers, 
  CheckCircle2, 
  Utensils, 
  Milk, 
  Wifi, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react'
import { FLAGSHIP_MVPS } from '../data/portfolioData'

export const FlagshipSection = () => {
  const [activeTab, setActiveTab] = useState<string>('atithiflow-pos')

  const currentProduct = FLAGSHIP_MVPS.find(p => p.id === activeTab) || FLAGSHIP_MVPS[0]

  return (
    <section id="products" className="py-20 sm:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-3">
            <Layers className="w-3.5 h-3.5" />
            CORE BUSINESS SYSTEMS
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Flagship <span className="text-gradient-blue">Products & MVPs</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-base mt-2 max-w-xl mx-auto">
            Deeply engineered solutions built to solve real operational bottlenecks in hospitality, dairy, and local data exchange.
          </p>

          {/* Touch-Friendly Tab Switcher */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 max-w-xl mx-auto shadow-xs">
            {FLAGSHIP_MVPS.map((prod) => {
              const isSelected = prod.id === activeTab
              return (
                <button
                  key={prod.id}
                  onClick={() => setActiveTab(prod.id)}
                  className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  {prod.id === 'atithiflow-pos' && <Utensils className="w-3.5 h-3.5" />}
                  {prod.id === 'dairypulse-os' && <Milk className="w-3.5 h-3.5" />}
                  {prod.id === 'autodrop-p2p' && <Wifi className="w-3.5 h-3.5" />}
                  <span>{prod.title.split(' ')[0]} {prod.title.split(' ')[1]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Product Showcase Card */}
        <div className="bg-slate-50/70 p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Product Details (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider">
                  {currentProduct.badge ?? currentProduct.category}
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {currentProduct.status}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {currentProduct.title}
                </h3>
                <p className="text-xs sm:text-sm text-blue-700 font-semibold mt-1">
                  {currentProduct.tagline}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                  {currentProduct.description}
                </p>
              </div>

              {/* Highlights List */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">Core Capabilities:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentProduct.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {currentProduct.tags.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white border border-slate-200 text-slate-700 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Visual Metrics Card (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              
              {/* Product Stat Badges */}
              {currentProduct.stats && (
                <div className="grid grid-cols-2 gap-3">
                  {currentProduct.stats.map((st, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white border border-slate-200 text-center shadow-2xs">
                      <div className="text-lg sm:text-2xl font-black text-blue-600">{st.value}</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5 uppercase tracking-wider">{st.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Architecture Blueprint Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>System Reliability</span>
                  </div>
                  <span className="text-[11px] text-blue-700 font-mono font-bold">100% Tested</span>
                </div>

                <div className="text-xs text-slate-700 space-y-2">
                  <div className="flex justify-between items-center py-1 border-b border-slate-100">
                    <span className="text-slate-500">Architecture</span>
                    <span className="font-mono text-slate-900 font-medium">Full-Stack / Offline-First</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-slate-100">
                    <span className="text-slate-500">Mobile Delivery</span>
                    <span className="font-mono text-slate-900 font-medium">Expo Native / APK</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-slate-500">API Speed</span>
                    <span className="font-mono text-emerald-600 font-bold">&lt; 50ms Realtime</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="w-full mt-2 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center gap-1.5 border border-blue-200 transition active:scale-95"
                >
                  <span>Inquire About This Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
