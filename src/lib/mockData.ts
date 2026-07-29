import type { FullAnalysis, ComplianceItem, Risk, LegalClause, LegalTerm } from '../types/analysis'

// Rich mock data for demo mode (no API key needed)
const MOCK_EMPLOYMENT: FullAnalysis = {
  fileName: 'employment_agreement.pdf',
  fileSize: 245000,
  documentType: 'Employment Agreement',
  wordCount: 3420,
  summary: {
    purpose: 'This Employment Agreement establishes the terms and conditions of employment between Apex Technologies Inc. and the employee, covering compensation, duties, confidentiality obligations, and termination provisions.',
    parties: ['Apex Technologies Inc. (Employer)', 'Employee (as named on signature page)'],
    effectiveDate: '1 April 2026',
    importantClauses: ['Non-compete for 12 months post-employment', 'IP assignment covers all inventions', '60-day notice required from employee', 'At-will employment with asymmetric notice'],
    responsibilities: ['Devote full business time to employer', 'Assign all IP created during employment', 'Maintain confidentiality indefinitely', 'Return all company property upon termination'],
    jurisdiction: 'California, USA',
    duration: 'At-will (indefinite)',
  },
  risks: [
    { id: 'r1', severity: 'high', clauseReference: 'Section 9', title: 'Non-compete likely unenforceable', description: 'A 12-month non-compete covering "any AI-related business" is likely void under California Business & Professions Code §16600.', recommendation: 'Seek legal counsel. This clause may not hold up in CA courts and could cause enforcement disputes.' },
    { id: 'r2', severity: 'high', clauseReference: 'Section 8', title: 'Overly broad IP assignment', description: 'All inventions "whether or not related to duties" are assigned, including personal projects on personal time.', recommendation: 'Negotiate to add carve-outs for personal projects developed on personal time with personal equipment.' },
    { id: 'r3', severity: 'medium', clauseReference: 'Section 3 & 5', title: 'Asymmetric termination notice', description: 'Employee must give 60 days notice but employer can terminate immediately. This is a one-sided obligation.', recommendation: 'Request mutual notice obligations or compensation for waived notice periods.' },
    { id: 'r4', severity: 'medium', clauseReference: 'Section 7', title: 'Indefinite confidentiality obligation', description: 'Confidentiality survives termination indefinitely with no exceptions for compelled disclosure.', recommendation: 'Add a standard carve-out for legally compelled disclosure (court orders, regulatory requirements).' },
  ],
  clauses: [
    { type: 'intellectual-property', title: 'IP Assignment', excerpt: 'Employee assigns all inventions conceived during employment to Employer', summary: 'Broad IP assignment covering all inventions, including personal projects.', risk: 'high', explanation: 'This clause means any invention you create while employed—even at home on personal time—belongs to the company. This is unusually broad and may violate California Labor Code §2870.' },
    { type: 'confidentiality', title: 'Confidentiality', excerpt: 'Employee shall hold in confidence all proprietary information indefinitely', summary: 'Indefinite confidentiality with no exception for compelled disclosure.', risk: 'medium', explanation: 'You cannot share any company information forever, even after leaving. There is no exception for when a court or regulator orders you to disclose it, which could put you in an impossible position.' },
    { type: 'termination', title: 'Termination & Notice', excerpt: 'Employment is at-will. Employee must provide 60 days written notice.', summary: 'At-will employment with one-sided 60-day notice requirement.', risk: 'medium', explanation: 'The employer can fire you instantly, but you must give 60 days notice to quit. This imbalance is common but worth negotiating.' },
    { type: 'other', title: 'Non-Compete', excerpt: 'Employee shall not engage in any AI-related business for 12 months post-termination', summary: '12-month non-compete, likely unenforceable in California.', risk: 'high', explanation: 'California generally prohibits non-compete agreements. While the clause exists in this contract, it is likely unenforceable—but you should confirm with a lawyer before acting on this.' },
  ],
  legalTerms: [
    { term: 'Indemnification', plainEnglish: 'If you cause a loss to the company, you agree to pay them back for it.', context: 'Appears in Section 10 — you are responsible for losses caused by your own negligence.' },
    { term: 'At-will employment', plainEnglish: 'Either party can end the job at any time, for any reason or no reason.', context: 'Means the company can let you go without cause, and you can quit freely (subject to notice requirements).' },
    { term: 'Intellectual Property', plainEnglish: 'Creations of the mind—inventions, designs, code, writing—that have legal ownership rights.', context: 'Section 8 assigns all IP you create to the employer, which is very broad.' },
    { term: 'Non-compete clause', plainEnglish: 'A promise not to work for competitors or start a competing business for a set time.', context: 'Section 9 restricts you for 12 months after leaving, but may not be enforceable in California.' },
    { term: 'Proprietary information', plainEnglish: 'Secret business information—trade secrets, customer lists, financial data—that belongs to the company.', context: 'You must keep this confidential forever under Section 7.' },
    { term: 'Governing Law', plainEnglish: 'Which state\'s laws will be used to interpret and enforce this contract.', context: 'This agreement is governed by California law, which has employee-friendly provisions regarding non-competes.' },
  ],
  compliance: [
    { key: 'confidentiality', name: 'Confidentiality', present: true, importance: 'required' },
    { key: 'termination', name: 'Termination', present: true, importance: 'required' },
    { key: 'dataPrivacy', name: 'Data Privacy', present: false, importance: 'required' },
    { key: 'arbitration', name: 'Arbitration / Dispute Resolution', present: false, importance: 'recommended' },
    { key: 'payment', name: 'Payment Terms', present: true, importance: 'recommended' },
    { key: 'warranty', name: 'Warranty', present: false, importance: 'recommended' },
    { key: 'governingLaw', name: 'Governing Law', present: true, importance: 'required' },
    { key: 'liabilityLimitation', name: 'Liability Limitation', present: false, importance: 'recommended' },
  ],
  riskScore: 72,
  riskLevel: 'high',
  recommendations: [
    'Negotiate the IP assignment clause to exclude personal projects on personal time',
    'Add mutual notice obligations for termination instead of one-sided 60-day requirement',
    'Request addition of a compelled-disclosure exception in the confidentiality clause',
    'Consult a California employment attorney about the non-compete — it may be unenforceable',
    'Ask for a Data Privacy clause covering how your personal data is handled',
  ],
  analysisDate: new Date().toISOString(),
  rawText: '',
}

const MOCK_NDA: FullAnalysis = {
  fileName: 'nda_agreement.pdf',
  fileSize: 120000,
  documentType: 'Non-Disclosure Agreement',
  wordCount: 1850,
  summary: {
    purpose: 'This Mutual Non-Disclosure Agreement establishes obligations of confidentiality between two parties exploring a potential business relationship, protecting proprietary information shared during discussions.',
    parties: ['BioVault Therapeutics (Disclosing Party)', 'Pinnacle Research Partners (Receiving Party)'],
    effectiveDate: '15 March 2026',
    importantClauses: ['3-year confidentiality obligation', 'No exception for compelled disclosure', 'Definition of CI is overly broad', '30-day return/destroy obligation'],
    responsibilities: ['Use CI only for evaluating the relationship', 'Limit access to need-to-know employees', 'Return or destroy all CI within 30 days of request', 'Notify immediately on unauthorized access'],
    jurisdiction: 'Delaware, USA',
    duration: '3 years from date of disclosure',
  },
  risks: [
    { id: 'r1', severity: 'high', clauseReference: 'Clause 1', title: 'Overly broad definition of Confidential Information', description: 'CI is defined as "all information disclosed" with no standard exclusions for publicly known info or independently developed info.', recommendation: 'Add standard exclusions: publicly known info, independently developed, rightfully received from a third party.' },
    { id: 'r2', severity: 'high', clauseReference: 'Clause 4', title: 'No compelled disclosure exception', description: 'There is no provision allowing disclosure when legally compelled by court order or regulation, creating an impossible legal situation.', recommendation: 'Add standard carve-out: "Receiving Party may disclose if legally compelled, provided it gives prompt written notice to Disclosing Party."' },
    { id: 'r3', severity: 'medium', clauseReference: 'Clause 4', title: '3-year obligation is unusually long', description: 'Industry standard for general confidential info is 1-2 years. 3 years is aggressive for non-trade-secret information.', recommendation: 'Negotiate down to 2 years for general CI, with perpetual obligation only for trade secrets.' },
  ],
  clauses: [
    { type: 'confidentiality', title: 'Definition of Confidential Information', excerpt: '"all information disclosed by Disclosing Party... including but not limited to research data, business plans..."', summary: 'Overly broad definition with no standard exclusions.', risk: 'high', explanation: 'This clause captures almost everything disclosed, even information that later becomes public or that you already knew. Without standard exclusions, you could be in breach even for unavoidable disclosures.' },
    { type: 'termination', title: 'Return of Materials', excerpt: 'Receiving Party shall return or destroy all CI within 30 days of request', summary: '30-day return/destroy obligation with no retention carve-out for legal compliance.', risk: 'medium', explanation: 'You must destroy all confidential materials within 30 days if asked, but there\'s no exception for materials you\'re legally required to keep (e.g., for regulatory audits).' },
    { type: 'governing-law', title: 'Remedies', excerpt: 'Disclosing Party shall be entitled to seek injunctive relief without posting bond', summary: 'Standard remedies clause allowing injunction without bond.', risk: 'low', explanation: 'If you breach this agreement, the other party can get a court to immediately stop you—without having to post a financial guarantee first. This is standard but powerful.' },
  ],
  legalTerms: [
    { term: 'Confidential Information (CI)', plainEnglish: 'Secret information shared between the parties that must be kept private.', context: 'Defined very broadly in Clause 1 with no standard exclusions.' },
    { term: 'Injunctive relief', plainEnglish: 'A court order telling someone to stop doing something immediately.', context: 'Disclosing party can seek this without posting a bond if NDA is breached.' },
    { term: 'Trade secret', plainEnglish: 'Business information kept secret that provides a competitive advantage (like a recipe or formula).', context: 'Trade secrets have a separate perpetual obligation under Clause 4.' },
    { term: 'Disclosing Party', plainEnglish: 'The party sharing their confidential information.', context: 'BioVault Therapeutics in this agreement.' },
    { term: 'Receiving Party', plainEnglish: 'The party receiving and agreeing to protect the confidential information.', context: 'Pinnacle Research Partners in this agreement.' },
  ],
  compliance: [
    { key: 'confidentiality', name: 'Confidentiality', present: true, importance: 'required' },
    { key: 'termination', name: 'Termination', present: true, importance: 'required' },
    { key: 'dataPrivacy', name: 'Data Privacy', present: false, importance: 'required' },
    { key: 'arbitration', name: 'Arbitration / Dispute Resolution', present: false, importance: 'recommended' },
    { key: 'payment', name: 'Payment Terms', present: false, importance: 'recommended' },
    { key: 'warranty', name: 'Warranty', present: false, importance: 'recommended' },
    { key: 'governingLaw', name: 'Governing Law', present: true, importance: 'required' },
    { key: 'liabilityLimitation', name: 'Liability Limitation', present: false, importance: 'recommended' },
  ],
  riskScore: 65,
  riskLevel: 'medium',
  recommendations: [
    'Add standard CI exclusions: publicly known, independently developed, received from third parties',
    'Include a compelled disclosure carve-out with prior notice requirement',
    'Negotiate confidentiality period from 3 years down to 2 years for general information',
    'Add a dispute resolution/arbitration clause to avoid costly litigation',
    'Add a legal compliance retention carve-out to the return/destroy clause',
  ],
  analysisDate: new Date().toISOString(),
  rawText: '',
}

const MOCK_SERVICE: FullAnalysis = {
  fileName: 'service_agreement.pdf',
  fileSize: 310000,
  documentType: 'Service Contract',
  wordCount: 4100,
  summary: {
    purpose: 'This Service Agreement establishes the terms under which CloudServe Inc. will provide cloud-based software services to NexGen Solutions Ltd., including SLA commitments, payment terms, data protection obligations, and liability provisions.',
    parties: ['CloudServe Inc. (Service Provider)', 'NexGen Solutions Ltd. (Client)'],
    effectiveDate: '1 January 2026',
    importantClauses: ['99.9% uptime SLA with service credits', 'Liability capped at 3x annual fees', 'Automatic annual renewal', 'No consequential damages'],
    responsibilities: ['Provider: deliver monthly performance reports, maintain SOC 2 Type II', 'Client: pay invoices within 30 days, provide accurate data'],
    jurisdiction: 'New York, USA',
    duration: '24 months with automatic renewal',
  },
  risks: [
    { id: 'r1', severity: 'high', clauseReference: 'Section 8.4', title: 'No consequential damages — client exposed', description: 'Section 8.4 explicitly excludes consequential damages, leaving Client exposed to indirect losses from service outages (lost revenue, reputational damage).', recommendation: 'Negotiate a carve-out for data breach scenarios where consequential damages should be recoverable.' },
    { id: 'r2', severity: 'high', clauseReference: 'Section 8.2', title: 'High liability cap may be insufficient', description: 'Provider\'s liability is capped at 3x annual fees (~$2.4M). For a data breach, actual damages could far exceed this.', recommendation: 'For data breaches specifically, negotiate an uncapped liability or higher cap.' },
    { id: 'r3', severity: 'medium', clauseReference: 'Section 2.1', title: 'Automatic renewal without reminder', description: 'Contract auto-renews for 12-month terms with only a 30-day opt-out window. Provider has no obligation to send a reminder.', recommendation: 'Add contractual obligation for Provider to send renewal reminder 60 days before deadline.' },
    { id: 'r4', severity: 'medium', clauseReference: 'Section 6.3', title: '30-day breach notification window', description: 'Provider has 30 days to notify Client of a data breach. Regulatory requirements (GDPR, CCPA) often require 72-hour notification.', recommendation: 'Shorten breach notification to 72 hours for regulatory compliance.' },
  ],
  clauses: [
    { type: 'liability', title: 'Limitation of Liability', excerpt: 'Neither party shall be liable for indirect, incidental, or consequential damages...', summary: 'Caps direct damages at 3x annual fees; excludes all consequential damages.', risk: 'high', explanation: 'The company providing the service cannot be sued for lost business, lost revenue, or other knock-on effects of their service failing. Your claims are limited to 3 times what you paid annually.' },
    { type: 'payment', title: 'Payment Terms', excerpt: 'Client shall pay invoices within 30 days. Late payments accrue interest at 1.5%/month.', summary: '30-day payment with 1.5% monthly late interest.', risk: 'low', explanation: 'Standard payment terms. The 1.5% monthly interest on late payments (18% annually) is significant—ensure invoices are processed promptly.' },
    { type: 'termination', title: 'Termination for Convenience', excerpt: 'Either party may terminate without cause with 90 days written notice.', summary: 'Mutual 90-day no-cause termination right.', risk: 'low', explanation: 'Either party can end the agreement without giving a reason, as long as they give 90 days notice. This is balanced and reasonable.' },
    { type: 'data-privacy', title: 'Data Protection', excerpt: 'Provider shall maintain SOC 2 Type II safeguards and notify Client of breaches within 30 days.', summary: 'SOC 2 compliance with 30-day breach notification.', risk: 'medium', explanation: '30-day breach notification may conflict with GDPR (72 hours) and CCPA requirements. This could expose Client to regulatory fines if they rely on Provider\'s notification timeline.' },
    { type: 'dispute-resolution', title: 'Governing Law & Arbitration', excerpt: 'New York law applies. Disputes resolved via AAA arbitration. No class actions.', summary: 'NY law, mandatory arbitration, no class actions.', risk: 'medium', explanation: 'All disputes must go to arbitration—you cannot sue in court. The class action waiver means you cannot join with others who have similar complaints, which limits leverage in disputes.' },
  ],
  legalTerms: [
    { term: 'SLA (Service Level Agreement)', plainEnglish: 'A promise about how reliably the service will work (99.9% uptime = about 8.7 hours downtime per year).', context: 'Section 5.1 guarantees 99.9% uptime with service credits for breaches.' },
    { term: 'Consequential damages', plainEnglish: 'Losses that happen as a result of something going wrong—like lost profits when a website goes down.', context: 'Section 8.4 excludes these entirely, which is risky for the Client.' },
    { term: 'Indemnification', plainEnglish: 'A promise to cover the other party\'s losses if you cause them.', context: 'Provider indemnifies Client for IP infringement; Client indemnifies Provider for data misuse.' },
    { term: 'Force majeure', plainEnglish: 'Unexpected events (natural disasters, pandemics) that excuse a party from performing their obligations.', context: 'Section 12 includes standard force majeure provisions.' },
    { term: 'Arbitration', plainEnglish: 'A private process to resolve disputes outside of court, using a neutral third party.', context: 'Mandatory under Section 11.1; administered by the American Arbitration Association.' },
    { term: 'SOC 2 Type II', plainEnglish: 'A security certification proving that a company properly protects customer data over time.', context: 'Provider must maintain this certification throughout the agreement.' },
  ],
  compliance: [
    { key: 'confidentiality', name: 'Confidentiality', present: true, importance: 'required' },
    { key: 'termination', name: 'Termination', present: true, importance: 'required' },
    { key: 'dataPrivacy', name: 'Data Privacy', present: true, importance: 'required' },
    { key: 'arbitration', name: 'Arbitration / Dispute Resolution', present: true, importance: 'recommended' },
    { key: 'payment', name: 'Payment Terms', present: true, importance: 'recommended' },
    { key: 'warranty', name: 'Warranty', present: false, importance: 'recommended' },
    { key: 'governingLaw', name: 'Governing Law', present: true, importance: 'required' },
    { key: 'liabilityLimitation', name: 'Liability Limitation', present: true, importance: 'recommended' },
  ],
  riskScore: 58,
  riskLevel: 'medium',
  recommendations: [
    'Negotiate uncapped liability for data breaches and IP infringement',
    'Shorten breach notification window from 30 days to 72 hours for regulatory compliance',
    'Add contractual renewal reminder obligation (60 days before auto-renewal)',
    'Request carve-out for consequential damages in data breach scenarios',
    'Review arbitration clause — consider whether losing class action rights is acceptable',
  ],
  analysisDate: new Date().toISOString(),
  rawText: '',
}

export function getMockAnalysis(fileName: string, fileSize: number): FullAnalysis {
  const name = fileName.toLowerCase()
  let base: FullAnalysis

  if (name.includes('employ') || name.includes('offer') || name.includes('work') || name.includes('job')) {
    base = { ...MOCK_EMPLOYMENT }
  } else if (name.includes('nda') || name.includes('confidential') || name.includes('disclosure')) {
    base = { ...MOCK_NDA }
  } else {
    base = { ...MOCK_SERVICE }
  }

  return {
    ...base,
    fileName,
    fileSize,
    analysisDate: new Date().toISOString(),
  }
}
