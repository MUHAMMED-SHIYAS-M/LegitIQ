import React from 'react'
import { Upload, Scan, Layout, Search, BarChart3, FileOutput } from 'lucide-react'

const steps = [
  { icon: Upload, title: 'Upload', description: 'Upload PDF, DOCX, or scanned contract documents.' },
  { icon: Scan, title: 'Extract', description: 'Text is extracted using OCR if needed, preserving structure.' },
  { icon: Layout, title: 'Split', description: 'Document is split into logical sections and clauses.' },
  { icon: Search, title: 'Identify', description: 'Legal clauses are identified and classified by type.' },
  { icon: BarChart3, title: 'Analyze', description: 'Risks, obligations, and compliance are scored and flagged.' },
  { icon: FileOutput, title: 'Generate', description: 'Summary, insights, and answers are produced with citations.' },
]

export default function Workflow() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="tag tag-blue mb-4">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 text-balance">
            From upload to insight in minutes
          </h2>
          <p className="text-[var(--secondary)] text-base md:text-lg leading-relaxed">
            A streamlined workflow designed for legal professionals who value accuracy and speed.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-5">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="bento-card p-5 text-center h-full">
                <div className="relative inline-flex mb-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center mx-auto">
                    <step.icon className="w-5 h-5 text-[var(--accent)]" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--accent)] text-white text-[10px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1.5">{step.title}</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[var(--border)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
