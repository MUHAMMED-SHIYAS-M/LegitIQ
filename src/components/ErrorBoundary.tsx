import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { error: Error | null; info: ErrorInfo | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, info: null }

  static getDerivedStateFromError(error: Error) { return { error, info: null } }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ info })
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0b1120] p-6">
          <div className="max-w-lg w-full bg-[#1a1f2e] rounded-2xl border border-[#2a2f3e] p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-red-400 text-sm font-semibold tracking-wide uppercase">Runtime Error</span>
            </div>
            <h1 className="text-white text-xl font-semibold mb-2">Something went wrong</h1>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              The application encountered an unexpected error. Please try refreshing the page.
            </p>
            <div className="bg-[#0f1322] rounded-lg p-4 mb-6 overflow-auto max-h-[200px]">
              <pre className="text-gray-300 text-xs font-mono leading-relaxed whitespace-pre-wrap">
                {this.state.error.message}
                {'\n\n'}
                {this.state.info?.componentStack ?? ''}
              </pre>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors focus-ring"
            >
              Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
