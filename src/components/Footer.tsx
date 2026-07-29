import React from 'react'
import { Scale } from 'lucide-react'

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0b1120] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="sm:col-span-2 lg:col-span-2">
            <button onClick={() => scrollTo('hero')} className="flex items-center gap-2.5 mb-3 focus-ring rounded-lg">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Scale className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-semibold text-base tracking-tight">LegitIQ</span>
            </button>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              AI-powered legal document analysis that reduces review time by 80% while improving consistency and accuracy. Built for legal professionals.
            </p>
          </div>
          <div>
            <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Product</h4>
            <div className="space-y-2">
              {['Capabilities', 'How It Works', 'Demo', 'FAQ'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase().replace(/\s+/g, '-'))}
                  className="block text-sm text-gray-500 hover:text-gray-300 transition-colors focus-ring rounded"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Legal</h4>
            <div className="space-y-2">
              {['Privacy Policy', 'Terms of Service', 'Security', 'Compliance'].map((item) => (
                <span key={item} className="block text-sm text-gray-500 hover:text-gray-300 transition-colors cursor-default">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} LegitIQ. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built for legal professionals who value precision.
          </p>
        </div>
      </div>
    </footer>
  )
}
