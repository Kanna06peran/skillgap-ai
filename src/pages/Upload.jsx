import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import { ArrowRight, FileText, ScanLine, ShieldCheck, UploadCloud, X } from 'lucide-react'
import { Action } from '../components/Shell'
import { panel } from '../components/Charts'
import { detect } from '../utils/match'
import extract from '../utils/extract'

export default function Upload() {
  const { profile, setProfile } = useOutletContext()
  const input = useRef(null)
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [drag, setDrag] = useState(false)
  const [result, setResult] = useState(null)
  const choose = item => {
    if (!item || busy) return
    setResult(null); setError(''); setFile(null)
    if (!/\.(pdf|docx)$/i.test(item.name)) return setError('Choose a PDF or DOCX file.')
    if (!item.size || item.size > 10 * 1024 * 1024) return setError('Choose a nonempty file up to 10 MB.')
    setFile(item)
  }
  const analyze = async () => {
    if (!file || busy) return
    setError(''); setBusy(true)
    try {
      const text = await extract(file)
      if (!text.trim()) throw new Error('No selectable text was found. Scanned PDFs are not supported; use a text-based PDF or DOCX.')
      const skills = detect(text)
      const sections = ['education', 'experience', 'projects', 'skills'].filter(s => new RegExp(`\\b${s}\\b`, 'i').test(text)).length
      const next = { name: file.name, demo: false, skills, sections }
      setProfile(next); setResult(next)
    } catch (err) {
      setError(err.message.startsWith('No selectable') ? err.message : 'This document could not be read. Try an unprotected PDF or a valid DOCX.')
    } finally { setBusy(false) }
  }
  const visible = result || (!file && !profile.demo ? profile : null)
  return <div className="mx-auto max-w-3xl space-y-5">
    <div><p className="mb-1.5 text-xs font-bold tracking-[.15em] text-brand uppercase">Career intelligence</p><h1 className="font-display text-[34px] font-extrabold tracking-tight">Resume Analysis</h1><p className="mt-2 text-sm text-muted">Find the skills in your resume and see how they align with your next role.</p></div>
    <section className={`${panel} p-5 sm:p-7`}>
      <input ref={input} type="file" accept=".pdf,.docx" className="hidden" onChange={e => { choose(e.target.files[0]); e.target.value = '' }}/>
      <button type="button" disabled={busy} className={`flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition ${drag ? 'border-brand bg-violet-100' : 'border-[#d9caef] bg-[#faf7ff] hover:border-brand'}`} onClick={() => input.current?.click()} onDragOver={e => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); choose(e.dataTransfer.files[0]) }}>
        <span className="grid size-12 place-items-center rounded-xl bg-[#ede3ff] text-brand"><UploadCloud size={24}/></span><span className="mt-3 font-display text-lg font-extrabold">Drop your resume here</span><span className="mt-1 text-sm font-bold text-brand">or browse files</span><span className="mt-2 text-sm text-muted">PDF or DOCX · Up to 10 MB</span>
      </button>
      {file && <div className="mt-4 flex items-center gap-3 rounded-xl border border-line p-3"><FileText className="shrink-0 text-brand" size={22}/><div className="min-w-0 flex-1"><p className="break-all text-sm font-bold">{file.name}</p><p className="text-sm text-muted">{new Intl.NumberFormat().format(Math.ceil(file.size / 1024))} KB</p></div><button disabled={busy} onClick={() => { setFile(null); setError(''); setResult(null) }} aria-label="Remove selected file" className="grid size-11 place-items-center rounded-lg hover:bg-violet-50"><X size={19}/></button></div>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-bold text-red-800">{error}</p>}
      {busy && <div role="status" className="mt-4 text-sm font-bold text-brand"><p>Reading document and detecting skills…</p><div className="mt-2 h-2 overflow-hidden rounded-full bg-violet-100"><div className="h-full w-2/3 animate-pulse rounded-full bg-brand"/></div></div>}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="flex items-center gap-2 text-sm text-muted"><ShieldCheck size={18}/> The document stays on this device.</p><Action onClick={analyze} disabled={!file || busy} className="disabled:opacity-55"><ScanLine size={17}/>{busy ? 'Analyzing…' : 'Analyze Resume'}</Action></div>
    </section>
    {visible && <section className={`${panel} p-5 sm:p-7`} aria-live="polite"><h2 className="font-display text-xl font-extrabold">Detected skills ({visible.skills.length})</h2><p className="mt-1 break-all text-sm text-muted">{visible.name}</p><p className="mt-2 text-sm text-muted">Skills are detected using keyword matching, not generative AI.</p><div className="mt-3 flex flex-wrap gap-2">{visible.skills.map(skill => <span key={skill} className="rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-brand">{skill}</span>)}{!visible.skills.length && <p className="text-sm text-muted">None of the skills in our catalog were found.</p>}</div><Action to="/dashboard" className="mt-5">View Career Dashboard <ArrowRight size={17}/></Action></section>}
  </div>
}
