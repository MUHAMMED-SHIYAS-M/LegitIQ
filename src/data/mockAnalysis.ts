export interface Clause {
  title: string
  summary: string
  risk: 'low' | 'medium' | 'high'
  riskLabel: string
  text: string
}

export interface AnalysisResult {
  docType: string
  docTypeLabel: string
  summary: {
    effectiveDate: string
    duration: string
    governingLaw: string
    renewal: string
    noticePeriod: string
  }
  parties: string[]
  risks: { label: string; severity: 'high' | 'medium' | 'low'; detail: string }[]
  keyObligations: string[]
  importantDates: { label: string; date: string }[]
  clauses: Clause[]
  confidence: number
}

export const mockResults: Record<string, AnalysisResult> = {
  service: {
    docType: 'Service Agreement',
    docTypeLabel: 'Service Agreement',
    summary: {
      effectiveDate: '1 January 2026',
      duration: '24 months',
      governingLaw: 'New York',
      renewal: 'Automatic (30-day notice to opt out)',
      noticePeriod: '30 days',
    },
    parties: ['CloudServe Inc. (Provider)', 'NexGen Solutions Ltd. (Client)'],
    risks: [
      { label: 'High liability cap for client', severity: 'high', detail: 'Section 8.2 caps Provider liability at 3x annual fees — $2.4M — which may not reflect actual exposure for data breaches.' },
      { label: 'No limitation of consequential damages', severity: 'high', detail: 'Section 8.4 explicitly excludes consequential damages, leaving Client exposed to indirect losses from service outages.' },
      { label: 'Automatic renewal without reminder', severity: 'medium', detail: 'Section 2.1 auto-renews for successive 12-month terms. No contractual obligation for Provider to send a renewal reminder.' },
      { label: 'Broad confidentiality obligations', severity: 'medium', detail: 'Section 6.1 defines Confidential Information broadly as "all information disclosed", which may capture non-proprietary business data.' },
    ],
    keyObligations: [
      'Deliver monthly performance reports within 5 business days',
      'Maintain SOC 2 Type II certification throughout the term',
      'Process Client data in accordance with Schedule B (Data Processing Addendum)',
      'Pay invoices within 30 days of receipt',
      'Provide 99.9% uptime SLA with service credits for breaches',
    ],
    importantDates: [
      { label: 'Contract starts', date: '1 Jan 2026' },
      { label: 'Renewal review deadline', date: '1 Dec 2027' },
      { label: 'Initial term expiry', date: '31 Dec 2027' },
      { label: 'SLA review', date: '30 Jun 2026' },
    ],
    clauses: [
      {
        title: 'Indemnification',
        summary: 'Provider indemnifies Client for third-party IP claims. Client indemnifies Provider for data breaches caused by Client\'s negligence.',
        risk: 'medium',
        riskLabel: 'Unilateral cap',
        text: 'Section 9.1: Provider shall indemnify Client against any third-party claim alleging that the Services infringe intellectual property rights. Client shall indemnify Provider against claims arising from Client\'s breach of data protection obligations. Liability under this section is capped at the total fees paid during the preceding 12 months.',
      },
      {
        title: 'Termination for Convenience',
        summary: 'Client may terminate without cause with 90 days written notice. No termination right for Provider.',
        risk: 'low',
        riskLabel: 'Favorable',
        text: 'Section 4.2: Either party may terminate this agreement without cause by providing 90 days written notice to the other party. In the event of such termination, Client shall pay all fees accrued through the effective date of termination.',
      },
      {
        title: 'Data Protection',
        summary: 'Standard SOC 2 compliance with a 30-day breach notification window. No mention of specific data retention/deletion timelines.',
        risk: 'medium',
        riskLabel: 'Vague timelines',
        text: 'Section 6.3: Provider shall maintain administrative, technical, and physical safeguards consistent with SOC 2 Type II standards. Provider shall notify Client of any data breach within 30 days of discovery. Upon termination, Provider will return or delete Client data within a reasonable period.',
      },
      {
        title: 'Limitation of Liability',
        summary: 'Excludes consequential damages entirely. Direct damages capped at 3x annual fees. Carve-out for IP, confidentiality breaches, and indemnification obligations.',
        risk: 'high',
        riskLabel: 'No consequentials',
        text: 'Section 8.4: Neither party shall be liable for any indirect, incidental, special, or consequential damages. Each party\'s total liability arising from this agreement shall not exceed three times the total fees paid during the 12 months preceding the claim. This limitation does not apply to indemnification obligations, confidentiality breaches, or IP infringement.',
      },
      {
        title: 'Governing Law & Dispute Resolution',
        summary: 'New York law. Mandatory arbitration with AAA, no class actions. Each party bears its own legal fees.',
        risk: 'medium',
        riskLabel: 'No fee-shifting',
        text: 'Section 11.1: This agreement shall be governed by the laws of the State of New York. Any dispute shall be resolved through binding arbitration administered by the American Arbitration Association. Each party shall bear its own attorneys\' fees and costs. Class action and mass action waivers apply.',
      },
    ],
    confidence: 94,
  },
  nda: {
    docType: 'nda',
    docTypeLabel: 'Non-Disclosure Agreement',
    summary: {
      effectiveDate: '15 March 2026',
      duration: '3 years (confidentiality obligation)',
      governingLaw: 'Delaware',
      renewal: 'Fixed term, no renewal',
      noticePeriod: 'N/A',
    },
    parties: ['BioVault Therapeutics (Disclosing)', 'Pinnacle Research Partners (Receiving)'],
    risks: [
      { label: 'Definition of Confidential Information is overly broad', severity: 'high', detail: 'Clause 1 defines CI as "all oral, written, or electronic information" — no exclusions for independently developed or publicly known information.' },
      { label: '3-year obligation period is unusually long', severity: 'medium', detail: 'Industry standard for trade secret NDAs is perpetual, but general confidential info rarely exceeds 2 years. 3 years is aggressive.' },
      { label: 'No exception for compelled disclosure', severity: 'high', detail: 'No provision allowing the Receiving Party to disclose CI pursuant to court order or regulatory requirement without breaching the NDA.' },
    ],
    keyObligations: [
      'Use Confidential Information solely for evaluating the business relationship',
      'Limit access to employees with a need-to-know',
      'Return or destroy all CI within 30 days of request',
      'Notify Disclosing Party immediately upon discovering unauthorized access',
    ],
    importantDates: [
      { label: 'Effective date', date: '15 Mar 2026' },
      { label: 'Confidentiality obligation ends', date: '15 Mar 2029' },
      { label: 'First compliance review', date: '15 Sep 2026' },
    ],
    clauses: [
      {
        title: 'Definition of Confidential Information',
        summary: 'CI includes all information shared, with no standard exclusions. This is unusually broad.',
        risk: 'high',
        riskLabel: 'Overly broad',
        text: 'Clause 1: "Confidential Information" means any and all information disclosed by Disclosing Party to Receiving Party, whether orally, in writing, or in electronic form, including but not limited to research data, business plans, financial information, and proprietary technology. No exclusions are specified for information that is publicly known, independently developed, or rightfully obtained from a third party.',
      },
      {
        title: 'Obligation Period',
        summary: 'Confidentiality obligations extend 3 years from disclosure. Industry standard for trade secrets is perpetual.',
        risk: 'medium',
        riskLabel: 'Extended term',
        text: 'Clause 4: The obligations of confidentiality and non-use shall survive for a period of three (3) years from the date of disclosure of the relevant Confidential Information. For information constituting a trade secret under applicable law, obligations shall continue until the information ceases to be a trade secret.',
      },
      {
        title: 'Return of Materials',
        summary: 'Receiving Party must return or destroy CI within 30 days of request. No provision for retaining copies for legal compliance.',
        risk: 'medium',
        riskLabel: 'No retention carve-out',
        text: 'Clause 7: Upon the written request of Disclosing Party, Receiving Party shall promptly return or destroy all Confidential Information in its possession within thirty (30) days and certify such return or destruction in writing.',
      },
      {
        title: 'Remedies',
        summary: 'Disclosing Party entitled to injunctive relief and attorneys\' fees if breached. No cap on damages.',
        risk: 'low',
        riskLabel: 'Standard',
        text: 'Clause 8: Receiving Party acknowledges that monetary damages would be an inadequate remedy for breach of this Agreement. Disclosing Party shall be entitled to seek injunctive relief without posting bond. In any action to enforce this Agreement, the prevailing party shall be entitled to recover reasonable attorneys\' fees.',
      },
    ],
    confidence: 91,
  },
  employment: {
    docType: 'employment',
    docTypeLabel: 'Employment Agreement',
    summary: {
      effectiveDate: '1 April 2026',
      duration: 'At-will employment',
      governingLaw: 'California',
      renewal: 'N/A',
      noticePeriod: '60 days (resignation)',
    },
    parties: ['Apex AI Corp. (Employer)', 'Dr. Sarah Chen (Employee)'],
    risks: [
      { label: 'Non-compete may be unenforceable in California', severity: 'high', detail: 'Section 9 imposes a 12-month non-compete covering "any AI-related business." California B&P Code §16600 generally voids non-competes.' },
      { label: 'IP assignment clause is overly broad', severity: 'high', detail: 'Section 8 assigns all inventions "whether or not related to Employee\'s duties" — extends to personal projects developed on personal time.' },
      { label: 'At-will clause conflicts with 60-day notice requirement', severity: 'medium', detail: 'Section 3 states at-will employment, but Section 5 requires 60 days notice from Employee — this ambiguity could create confusion.' },
    ],
    keyObligations: [
      'Devote full business time and attention to Employer\'s business',
      'Assign all inventions and IP created during employment to Employer',
      'Maintain confidentiality of proprietary information indefinitely',
      'Provide 60 days written notice before resignation',
      'Return all company property upon termination',
    ],
    importantDates: [
      { label: 'Start date', date: '1 Apr 2026' },
      { label: 'Equity vesting cliff', date: '1 Apr 2027' },
      { label: 'Performance review', date: '1 Oct 2026' },
    ],
    clauses: [
      {
        title: 'Non-Compete',
        summary: '12-month post-employment restriction on working with "any AI-related business." Likely unenforceable in California.',
        risk: 'high',
        riskLabel: 'Likely void in CA',
        text: 'Section 9: Employee agrees that for a period of twelve (12) months following termination of employment, Employee shall not, directly or indirectly, engage in any business that develops, markets, or provides artificial intelligence products or services within the United States. This restriction applies regardless of the reason for termination.',
      },
      {
        title: 'IP Assignment',
        summary: 'Broad assignment covering all inventions during employment, including those on personal time with personal equipment.',
        risk: 'high',
        riskLabel: 'Overreach',
        text: 'Section 8: Employee hereby assigns to Employer all right, title, and interest in any inventions, discoveries, developments, and works of authorship conceived or created by Employee during employment, whether or not related to Employee\'s duties, and whether created on or off company premises.',
      },
      {
        title: 'Termination & Notice',
        summary: 'At-will employment clause but with a 60-day notice requirement from Employee. Employer may terminate without notice.',
        risk: 'medium',
        riskLabel: 'Asymmetric notice',
        text: 'Section 3: Employment is at-will, meaning either party may terminate the relationship at any time with or without cause. Section 5: Employee agrees to provide Employer with at least sixty (60) days written notice prior to resignation. Employer may waive all or part of this notice period.',
      },
      {
        title: 'Confidentiality',
        summary: 'Indefinite confidentiality obligation covering all proprietary information. No exceptions for compelled disclosure.',
        risk: 'medium',
        riskLabel: 'No exceptions',
        text: 'Section 7: Employee shall hold in confidence all proprietary information of Employer during and after employment. This obligation shall survive termination of employment indefinitely. Proprietary information includes trade secrets, customer lists, financial data, and business strategies.',
      },
    ],
    confidence: 88,
  },
}

export const docTypes = [
  { key: 'service', label: 'Service Agreement', icon: 'FileText' },
  { key: 'nda', label: 'NDA', icon: 'Shield' },
  { key: 'employment', label: 'Employment', icon: 'Briefcase' },
]
