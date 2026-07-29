import React from 'react'
import { CheckCircle2, Circle, Loader2, AlertCircle } from 'lucide-react'
import type { AgentStep } from '../types/analysis'

interface Props {
  steps: AgentStep[]
  fileName: string
}

export default function AgentThinking({ steps, fileName }: Props) {
  const done = steps.filter(s => s.status === 'done').length
  const total = steps.length
  const pct = Math.round((done / total) * 100)

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-600/30">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Analyzing Document</h2>
          <p className="text-gray-500 text-sm truncate max-w-xs mx-auto">{fileName}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`flex items-start gap-3 p-4 rounded-xl border transition-all duration-300 ${
                step.status === 'running'
                  ? 'border-blue-200 bg-blue-50 shadow-sm'
                  : step.status === 'done'
                  ? 'border-green-100 bg-green-50/50'
                  : step.status === 'error'
                  ? 'border-red-100 bg-red-50/50'
                  : 'border-gray-100 bg-gray-50/50 opacity-50'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {step.status === 'done' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                {step.status === 'running' && <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />}
                {step.status === 'error' && <AlertCircle className="w-5 h-5 text-red-500" />}
                {step.status === 'pending' && <Circle className="w-5 h-5 text-gray-300" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold ${
                  step.status === 'running' ? 'text-blue-700'
                  : step.status === 'done' ? 'text-green-700'
                  : step.status === 'error' ? 'text-red-700'
                  : 'text-gray-400'
                }`}>{step.title}</p>
                {step.status !== 'pending' && (
                  <p className="text-xs text-gray-500 mt-0.5">{step.detail}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
