import React from 'react'
import {
  FileText, Search, AlertTriangle, FileStack, GitCompare, MessageSquareText,
  Shield, Scale, CalendarCheck, Brain, BookOpen, Puzzle,
} from 'lucide-react'

const capabilities = [
  {
    icon: FileText,
    title: 'Document Classification',
    description: 'Instantly classify contracts, NDAs, employment agreements, lease agreements, court filings, and policies.',
    colSpan: 'md:col-span-2',
    rowSpan: '',
  },
  {
    icon: Search,
    title: 'Information Extraction',
    description: 'Extract parties, dates, payment terms, governing law, obligations, and confidentiality clauses with precision.',
    colSpan: '',
    rowSpan: '',
  },
  {
    icon: AlertTriangle,
    title: 'Risk Analysis',
    description: 'Detect missing clauses, unusual obligations, high-risk terms, compliance issues, and ambiguous language.',
    colSpan: '',
    rowSpan: 'md:row-span-2',
  },
  {
    icon: BookOpen,
    title: 'Summarization',
    description: 'Generate executive summaries, clause-by-clause breakdowns, key deadlines, and important obligations.',
    colSpan: 'md:col-span-2',
    rowSpan: '',
  },
  {
    icon: GitCompare,
    title: 'Version Comparison',
    description: 'Compare two versions of a contract. Highlight additions, deletions, and deviations from standard templates.',
    colSpan: '',
    rowSpan: '',
  },
  {
    icon: MessageSquareText,
    title: 'Question Answering',
    description: 'Ask questions like "When does the agreement expire?" or "Which clauses mention arbitration?" with cited answers.',
    colSpan: 'md:col-span-2',
    rowSpan: '',
  },
  {
    icon: Brain,
    title: 'Clause Extraction',
    description: 'Identify and extract specific legal clauses with confidence scoring and source citation.',
    colSpan: '',
    rowSpan: '',
  },
  {
    icon: Scale,
    title: 'Compliance Checks',
    description: 'Cross-reference terms against regulatory requirements and industry standards for compliance gaps.',
    colSpan: '',
    rowSpan: '',
  },
  {
    icon: Puzzle,
    title: 'Explainable AI',
    description: 'Every insight includes confidence scores and direct citations to source text for full transparency.',
    colSpan: '',
    rowSpan: '',
  },
]

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="tag tag-blue mb-4">Capabilities</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4 text-balance">
            What our legal agent can do
          </h2>
          <p className="text-[var(--secondary)] text-base md:text-lg leading-relaxed">
            From classification to question answering — a complete toolkit for legal document intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className={`bento-card p-6 md:p-7 ${cap.colSpan || ''} ${cap.rowSpan || ''}`}
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center mb-4">
                <cap.icon className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">{cap.title}</h3>
              <p className="text-sm text-[var(--secondary)] leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
