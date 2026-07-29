import React from 'react'
import { Upload, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="gradient-hero grid-pattern min-h-[100dvh] flex items-center">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-400 text-xs sm:text-sm font-medium">AI-powered legal analysis — 94% accuracy</span>
          </div>

          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-balance mb-5 animate-fade-up">
            Your AI-Powered
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent">Legal Document</span>
            <br />
            Analyst
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            Read, understand, and analyze contracts, NDAs, and legal filings in seconds. Reduce manual review time by 80% while improving consistency.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => scrollTo('demo')}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-xl transition-all focus-ring shadow-lg shadow-blue-600/20"
            >
              <Upload className="w-4 h-4" />
              Analyze a Document
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo('capabilities')}
              className="inline-flex items-center gap-2 border border-white/20 text-gray-200 hover:bg-white/5 font-medium px-6 py-3 rounded-xl transition-colors focus-ring"
            >
              Explore Capabilities
            </button>
          </div>

          <div className="flex flex-wrap gap-6 mt-10 animate-fade-up" style={{ animationDelay: '0.45s' }}>
            {[
              { label: 'Contracts', desc: 'Analyzed' },
              { label: 'NDAs', desc: 'Reviewed' },
              { label: 'Filings', desc: 'Processed' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-gray-500">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span className="text-sm">
                  <span className="text-white font-semibold">10,000+</span>{' '}
                  <span className="text-gray-400">{item.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
