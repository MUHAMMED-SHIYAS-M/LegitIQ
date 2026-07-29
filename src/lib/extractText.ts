import * as pdfjsLib from 'pdfjs-dist'
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

// Use locally bundled worker to avoid CDN/version mismatch issues
pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc

export async function extractTextFromFile(file: File): Promise<{ text: string; wordCount: number }> {
  const ext = file.name.split('.').pop()?.toLowerCase()

  let text = ''

  if (ext === 'txt') {
    text = await file.text()
  } else if (ext === 'pdf') {
    text = await extractPDF(file)
  } else if (ext === 'docx' || ext === 'doc') {
    text = await extractDOCX(file)
  } else {
    throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT.')
  }

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length
  return { text: text.trim(), wordCount }
}

async function extractPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  const pages: string[] = []

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items
      .map((item: any) => item.str)
      .join(' ')
    pages.push(pageText)
  }

  return pages.join('\n\n')
}

async function extractDOCX(file: File): Promise<string> {
  const mammoth = await import('mammoth/mammoth.browser')
  const arrayBuffer = await file.arrayBuffer()
  const result = await mammoth.extractRawText({ arrayBuffer })
  return result.value
}
