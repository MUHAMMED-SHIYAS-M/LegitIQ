import Groq from 'groq-sdk'
import type { FullAnalysis, ComplianceItem } from '../types/analysis'

const MODEL = 'llama-3.3-70b-versatile'

const SYSTEM_PROMPT = (text: string) => `
You are an expert legal document analysis AI. Analyze the following legal document text and return ONLY a valid JSON object (no markdown, no explanation, just JSON).

LEGAL DOCUMENT TEXT:
"""
${text.substring(0, 12000)}
"""

Return this exact JSON structure:
{
  "documentType": "string (e.g. Employment Agreement, NDA, Service Contract, Rental Agreement, Partnership Agreement)",
  "summary": {
    "purpose": "string - one paragraph explaining the purpose",
    "parties": ["string", "string"],
    "effectiveDate": "string",
    "importantClauses": ["string", "string", "string"],
    "responsibilities": ["string", "string", "string"],
    "jurisdiction": "string",
    "duration": "string"
  },
  "risks": [
    {
      "id": "r1",
      "severity": "high|medium|low",
      "clauseReference": "Clause X or Section Y",
      "title": "string",
      "description": "string",
      "recommendation": "string"
    }
  ],
  "clauses": [
    {
      "type": "confidentiality|payment|termination|dispute-resolution|governing-law|warranty|intellectual-property|liability|indemnification|data-privacy|other",
      "title": "string",
      "excerpt": "short quote from document",
      "summary": "plain English summary",
      "risk": "high|medium|low",
      "explanation": "detailed explanation of what this means"
    }
  ],
  "legalTerms": [
    {
      "term": "string",
      "plainEnglish": "simple explanation",
      "context": "why it matters in this document"
    }
  ],
  "compliance": {
    "confidentiality": true,
    "termination": true,
    "dataPrivacy": false,
    "arbitration": false,
    "payment": true,
    "warranty": false,
    "governingLaw": true,
    "liabilityLimitation": false
  },
  "riskScore": 65,
  "riskLevel": "medium",
  "recommendations": ["string", "string", "string"]
}

Rules:
- Provide at least 3 risks if they exist, otherwise list actual risks found
- Extract all major clause types present in the document
- List 5-8 important legal terms with plain English explanations
- riskScore is 0-100 (higher = more risky)
- riskLevel: 0-40 = low, 41-70 = medium, 71-100 = high
- Be accurate and specific to the actual document content
`

/** Retry up to maxAttempts times on rate-limit errors */
async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastErr: unknown
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (err: any) {
      lastErr = err
      const is429 =
        err?.status === 429 ||
        err?.message?.includes('429') ||
        err?.message?.includes('rate_limit') ||
        err?.message?.includes('Rate limit')
      if (!is429 || attempt === maxAttempts) throw err
      const delay = Math.pow(2, attempt) * 1000 + Math.random() * 1000
      console.warn(`Rate limit hit, retrying in ${Math.round(delay / 1000)}s… (attempt ${attempt}/${maxAttempts})`)
      await new Promise(r => setTimeout(r, delay))
    }
  }
  throw lastErr
}

export async function analyzeWithGemini(
  text: string,
  apiKey: string,
  fileName: string,
  fileSize: number,
  wordCount: number
): Promise<FullAnalysis> {
  const groq = new Groq({ apiKey, dangerouslyAllowBrowser: true })

  const response = await withRetry(() =>
    groq.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: SYSTEM_PROMPT(text) }],
      temperature: 0.1,
      max_tokens: 4096,
    })
  )

  const raw = response.choices[0]?.message?.content ?? ''

  // Strip markdown code fences if present
  const jsonStr = raw.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
  const parsed = JSON.parse(jsonStr)

  const complianceItems: ComplianceItem[] = [
    { key: 'confidentiality', name: 'Confidentiality', present: parsed.compliance?.confidentiality ?? false, importance: 'required' },
    { key: 'termination', name: 'Termination', present: parsed.compliance?.termination ?? false, importance: 'required' },
    { key: 'dataPrivacy', name: 'Data Privacy', present: parsed.compliance?.dataPrivacy ?? false, importance: 'required' },
    { key: 'arbitration', name: 'Arbitration / Dispute Resolution', present: parsed.compliance?.arbitration ?? false, importance: 'recommended' },
    { key: 'payment', name: 'Payment Terms', present: parsed.compliance?.payment ?? false, importance: 'recommended' },
    { key: 'warranty', name: 'Warranty', present: parsed.compliance?.warranty ?? false, importance: 'recommended' },
    { key: 'governingLaw', name: 'Governing Law', present: parsed.compliance?.governingLaw ?? false, importance: 'required' },
    { key: 'liabilityLimitation', name: 'Liability Limitation', present: parsed.compliance?.liabilityLimitation ?? false, importance: 'recommended' },
  ]

  return {
    fileName,
    fileSize,
    documentType: parsed.documentType || 'Legal Document',
    wordCount,
    summary: parsed.summary,
    risks: (parsed.risks || []).map((r: any, i: number) => ({ ...r, id: r.id || `r${i}` })),
    clauses: parsed.clauses || [],
    legalTerms: parsed.legalTerms || [],
    compliance: complianceItems,
    riskScore: parsed.riskScore ?? 50,
    riskLevel: parsed.riskLevel ?? 'medium',
    recommendations: parsed.recommendations || [],
    analysisDate: new Date().toISOString(),
    rawText: text,
  }
}

export async function askQuestionWithGemini(
  question: string,
  documentText: string,
  apiKey: string
): Promise<{ answer: string; references: string[] }> {
  const groq = new Groq({ apiKey, dangerouslyAllowBrowser: true })

  const prompt = `
You are a legal document assistant. A user has uploaded a legal document and is asking a question about it.

DOCUMENT TEXT:
"""
${documentText.substring(0, 10000)}
"""

USER QUESTION: ${question}

Answer the question in plain, clear English. Reference specific clauses or sections when relevant.
Start with a direct answer, then provide context. If the information is not in the document, say so clearly.
Format references as "Ref: [clause or section name]".
Note: This is document analysis, not legal advice.
`

  const response = await withRetry(() =>
    groq.chat.completions.create({
      model: MODEL,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
      max_tokens: 1024,
    })
  )

  const answer = response.choices[0]?.message?.content ?? 'Unable to answer.'
  const references = Array.from(answer.matchAll(/Ref:\s*\[([^\]]+)\]/g)).map((m: any) => m[1])

  return { answer, references }
}
