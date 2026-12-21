import { Link } from 'react-router'
import { ArrowRight, BarChart3, BookOpen, ScanLine, Sparkles, Target } from 'lucide-react'
import Trajectory from '../assets/Trajectory'
import { Action, Brand } from '../components/Shell'
import { panel } from '../components/Charts'

const features = [
  [ScanLine, 'Resume Analysis', 'Extract text from PDF or DOCX and identify skills in your browser.'],
  [BarChart3, 'Career Intelligence', 'See skill distribution, readiness indicators, and which roles fit your profile.'],
  [BookOpen, 'Learning Roadmap', 'Turn your skill gaps into a list of learning resources you can start using today.'],
]
const steps = ['Upload a text-based resume or open the sample dashboard.', 'Compare detected skills to requirements for ten career paths.', 'Use your roadmap to decide which skills to learn next.']

function Footer() {
  return <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line py-5"><Brand/><p className="text-sm text-muted">Local by design · Rule-based matching · No account needed</p><Link to="/dashboard" className="inline-flex min-h-11 items-center text-sm font-bold text-brand">Open dashboard <ArrowRight size={16} className="ml-1"/></Link></footer>
}

export default function Home() {
  return <div className="space-y-7">
    <section className="relative isolate overflow-hidden rounded-[24px] bg-linear-to-r from-[#25153f] via-[#34205c] to-[#4a2687] p-6 text-white sm:p-9 lg:p-12">
      <Trajectory/>
      <div className="relative max-w-[660px]"><span className="inline-flex items-center gap-2 rounded-full border border-violet-300/60 bg-violet-400/15 px-3 py-1 text-xs font-bold tracking-widest uppercase"><Sparkles size={14}/> SkillGap AI</span>
        <h1 className="mt-4 font-display text-[33px] leading-[1.12] font-extrabold tracking-tight sm:text-[46px] lg:text-[53px]">Bridge the Gap Between Your Skills and Your Dream Career.</h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-[#f0e7fa]">Job listings don’t always make it clear which skills matter most. See how your current skills compare, where you already qualify, and what to learn next.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Action to="/resume" variant="light"><ScanLine size={17}/> Analyze My Resume</Action><Action to="/dashboard" variant="outline">Explore Dashboard <ArrowRight size={17}/></Action></div>
      </div>
    </section>
    <section><h2 className="mb-3 font-display text-[23px] font-extrabold">From skills to next steps</h2><div className="grid gap-4 md:grid-cols-3">{features.map(([Icon,title,body]) => <article className={`${panel} p-5`} key={title}><span className="grid size-10 place-items-center rounded-xl bg-violet-100 text-brand"><Icon size={21}/></span><h3 className="mt-3 font-display text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{body}</p></article>)}</div></section>
    <div className="grid gap-4 md:grid-cols-2">
      <section className={`${panel} p-5`}><h2 className="font-display text-[22px] font-extrabold">How it works</h2><ol className="mt-3 space-y-2.5">{steps.map((step,i) => <li className="flex items-center gap-2.5 text-sm text-muted" key={step}><span className="grid size-7 shrink-0 place-items-center rounded-full bg-violet-100 text-xs font-bold text-brand">{i+1}</span>{step}</li>)}</ol></section>
      <section className={`${panel} p-5`}><h2 className="flex items-center gap-2 font-display text-[22px] font-extrabold"><Target className="text-brand" size={22}/> Who it’s for</h2><p className="mt-3 text-sm leading-6 text-muted">Students targeting their first role, career switchers finding transferable skills, and developers planning their next specialization.</p><Link to="/jobs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand">Browse career paths <ArrowRight size={15}/></Link></section>
    </div>
    <Footer/>
  </div>
}
