import { Link, useOutletContext } from 'react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, BookOpen, BriefcaseBusiness, Check, ChevronRight, FileCheck2, Layers3, Lightbulb, PieChart, Rocket, ScanLine, Sparkles, Target } from 'lucide-react'
import Trajectory from '../assets/Trajectory'
import { Action } from '../components/Shell'
import { Distribution, MatchChart, panel } from '../components/Charts'
import { resource } from '../data/careers'
import { match, money } from '../utils/match'

function Heading({ icon: Icon, title, description, children }) {
  return <div className="mb-4 flex flex-wrap items-start justify-between gap-2"><div><h2 className="flex items-center gap-2.5 font-display text-[18px] font-extrabold tracking-tight"><Icon size={19} className="shrink-0 text-brand"/>{title}</h2><p className="mt-1 text-sm text-muted">{description}</p></div>{children}</div>
}

export default function Dashboard() {
  const { profile } = useOutletContext()
  const results = match(profile.skills, profile.demo)
  const best = results[0]
  const strength = profile.demo ? 78 : Math.min(100, profile.skills.length * 8 + (profile.sections || 0) * 5)
  const readiness = profile.demo ? 72 : Math.round((best.score + strength) / 2)
  const roadmapRole = results.find(role => role.score > 0 && role.missing.length) || best
  const stats = [
    [FileCheck2, 'Resume strength', `${strength}%`, 'Resume quality score', 'bg-[#efe7ff] text-[#6b38d1]', strength],
    [Target, 'Skill match', `${best.score}%`, 'Best role alignment', 'bg-[#ece8ff] text-[#6043cc]', best.score],
    [Rocket, 'Job readiness', `${readiness}%`, 'Career preparedness', 'bg-[#e5f7ee] text-[#15734d]', readiness],
    [Layers3, 'Detected skills', profile.skills.length, 'Skills in your profile', 'bg-[#fff0e4] text-[#9a4912]', null],
  ]
  return <div className="space-y-5 lg:space-y-[22px]">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><p className="mb-1.5 text-xs font-extrabold tracking-[.15em] text-brand uppercase">Career intelligence</p><h1 className="font-display text-[32px] leading-tight font-extrabold tracking-[-.045em] sm:text-[36px]">Career Overview</h1><p className="mt-1.5 text-sm text-muted sm:text-[15px]">Track your skills, discover opportunities, and plan your next move.</p></div>
      <Action to="/resume"><ScanLine size={17}/> Analyze Resume</Action>
    </div>
    <section className="relative isolate flex min-h-[208px] items-center overflow-hidden rounded-[20px] bg-linear-to-r from-[#25153f] via-[#34205c] to-[#4a2687] px-5 py-6 text-white shadow-[0_8px_24px_#371c681e] sm:px-8">
      <Trajectory/>
      <div className="relative max-w-[540px] sm:w-[56%]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a881ea]/60 bg-[#6947a8]/35 px-2.5 py-1 text-xs font-bold tracking-[.09em] text-[#f1e6ff] uppercase"><Sparkles size={13}/> {profile.demo ? 'Demo profile active' : 'Resume profile active'}</span>
        <h2 className="mt-2.5 font-display text-[26px] leading-tight font-extrabold tracking-[-.04em] sm:text-[32px]">Your career, in focus.</h2>
        <p className="mt-2 max-w-[390px] text-sm leading-[1.55] text-[#e8def8]">{profile.demo ? 'Explore sample insights from a developer profile, or upload your resume to see where your own skills take you.' : `Explore your detected skills from ${profile.name} and see which roles fit your profile.`}</p>
        <Action to="/jobs" variant="light" className="mt-3.5">Explore Job Matches <ArrowRight size={16}/></Action>
      </div>
    </section>
    <div className="grid grid-cols-2 gap-3 min-[1100px]:grid-cols-4 xl:gap-4">
      {stats.map(([Icon,label,value,note,color,progress]) => <article key={label} className={`${panel} flex flex-col p-3.5 sm:p-4`}>
        <div className="flex items-center justify-between gap-2"><span className={`grid size-9 place-items-center rounded-[10px] ${color}`}><Icon size={18}/></span>{profile.demo && <span className="rounded-full bg-[#f5f1fb] px-2 py-1 text-xs font-bold text-[#65547d]">Sample</span>}</div>
        <p className="mt-2.5 text-sm font-bold text-muted">{label}</p><p className="font-display text-[28px] leading-tight font-extrabold tracking-tight">{value}</p>
        <p className="mt-1 text-sm text-muted">{note}</p>
        {progress != null && <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#efeafb]"><div className={`h-full rounded-full ${label === 'Job readiness' ? 'bg-[#43a67b]' : 'bg-[#9467ee]'}`} style={{ width: `${progress}%` }}/></div>}
      </article>)}
    </div>
    <div className="grid gap-4 lg:grid-cols-[1.14fr_1fr]">
      <section className={`${panel} p-4 sm:p-5`}><Heading icon={BarChart3} title="Top Job Matches" description={profile.demo ? 'Sample alignment with recommended roles' : 'Alignment with recommended roles'}><Link className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-brand" to="/jobs">View all <ChevronRight size={16}/></Link></Heading><MatchChart matches={results}/></section>
      <section className={`${panel} p-4 sm:p-5`}><Heading icon={PieChart} title="Skill Distribution" description="Breakdown of skills by category"/><Distribution skills={profile.skills}/></section>
    </div>
    <div className="grid gap-4 lg:grid-cols-2">
      <section className={`${panel} p-5`}><Heading icon={Lightbulb} title="Career Readiness Insights" description={profile.demo ? 'Illustrative scores, not an assessment' : 'Rule-based indicators, not an assessment'}/>
        <p className="text-sm leading-6 text-muted">{best.score ? <>Your top fit is <strong className="text-ink">{best.name}</strong>. {profile.demo ? 'Sample match percentages are illustrative; skill gaps reflect the current catalog.' : 'Role match is based on the share of listed requirements found in your resume. Resume strength uses skill count and standard section headings; job readiness averages strength and best match.'}</> : 'No role overlap yet. Explore requirements in Job Matching or try a different resume.'}</p>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-violet-50 p-3"><BriefcaseBusiness size={19} className="shrink-0 text-brand"/><div><p className="text-sm font-bold">{money(best)} USD / year</p><p className="text-sm text-muted">Demo estimate · U.S. national · {best.level} · not verified market data</p></div></div>
      </section>
      <section className={`${panel} p-5`}><Heading icon={Target} title="Skill Gap Comparison" description={roadmapRole.name}/>
        <div className="flex flex-wrap gap-2">{roadmapRole.required.map(skill => <span key={skill} className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-bold ${roadmapRole.missing.includes(skill) ? 'bg-[#fff0e4] text-[#874516]' : 'bg-[#e5f7ee] text-[#196343]'}`}>{roadmapRole.missing.includes(skill) ? <ArrowDown size={13}/> : <Check size={13}/>} {skill}</span>)}</div>
        <p className="mt-3 text-sm text-muted">{roadmapRole.missing.length} missing of {roadmapRole.required.length} required skills</p>
      </section>
    </div>
    <section id="roadmap" className={`${panel} scroll-mt-5 p-5`}><Heading icon={BookOpen} title="Learning Roadmap" description={`Build toward ${roadmapRole.name} by closing these skill gaps.`}/>
      {roadmapRole.missing.length ? <ol className="ml-4 border-l border-violet-200">{roadmapRole.missing.map((skill, i) => <li key={skill} className="relative flex items-center justify-between gap-3 py-2 pl-7 first:pt-0 last:pb-0"><span className="absolute -left-3.5 grid size-7 place-items-center rounded-full bg-[#eee6ff] text-xs font-bold text-brand">{i+1}</span><span className="text-sm font-bold">Learn {skill}</span><a href={resource(skill)} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-brand">Learning resources <ArrowUpRight size={15}/></a></li>)}</ol> : <p className="text-sm text-muted">All required skills for this role are already in your profile.</p>}
    </section>
  </div>
}
