import React, { useState } from 'react'
import { AlertTriangle, CheckCircle2, XCircle, ChevronDown, ChevronRight, Info } from 'lucide-react'
import type { FullAnalysis, LegalTerm } from '../types/analysis'

const RISK_COLORS = {
  high: { bg: 'bg-red-50', border: 'border-red-300', text: 'text-red-700', badge: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  medium: { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  low: { bg: 'bg-green-50', border: 'border-green-300', text: 'text-green-700', badge: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
}

const CLAUSE_LABELS: Record<string, string> = {
  'confidentiality': 'Confidentiality', 'payment': 'Payment', 'termination': 'Termination',
  'dispute-resolution': 'Dispute Resolution', 'governing-law': 'Governing Law',
  'warranty': 'Warranty', 'intellectual-property': 'Intellectual Property',
  'liability': 'Liability', 'indemnification': 'Indemnification',
  'data-privacy': 'Data Privacy', 'other': 'Other',
}

// ── Summary Tab ──────────────────────────────────────────────
export function SummaryTab({ analysis }: { analysis: FullAnalysis }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Document Type', value: analysis.documentType },
          { label: 'Effective Date', value: analysis.summary.effectiveDate },
          { label: 'Duration', value: analysis.summary.duration || 'Not specified' },
          { label: 'Jurisdiction', value: analysis.summary.jurisdiction || 'Not specified' },
          { label: 'Word Count', value: analysis.wordCount.toLocaleString() },
          { label: 'Parties', value: `${analysis.summary.parties.length} parties` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
            <p className="text-sm font-semibold text-gray-800">{value}</p>
          </div>
        ))}
      </div>
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
        <h4 className="text-sm font-bold text-blue-800 mb-2">📄 Purpose</h4>
        <p className="text-sm text-blue-700 leading-relaxed">{analysis.summary.purpose}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 p-5">
          <h4 className="text-sm font-bold text-gray-700 mb-3">👥 Parties Involved</h4>
          <ul className="space-y-2">
            {analysis.summary.parties.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-gray-200 p-5">
          <h4 className="text-sm font-bold text-gray-700 mb-3">✅ Key Responsibilities</h4>
          <ul className="space-y-2">
            {analysis.summary.responsibilities.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {analysis.recommendations.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <h4 className="text-sm font-bold text-amber-800 mb-3">💡 Recommendations</h4>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                <span className="font-bold shrink-0">{i + 1}.</span>{rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

// ── Risks Tab ────────────────────────────────────────────────
export function RisksTab({ analysis }: { analysis: FullAnalysis }) {
  const counts = { high: 0, medium: 0, low: 0 }
  analysis.risks.forEach(r => counts[r.severity]++)
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="grid grid-cols-3 gap-3">
        {(['high', 'medium', 'low'] as const).map(level => (
          <div key={level} className={`rounded-xl p-4 border ${RISK_COLORS[level].bg} ${RISK_COLORS[level].border}`}>
            <p className={`text-2xl font-bold ${RISK_COLORS[level].text}`}>{counts[level]}</p>
            <p className={`text-xs font-semibold uppercase mt-0.5 ${RISK_COLORS[level].text}`}>{level} risk</p>
          </div>
        ))}
      </div>
      {analysis.risks.map(risk => {
        const c = RISK_COLORS[risk.severity]
        return (
          <div key={risk.id} className={`rounded-xl border-l-4 border ${c.border} ${c.bg} p-5`}>
            <div className="flex items-start gap-3 mb-2">
              <AlertTriangle className={`w-4 h-4 mt-0.5 shrink-0 ${c.text}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-bold text-gray-800">{risk.title}</h4>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${c.badge}`}>{risk.severity}</span>
                  <span className="text-[10px] text-gray-500 font-medium">⚠ {risk.clauseReference}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{risk.description}</p>
                <div className="mt-3 bg-white/70 rounded-lg p-3 border border-white">
                  <p className="text-xs font-semibold text-gray-500 mb-1">💡 Recommendation</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{risk.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Clauses Tab ──────────────────────────────────────────────
export function ClausesTab({ analysis }: { analysis: FullAnalysis }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const [activeTerm, setActiveTerm] = useState<LegalTerm | null>(null)
  return (
    <div className="space-y-3 animate-fade-in">
      {activeTerm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setActiveTerm(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900">{activeTerm.term}</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3 leading-relaxed"><span className="font-semibold">Plain English: </span>{activeTerm.plainEnglish}</p>
            <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 rounded-lg p-3">{activeTerm.context}</p>
            <button onClick={() => setActiveTerm(null)} className="mt-4 w-full text-sm font-semibold text-blue-600 hover:text-blue-800">Close</button>
          </div>
        </div>
      )}
      {analysis.clauses.map((clause, i) => {
        const c = RISK_COLORS[clause.risk]
        const isOpen = expanded === i
        return (
          <div key={i} className="rounded-xl border border-gray-200 overflow-hidden">
            <button onClick={() => setExpanded(isOpen ? null : i)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-left">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full shrink-0 ${c.dot}`} />
                <span className="text-sm font-semibold text-gray-800">{clause.title}</span>
                <span className="text-xs text-gray-400">{CLAUSE_LABELS[clause.type] || clause.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${c.badge}`}>{clause.risk}</span>
                {isOpen ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
              </div>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 space-y-3 border-t border-gray-100">
                <div className="bg-gray-50 rounded-lg p-3 mt-3">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase mb-1">Source excerpt</p>
                  <p className="text-xs text-gray-600 italic leading-relaxed">"{clause.excerpt}"</p>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed"><span className="font-semibold">Summary: </span>{clause.summary}</p>
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs font-semibold text-blue-700 mb-1">🔍 What this means</p>
                  <p className="text-xs text-blue-600 leading-relaxed">{clause.explanation}</p>
                </div>
              </div>
            )}
          </div>
        )
      })}
      {analysis.legalTerms.length > 0 && (
        <div className="rounded-xl border border-gray-200 p-5 mt-4">
          <h4 className="text-sm font-bold text-gray-700 mb-3">📖 Legal Terms — click to explain</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.legalTerms.map(term => (
              <button key={term.term} onClick={() => setActiveTerm(term)}
                className="px-3 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                {term.term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Compliance Tab ───────────────────────────────────────────
export function ComplianceTab({ analysis }: { analysis: FullAnalysis }) {
  const present = analysis.compliance.filter(c => c.present).length
  const total = analysis.compliance.length
  const pct = Math.round((present / total) * 100)
  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 flex items-center gap-5">
        <div className="relative w-20 h-20 shrink-0">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#e5e7eb" strokeWidth="8" />
            <circle cx="32" cy="32" r="28" fill="none"
              stroke={pct >= 70 ? '#10b981' : pct >= 40 ? '#f59e0b' : '#ef4444'}
              strokeWidth="8"
              strokeDasharray={`${(pct / 100) * 175.9} 175.9`}
              strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-800">{pct}%</span>
        </div>
        <div>
          <h4 className="font-bold text-gray-800">{present}/{total} clauses present</h4>
          <p className="text-sm text-gray-500 mt-0.5">
            {pct >= 70 ? '✅ Good compliance coverage' : pct >= 40 ? '⚠ Partial compliance — review missing clauses' : '❌ Poor compliance — important clauses missing'}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {analysis.compliance.map(item => (
          <div key={item.key} className={`flex items-center gap-3 p-4 rounded-xl border ${item.present ? 'border-green-200 bg-green-50' : 'border-red-100 bg-red-50'}`}>
            {item.present
              ? <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
              : <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
            <div className="flex-1">
              <p className={`text-sm font-semibold ${item.present ? 'text-green-800' : 'text-red-700'}`}>{item.name}</p>
              <p className="text-[10px] text-gray-400 uppercase font-medium">{item.importance}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
