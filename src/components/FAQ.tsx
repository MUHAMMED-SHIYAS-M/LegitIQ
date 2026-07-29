import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What document formats are supported?',
    a: 'We support PDF, DOCX, DOC, and scanned images (PNG, JPG, TIFF) with built-in OCR. Documents up to 100MB are processed within seconds.'
  },
  {
    q: 'How accurate is the analysis?',
    a: 'Our models achieve 94%+ accuracy on standard contract clauses. Every extraction includes a confidence score so you always know when to verify.'
  },
  {
    q: 'Is my document data secure?',
    a: 'Yes. All documents are encrypted in transit (TLS 1.3) and at rest (AES-256). Documents are automatically deleted 30 days after processing. SOC 2 Type II certification pending.'
  },
  {
    q: 'Can I compare two versions of a contract?',
    a: 'Absolutely. Upload two versions and our system highlights every addition, deletion, and modification side-by-side, with deviation detection from standard templates.'
  },
  {
    q: 'Does it work with non-English documents?',
    a: 'Currently optimized for English-language legal documents. Support for French, German, and Spanish is in beta.'
  },
  {
    q: 'What legal jurisdictions are supported?',
    a: 'Our system is trained on US federal and state law (all 50 states). UK, EU, and Canadian law support is in active development.'
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="tag tag-blue mb-4">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 text-balance">
            Common questions
          </h2>
          <p className="text-[var(--secondary)] text-base md:text-lg leading-relaxed max-w-lg mx-auto">
            Everything you need to know about the Legal Document Analysis Agent.
          </p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="bento-card overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left hover:bg-[var(--card-hover)] transition-colors focus-ring"
              >
                <span className="text-sm md:text-base font-medium text-[var(--foreground)] pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--muted)] shrink-0 transition-transform duration-200 ${
                    openIdx === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIdx === i && (
                <div className="px-4 md:px-5 pb-4 md:pb-5 animate-fade-in">
                  <p className="text-sm text-[var(--secondary)] leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
