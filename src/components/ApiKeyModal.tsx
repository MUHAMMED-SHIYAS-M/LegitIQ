import React, { useState } from 'react'
import { Key, X, Eye, EyeOff, ExternalLink, Zap } from 'lucide-react'

interface Props {
  onSave: (key: string) => void
  onDemoMode: () => void
  onClose: () => void
}

export default function ApiKeyModal({ onSave, onDemoMode, onClose }: Props) {
  const [key, setKey] = useState(import.meta.env.VITE_GROQ_API_KEY ?? '')
  const [show, setShow] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <Key className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">AI Analysis Setup</h3>
            <p className="text-xs text-gray-500">Choose real AI or demo mode</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
            Groq API Key <span className="text-gray-400 font-normal">(for real AI analysis)</span>
            </label>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                value={key}
                onChange={e => setKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-1.5 text-xs text-blue-600 hover:underline">
              <ExternalLink className="w-3 h-3" /> Get a free API key from Groq Console
            </a>
          </div>

          <button
            onClick={() => key.trim() && onSave(key.trim())}
            disabled={!key.trim()}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Analyze with Real AI
          </button>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">or</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <button
            onClick={onDemoMode}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 text-gray-600 hover:text-blue-700 font-semibold py-3 rounded-xl transition-all"
          >
            <Zap className="w-4 h-4" />
            Try Demo Mode (no key needed)
          </button>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">
          Your API key is stored only in your browser session and never sent to our servers.
        </p>
      </div>
    </div>
  )
}
