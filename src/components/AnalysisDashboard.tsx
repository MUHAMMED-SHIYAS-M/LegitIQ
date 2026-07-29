import React, { useState } from 'react'
import { Scale, ArrowLeft, Download, FileText, AlertTriangle, CheckSquare, MessageSquare, Loader2, Zap } from 'lucide-react'
import type { FullAnalysis } from '../types/analysis'
import { SummaryTab, RisksTab, ClausesTab, ComplianceTab } from './Tabs'
import ChatTab from './ChatTab'
import { generatePDFReport } from '../lib/reportGenerator'

interface Props {
  analysis: FullAnalysis
  apiKey: string | null
  isDemoMode: boolean
  onBack: () => void
}

const TABS = [
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'risks', label: 'Risk Detection', icon: AlertTriangle },
  { id: 'clauses', label: 'Clauses', icon: CheckSquare },
  { id: 'compliance', label: 'Compliance', icon: CheckSquare },
  { id: 'chat', label: 'Ask Questions', icon: MessageSquare },
]

const RISK_COLORS = {
  high: { text: 'text-red-600', bg: 'bg-red-500', badge: 'bg-red-100 text-red-700 border-red-200', ring: 'ring-red-200' },
  medium: { text: 'text-amber-600', bg: 'bg-amber-500', badge: 'bg-amber-100 text-amber-700 border-amber-200', ring: 'ring-amber-200' },
  low: { text: 'text-green-600', bg: 'bg-green-500', badge: 'bg-green-100 text-green-700 border-green-200', ring: 'ring-green-200' },
}

export default function AnalysisDashboard({ analysis, apiKey, isDemoMode, onBack }: Props) {
  const [activeTab, setActiveTab] = useState('summary')
  const [downloading, setDownloading] = useState(false)
  const rc = RISK_COLORS[analysis.riskLevel]
  const riskEmoji = analysis.riskLevel === 'high' ? '🔴' : analysis.riskLevel === 'medium' ? '🟡' : '🟢'

  const handleDownload = async () => {
    setDownloading(true)
    try { await generatePDFReport(analysis) }
    catch (e) { alert('Failed to generate PDF. Please try again.') }
    finally { setDownloading(false) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors shrink-0">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="w-px h-6 bg-gray-200" />
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shrink-0">
                <Scale className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-gray-900 text-sm hidden sm:block">LegitIQ</span>
              <span className="text-gray-300 hidden sm:block">|</span>
              <span className="text-sm text-gray-500 truncate max-w-[160px] sm:max-w-[300px]">{analysis.fileName}</span>
            </div>
            {isDemoMode && (
              <span className="hidden sm:flex items-center gap-1 text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
                <Zap className="w-3 h-3" /> DEMO
              </span>
            )}
            <div className="ml-auto">
              <button onClick={handleDownload} disabled={downloading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
                {downloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span className="hidden sm:inline">PDF Report</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6 items-start">

          {/* Sidebar */}
          <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0">
            {/* Risk Score Card */}
            <div className={`bg-white rounded-2xl border-2 p-5 ${rc.ring} ring-2`}>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Overall Risk Score</h3>
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20">
                  <svg className="w-20 h-20 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="26" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                    <circle cx="32" cy="32" r="26" fill="none"
                      stroke={analysis.riskLevel === 'high' ? '#ef4444' : analysis.riskLevel === 'medium' ? '#f59e0b' : '#10b981'}
                      strokeWidth="10"
                      strokeDasharray={`${(analysis.riskScore / 100) * 163.4} 163.4`}
                      strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-gray-800">{analysis.riskScore}</span>
                    <span className="text-[9px] text-gray-400">/100</span>
                  </div>
                </div>
                <div>
                  <p className="text-2xl">{riskEmoji}</p>
                  <p className={`text-lg font-bold capitalize mt-1 ${rc.text}`}>{analysis.riskLevel} Risk</p>
                  <p className="text-xs text-gray-400">{analysis.risks.length} risks found</p>
                </div>
              </div>
            </div>

            {/* Compliance Mini */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Compliance</h3>
              <div className="space-y-2">
                {analysis.compliance.map(item => (
                  <div key={item.key} className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">{item.name}</span>
                    <span className={`font-bold ${item.present ? 'text-green-600' : 'text-red-400'}`}>
                      {item.present ? '✔' : '✘'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Doc Info */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Document Info</h3>
              <div className="space-y-2.5 text-xs">
                {[
                  ['Type', analysis.documentType],
                  ['Date', analysis.summary.effectiveDate],
                  ['Law', analysis.summary.jurisdiction || '—'],
                  ['Words', analysis.wordCount.toLocaleString()],
                  ['Parties', analysis.summary.parties.length.toString()],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-gray-400">{k}</span>
                    <span className="font-semibold text-gray-700 text-right max-w-[130px] truncate">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Panel */}
          <main className="flex-1 min-w-0">
            {/* Mobile risk badge */}
            <div className="flex lg:hidden items-center gap-3 mb-4">
              <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${rc.badge}`}>
                {riskEmoji} {analysis.riskLevel.charAt(0).toUpperCase() + analysis.riskLevel.slice(1)} Risk — {analysis.riskScore}/100
              </span>
              <span className="text-xs text-gray-500">{analysis.documentType}</span>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              {/* Tab bar */}
              <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-thin">
                {TABS.map(tab => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                        isActive ? 'border-blue-500 text-blue-600 bg-blue-50/50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                      }`}>
                      <Icon className="w-3.5 h-3.5" />
                      {tab.label}
                      {tab.id === 'risks' && analysis.risks.filter(r => r.severity === 'high').length > 0 && (
                        <span className="w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                          {analysis.risks.filter(r => r.severity === 'high').length}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Tab content */}
              <div className="p-5 md:p-6">
                {activeTab === 'summary' && <SummaryTab analysis={analysis} />}
                {activeTab === 'risks' && <RisksTab analysis={analysis} />}
                {activeTab === 'clauses' && <ClausesTab analysis={analysis} />}
                {activeTab === 'compliance' && <ComplianceTab analysis={analysis} />}
                {activeTab === 'chat' && <ChatTab analysis={analysis} apiKey={apiKey} isDemoMode={isDemoMode} />}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
