import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Capabilities from './components/Capabilities'
import Workflow from './components/Workflow'
import Demo from './components/Demo'
import Features from './components/Features'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import AnalysisDashboard from './components/AnalysisDashboard'
import type { FullAnalysis } from './types/analysis'

export default function App() {
  const [analysis, setAnalysis] = useState<FullAnalysis | null>(null)
  const [apiKey, setApiKey] = useState<string | null>(null)
  const [isDemoMode, setIsDemoMode] = useState(false)

  const handleAnalysisComplete = (result: FullAnalysis, key: string | null, demo: boolean) => {
    setAnalysis(result)
    setApiKey(key)
    setIsDemoMode(demo)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (analysis) {
    return (
      <AnalysisDashboard
        analysis={analysis}
        apiKey={apiKey}
        isDemoMode={isDemoMode}
        onBack={() => setAnalysis(null)}
      />
    )
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Workflow />
        <Demo onAnalysisComplete={handleAnalysisComplete} />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
