import React from 'react'
import {
  ScanLine, Scale, AlertTriangle, FileStack, CalendarCheck,
  BrainCircuit, Search, GitCompare, MessageSquareText, ScrollText,
  BadgeCheck, Eye,
} from 'lucide-react'

const features = [
  { icon: ScanLine, title: 'Clause Extraction', desc: 'Automatically identifies and extracts legal clauses with citations to the source paragraph.' },
  { icon: AlertTriangle, title: 'Risk Scoring', desc: 'Each clause and obligation is scored for risk level — low, medium, or high — with explanation.' },
  { icon: Scale, title: 'Compliance Checks', desc: 'Cross-references terms against regulatory standards and flags potential compliance gaps.' },
  { icon: FileStack, title: 'Contract Summarization', desc: 'Generates executive summaries and clause-by-clause breakdowns in plain language.' },
  { icon: CalendarCheck, title: 'Deadline Reminders', desc: 'Identifies effective dates, renewal windows, notice periods, and expiry dates automatically.' },
  { icon: BrainCircuit, title: 'Named Entity Recognition', desc: 'Extracts parties, jurisdictions, dollar amounts, and dates with high precision.' },
  { icon: Search, title: 'Semantic Search', desc: 'Search across documents by meaning — find clauses about "termination" or "indemnification" instantly.' },
  { icon: GitCompare, title: 'Version Comparison', desc: 'Side-by-side diff of contract versions showing additions, deletions, and modifications.' },
  { icon: MessageSquareText, title: 'Question Answering', desc: 'Ask natural language questions about the document and get answers with source citations.' },
  { icon: ScrollText, title: 'Citation to Source', desc: 'Every insight links back to the exact paragraph, clause, and line in the original document.' },
  { icon: BadgeCheck, title: 'Explainable AI', desc: 'Confidence scores and reasoning are shown for every analysis. No black box.' },
  { icon: Eye, title: 'Confidence Scores', desc: 'Each extraction includes a confidence score so you know when to double-check.' },
]

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="tag tag-blue mb-4">Features</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 text-balance">
            Everything you need for document intelligence
          </h2>
          <p className="text-[var(--secondary)] text-base md:text-lg leading-relaxed">
            Purpose-built for legal teams who need speed, accuracy, and full transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((f) => (
            <div key={f.title} className="bento-card p-5 md:p-6">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent-soft)] flex items-center justify-center mb-3">
                <f.icon className="w-4.5 h-4.5 text-[var(--accent)]" />
              </div>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-1.5">{f.title}</h3>
              <p className="text-sm text-[var(--secondary)] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
