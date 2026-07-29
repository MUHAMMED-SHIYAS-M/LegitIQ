import type { FullAnalysis } from '../types/analysis'

export async function generatePDFReport(analysis: FullAnalysis): Promise<void> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })

  const W = 210
  const margin = 20
  const contentW = W - margin * 2
  let y = 0

  const addPage = () => {
    doc.addPage()
    y = 20
    // Header on each page
    doc.setFillColor(11, 17, 32)
    doc.rect(0, 0, W, 14, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'bold')
    doc.text('LegitIQ — Legal Document Analysis Report', margin, 9)
    doc.text(`Page ${doc.getNumberOfPages()}`, W - margin, 9, { align: 'right' })
    y = 22
  }

  const checkY = (needed: number) => {
    if (y + needed > 280) addPage()
  }

  const riskColor = (level: string): [number, number, number] => {
    if (level === 'high') return [220, 38, 38]
    if (level === 'medium') return [217, 119, 6]
    return [5, 150, 105]
  }

  // --- Cover Page ---
  doc.setFillColor(11, 17, 32)
  doc.rect(0, 0, W, 297, 'F')

  // Accent bar
  doc.setFillColor(59, 130, 246)
  doc.rect(0, 0, 6, 297, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont('helvetica', 'bold')
  doc.text('Legal Document', 20, 80)
  doc.text('Analysis Report', 20, 95)

  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(148, 163, 184)
  doc.text('Powered by LegitIQ AI', 20, 110)

  // Document info box
  doc.setFillColor(30, 41, 59)
  doc.roundedRect(18, 130, 174, 80, 4, 4, 'F')

  doc.setTextColor(148, 163, 184)
  doc.setFontSize(9)
  doc.text('DOCUMENT', 28, 145)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(11)
  doc.setFont('helvetica', 'bold')
  const shortName = analysis.fileName.length > 40 ? analysis.fileName.substring(0, 37) + '...' : analysis.fileName
  doc.text(shortName, 28, 153)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  const infoItems = [
    ['TYPE', analysis.documentType],
    ['ANALYZED', new Date(analysis.analysisDate).toLocaleDateString()],
    ['WORDS', analysis.wordCount.toLocaleString()],
    ['RISK SCORE', `${analysis.riskScore}/100`],
  ]
  infoItems.forEach(([label, value], i) => {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = 28 + col * 87
    const iy = 167 + row * 16
    doc.setTextColor(148, 163, 184)
    doc.text(label, x, iy)
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold')
    doc.text(value, x, iy + 6)
    doc.setFont('helvetica', 'normal')
  })

  // Risk badge
  const [rr, rg, rb] = riskColor(analysis.riskLevel)
  doc.setFillColor(rr, rg, rb)
  doc.roundedRect(18, 225, 50, 16, 3, 3, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.text(`${analysis.riskLevel.toUpperCase()} RISK`, 28, 235)

  doc.setTextColor(100, 116, 139)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.text('⚠ This report provides document analysis, not legal advice.', 20, 265)
  doc.text('Consult a qualified attorney for legal decisions.', 20, 272)

  // --- Page 2: Summary ---
  addPage()

  doc.setFillColor(59, 130, 246)
  doc.rect(margin, y, contentW, 0.5, 'F')
  y += 5

  doc.setTextColor(30, 41, 59)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.text('1. Document Summary', margin, y)
  y += 10

  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(71, 85, 105)
  doc.text('Purpose', margin, y)
  y += 5
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(30, 41, 59)
  const purposeLines = doc.splitTextToSize(analysis.summary.purpose, contentW)
  doc.text(purposeLines, margin, y)
  y += purposeLines.length * 5 + 5

  doc.setFont('helvetica', 'bold')
  doc.setTextColor(71, 85, 105)
  doc.text('Parties Involved', margin, y)
  y += 5
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(30, 41, 59)
  analysis.summary.parties.forEach(p => {
    doc.text(`• ${p}`, margin + 3, y)
    y += 5
  })
  y += 3

  const summaryFields: [string, string][] = [
    ['Effective Date', analysis.summary.effectiveDate],
    ['Duration', analysis.summary.duration || 'Not specified'],
    ['Jurisdiction', analysis.summary.jurisdiction || 'Not specified'],
  ]
  summaryFields.forEach(([label, value]) => {
    checkY(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(71, 85, 105)
    doc.text(label + ':', margin, y)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(30, 41, 59)
    doc.text(value, margin + 40, y)
    y += 7
  })

  // --- Risk Score Section ---
  checkY(30)
  y += 5
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(30, 41, 59)
  doc.text('2. Risk Score', margin, y)
  y += 8

  const [sr, sg, sb] = riskColor(analysis.riskLevel)
  doc.setFillColor(sr, sg, sb)
  doc.roundedRect(margin, y, 60, 20, 3, 3, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(`${analysis.riskScore}/100`, margin + 10, y + 13)

  doc.setFontSize(11)
  doc.setTextColor(30, 41, 59)
  doc.setFont('helvetica', 'normal')
  doc.text(`Risk Level: ${analysis.riskLevel.charAt(0).toUpperCase() + analysis.riskLevel.slice(1)}`, margin + 70, y + 13)
  y += 28

  // --- Risks Section ---
  checkY(20)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(30, 41, 59)
  doc.text('3. Risk Detection', margin, y)
  y += 8

  analysis.risks.forEach((risk, i) => {
    checkY(35)
    const [cr, cg, cb] = riskColor(risk.severity)
    doc.setFillColor(cr, cg, cb)
    doc.rect(margin, y, 3, 25, 'F')

    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(30, 41, 59)
    doc.text(`${i + 1}. ${risk.title}`, margin + 7, y + 6)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.setTextColor(71, 85, 105)
    doc.text(`${risk.clauseReference} • ${risk.severity.toUpperCase()} RISK`, margin + 7, y + 11)
    const descLines = doc.splitTextToSize(risk.description, contentW - 10)
    doc.setTextColor(30, 41, 59)
    doc.text(descLines.slice(0, 2), margin + 7, y + 17)
    y += 32
  })

  // --- Compliance Section ---
  checkY(20)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(30, 41, 59)
  doc.text('4. Compliance Check', margin, y)
  y += 8

  const cols = 2
  const colW = contentW / cols
  analysis.compliance.forEach((item, i) => {
    checkY(12)
    const col = i % cols
    const x = margin + col * colW
    if (col === 0 && i > 0) y += 0

    doc.setFillColor(item.present ? 5 : 220, item.present ? 150 : 38, item.present ? 105 : 38)
    doc.circle(x + 3, y + 3, 2, 'F')
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(30, 41, 59)
    doc.text(`${item.present ? '✓' : '✗'} ${item.name}`, x + 8, y + 5)
    if (col === cols - 1) y += 10
  })
  y += 10

  // --- Recommendations ---
  checkY(20)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(30, 41, 59)
  doc.text('5. Recommendations', margin, y)
  y += 8

  analysis.recommendations.forEach((rec, i) => {
    checkY(15)
    const lines = doc.splitTextToSize(`${i + 1}. ${rec}`, contentW - 5)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(30, 41, 59)
    doc.text(lines, margin, y)
    y += lines.length * 5 + 3
  })

  // Footer disclaimer
  checkY(15)
  y += 5
  doc.setFillColor(248, 250, 252)
  doc.rect(margin, y, contentW, 15, 'F')
  doc.setFontSize(7)
  doc.setTextColor(100, 116, 139)
  doc.text('⚠ DISCLAIMER: This report is generated by AI for informational purposes only and does not constitute legal advice.', margin + 3, y + 6)
  doc.text('Always consult a qualified attorney before making legal decisions. LegitIQ is not liable for decisions made based on this report.', margin + 3, y + 11)

  doc.save(`LegitIQ_Analysis_${analysis.fileName.replace(/\.[^.]+$/, '')}.pdf`)
}
