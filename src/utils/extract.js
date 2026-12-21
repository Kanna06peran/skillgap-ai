export default async function extract(file) {
  if (/\.docx$/i.test(file.name)) {
    const mammoth = await import('mammoth/mammoth.browser')
    return (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value
  }
  const [pdf, worker] = await Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')])
  pdf.GlobalWorkerOptions.workerSrc = worker.default
  const task = pdf.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false })
  try {
    const doc = await task.promise
    const pages = []
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i)
      const contents = await page.getTextContent()
      pages.push(contents.items.map(item => item.str || '').join(' '))
    }
    return pages.join('\n')
  } finally { await task.destroy() }
}
