export type RiskLevel = 'high' | 'medium' | 'low'

export type ClauseType =
  | 'confidentiality'
  | 'payment'
  | 'termination'
  | 'dispute-resolution'
  | 'governing-law'
  | 'warranty'
  | 'intellectual-property'
  | 'liability'
  | 'indemnification'
  | 'data-privacy'
  | 'other'

export interface AnalysisSummary {
  purpose: string
  parties: string[]
  effectiveDate: string
  importantClauses: string[]
  responsibilities: string[]
  documentType: string
  jurisdiction?: string
  duration?: string
}

export interface Risk {
  id: string
  severity: RiskLevel
  clauseReference: string
  title: string
  description: string
  recommendation: string
}

export interface LegalClause {
  type: ClauseType
  title: string
  excerpt: string
  summary: string
  risk: RiskLevel
  explanation: string
}

export interface LegalTerm {
  term: string
  plainEnglish: string
  context: string
}

export interface ComplianceItem {
  name: string
  key: string
  present: boolean
  importance: 'required' | 'recommended'
}

export interface FullAnalysis {
  fileName: string
  fileSize: number
  documentType: string
  wordCount: number
  summary: AnalysisSummary
  risks: Risk[]
  clauses: LegalClause[]
  legalTerms: LegalTerm[]
  compliance: ComplianceItem[]
  riskScore: number
  riskLevel: RiskLevel
  recommendations: string[]
  analysisDate: string
  rawText: string
}

export interface AgentStep {
  id: string
  title: string
  detail: string
  status: 'pending' | 'running' | 'done' | 'error'
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  loading?: boolean
  references?: string[]
}
