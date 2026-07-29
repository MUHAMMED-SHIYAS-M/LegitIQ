import React, { useState, useRef, useCallback } from 'react'
import { Upload, FileText, X, File as FileIcon, ArrowRight, Shield, Zap } from 'lucide-react'
import type { FullAnalysis, AgentStep } from '../types/analysis'
import { extractTextFromFile } from '../lib/extractText'
import { analyzeWithGemini } from '../lib/legalAnalyzer'
import { getMockAnalysis } from '../lib/mockData'
import AgentThinking from './AgentThinking'
import ApiKeyModal from './ApiKeyModal'

interface Props {
  onAnalysisComplete: (analysis: FullAnalysis, apiKey: string | null, isDemoMode: boolean) => void
}

const INITIAL_STEPS: AgentStep[] = [
  { id: 's1', title: 'Extracting text from document', detail: 'Reading and parsing file content...', status: 'pending' },
  { id: 's2', title: 'Identifying document type', detail: 'Classifying the legal document category...', status: 'pending' },
  { id: 's3', title: 'Analyzing parties and key terms', detail: 'Extracting parties, dates, and obligations...', status: 'pending' },
  { id: 's4', title: 'Detecting risks and red flags', detail: 'Scanning for unfair terms and one-sided clauses...', status: 'pending' },
  { id: 's5', title: 'Extracting legal clauses', detail: 'Identifying confidentiality, payment, termination...', status: 'pending' },
  { id: 's6', title: 'Running compliance check', detail: 'Verifying presence of required standard clauses...', status: 'pending' },
  { id: 's7', title: 'Calculating risk score', detail: 'Scoring overall document risk 0-100...', status: 'pending' },
  { id: 's8', title: 'Generating insights', detail: 'Preparing plain-language summaries and recommendations...', status: 'pending' },
]

function updateStep(steps: AgentStep[], id: string, status: AgentStep['status']): AgentStep[] {
  return steps.map(s => s.id === id ? { ...s, status } : s)
}

export default function Demo({ onAnalysisComplete }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [steps, setSteps] = useState<AgentStep[]>(INITIAL_STEPS)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((f: File) => {
    const allowed = /\.(pdf|docx|doc|txt)$/i
    if (!allowed.test(f.name)) { setError('Please upload a PDF, DOCX, or TXT file.'); return }
    if (f.size > 50 * 1024 * 1024) { setError('File too large. Maximum 50MB.'); return }
    setError(null)
    setFile(f)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [handleFile])

  const runAnalysis = async (apiKey: string | null, demoMode: boolean) => {
    if (!file) return
    setShowModal(false)
    setAnalyzing(true)
    const fresh = INITIAL_STEPS.map(s => ({ ...s, status: 'pending' as const }))
    setSteps(fresh)

    const delay = (ms: number) => new Promise(r => setTimeout(r, ms))

    try {
      if (demoMode) {
        // Demo: simulate each step
        for (let i = 0; i < INITIAL_STEPS.length; i++) {
          setSteps(prev => updateStep(prev, INITIAL_STEPS[i].id, 'running'))
          await delay(400 + Math.random() * 300)
          setSteps(prev => updateStep(prev, INITIAL_STEPS[i].id, 'done'))
        }
        const result = getMockAnalysis(file.name, file.size)
        onAnalysisComplete(result, null, true)
      } else {
        // Real AI analysis
        setSteps(prev => updateStep(prev, 's1', 'running'))
        const { text, wordCount } = await extractTextFromFile(file)
        setSteps(prev => { let s = updateStep(prev, 's1', 'done'); return updateStep(s, 's2', 'running') })
        await delay(200)
        setSteps(prev => { let s = updateStep(prev, 's2', 'done'); return updateStep(s, 's3', 'running') })

        const result = await analyzeWithGemini(text, apiKey!, file.name, file.size, wordCount)

        // Animate remaining steps quickly
        for (const id of ['s3', 's4', 's5', 's6', 's7', 's8']) {
          setSteps(prev => updateStep(prev, id, 'done'))
          await delay(120)
        }
        onAnalysisComplete(result, apiKey, false)
      }
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Try demo mode instead.')
      setAnalyzing(false)
      setSteps(INITIAL_STEPS)
    }
  }

  const handleStart = () => {
    if (!file) return
    setShowModal(true)
  }

  const formatSize = (b: number) => b < 1024 * 1024 ? (b / 1024).toFixed(0) + ' KB' : (b / (1024 * 1024)).toFixed(1) + ' MB'

  if (analyzing) return <AgentThinking steps={steps} fileName={file?.name || ''} />

  return (
    <section id="demo" className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="tag tag-blue mb-4">Interactive Demo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">Upload Your Legal Document</h2>
          <p className="text-[var(--secondary)] text-base md:text-lg max-w-xl mx-auto">
            Get instant AI analysis: risks, clause extraction, compliance check, risk score, and plain-English explanations.
          </p>
          <p className="text-xs text-[var(--muted)] mt-2 flex items-center justify-center gap-1">
            <Shield className="w-3 h-3" /> Document analysis only — not legal advice. Consult a qualified attorney for legal decisions.
          </p>
        </div>

        {/* Upload Zone */}
        <div
          onDrop={handleDrop}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => !file && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
            dragOver ? 'border-blue-500 bg-blue-50' : file ? 'border-green-400 bg-green-50 cursor-default' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/30'
          }`}
        >
          {file ? (
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center">
                <FileIcon className="w-7 h-7 text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">{file.name}</p>
                <p className="text-sm text-gray-500 mt-0.5">{formatSize(file.size)}</p>
              </div>
              <button onClick={e => { e.stopPropagation(); setFile(null) }}
                className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 mt-1">
                <X className="w-3.5 h-3.5" /> Remove file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${dragOver ? 'bg-blue-200' : 'bg-gray-100'}`}>
                <Upload className={`w-7 h-7 ${dragOver ? 'text-blue-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <p className="font-semibold text-gray-700">{dragOver ? 'Drop your document here' : 'Drag & drop your legal document'}</p>
                <p className="text-sm text-gray-400 mt-1">or click to browse</p>
              </div>
              <div className="flex items-center gap-2 mt-2">
                {['PDF', 'DOCX', 'TXT'].map(fmt => (
                  <span key={fmt} className="text-xs px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-gray-500 font-medium">{fmt}</span>
                ))}
              </div>
            </div>
          )}
          <input ref={fileInputRef} type="file" accept=".pdf,.docx,.doc,.txt" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }} />
        </div>

        {error && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 text-center">{error}</div>
        )}

        {/* Sample doc types */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <span className="text-xs text-gray-400 mr-1 self-center">Supports:</span>
          {['Employment Agreement', 'Rental Agreement', 'NDA', 'Service Contract', 'Partnership Agreement'].map(t => (
            <span key={t} className="flex items-center gap-1 text-xs px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full">
              <FileText className="w-3 h-3" /> {t}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={handleStart} disabled={!file}
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/20">
            <Upload className="w-4 h-4" /> Analyze Document <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => { if (!file) { setFile(new File(['demo'], 'service_contract.pdf', { type: 'application/pdf' })); setTimeout(() => runAnalysis(null, true), 50) } else runAnalysis(null, true) }}
            className="inline-flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 hover:border-blue-400 text-gray-600 hover:text-blue-600 font-semibold px-8 py-3.5 rounded-xl transition-all">
            <Zap className="w-4 h-4" /> Try with Demo Document
          </button>
        </div>

        {showModal && (
          <ApiKeyModal
            onSave={key => runAnalysis(key, false)}
            onDemoMode={() => runAnalysis(null, true)}
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    </section>
  )
}
