import React, { useState, useRef, useEffect } from 'react'
import { Send, MessageSquare, Bot, User, Loader2 } from 'lucide-react'
import type { ChatMessage, FullAnalysis } from '../types/analysis'
import { askQuestionWithGemini } from '../lib/legalAnalyzer'

interface Props {
  analysis: FullAnalysis
  apiKey: string | null
  isDemoMode: boolean
}

const DEMO_QA: Record<string, string> = {
  default: "Based on the document, I can see several important provisions. This document establishes clear obligations for both parties. For specific legal interpretation, please consult a qualified attorney.\n\n⚠ Note: This is document analysis, not legal advice.",
  terminate: "According to the termination clause in this agreement, either party may terminate with proper notice as specified in the contract. The document outlines specific conditions under which termination is permitted. Ref: [Termination Clause]",
  penalty: "The document contains liability and penalty provisions. Section 8 outlines the financial consequences for breach of contract. The liability is typically capped at a specified amount. Ref: [Liability Clause]",
  confidential: "The confidentiality obligations in this agreement require both parties to protect proprietary information. These obligations may survive the termination of the agreement. Ref: [Confidentiality Clause]",
}

function getDemoAnswer(question: string, analysis: FullAnalysis): string {
  const q = question.toLowerCase()
  const risk = analysis.risks[0]
  if (q.includes('terminat')) return DEMO_QA.terminate
  if (q.includes('penalt') || q.includes('fine') || q.includes('fee')) return DEMO_QA.penalty
  if (q.includes('confidential') || q.includes('secret') || q.includes('disclose')) return DEMO_QA.confidential
  if (q.includes('risk') || q.includes('danger')) {
    return `The main risk identified is: "${risk?.title}". ${risk?.description} Ref: [${risk?.clauseReference}]`
  }
  return `Based on the ${analysis.documentType}, the document covers ${analysis.summary.importantClauses.slice(0, 2).join(' and ')}. ${DEMO_QA.default}`
}

export default function ChatTab({ analysis, apiKey, isDemoMode }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: '0',
    role: 'assistant',
    content: `Hello! I've analyzed your **${analysis.documentType}**. Ask me anything about this document — parties, clauses, risks, deadlines, or specific terms.\n\n⚠ I provide document analysis, not legal advice.`,
    timestamp: new Date(),
  }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async () => {
    const q = input.trim()
    if (!q || loading) return
    setInput('')
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: q, timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    try {
      let answer = ''
      let references: string[] = []

      if (apiKey && !isDemoMode && analysis.rawText) {
        const result = await askQuestionWithGemini(q, analysis.rawText, apiKey)
        answer = result.answer
        references = result.references
      } else {
        await new Promise(r => setTimeout(r, 800))
        answer = getDemoAnswer(q, analysis)
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: answer,
        timestamp: new Date(),
        references,
      }])
    } catch {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '❌ Failed to get answer. Please check your API key and try again.',
        timestamp: new Date(),
      }])
    } finally {
      setLoading(false)
    }
  }

  const suggestions = ['Can the company terminate this contract?', 'What are the payment terms?', 'What is the notice period?', 'Are there any penalty clauses?']

  return (
    <div className="flex flex-col h-[520px] animate-fade-in">
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-thin">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-blue-100' : 'bg-gray-100'}`}>
              {msg.role === 'assistant' ? <Bot className="w-4 h-4 text-blue-600" /> : <User className="w-4 h-4 text-gray-600" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
              msg.role === 'assistant' ? 'bg-gray-50 border border-gray-200 text-gray-700' : 'bg-blue-600 text-white'
            }`}>
              {msg.content}
              {msg.references && msg.references.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {msg.references.map((ref, i) => (
                    <span key={i} className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">📎 {ref}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-blue-600" />
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3">
              <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="py-3 flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button key={s} onClick={() => { setInput(s) }}
              className="text-xs px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="pt-3 border-t border-gray-100">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder="Ask about this document..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={send} disabled={!input.trim() || loading}
            className="w-10 h-10 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-colors shrink-0">
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-1.5 text-center">Analysis only — not legal advice. Consult a qualified attorney.</p>
      </div>
    </div>
  )
}
