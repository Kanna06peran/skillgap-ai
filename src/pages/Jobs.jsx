import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { ArrowUpRight, BriefcaseBusiness, Search, SlidersHorizontal } from 'lucide-react'
import { panel } from '../components/Charts'
import { allSkills, resource, roles } from '../data/careers'
import { detect, match, money } from '../utils/match'

const levels = ['Entry level', 'Mid level', 'Senior']
const selectClass = 'min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink'
function Select({ label, value, onChange, options }) {
  return <label className="grid gap-1.5 text-sm font-bold">{label}<select className={selectClass} value={value} onChange={e => onChange(e.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>
}

export default function Jobs() {
  const { profile } = useOutletContext()
  const [query, setQuery] = useState('')
  const [input, setInput] = useState('')
  const [category, setCategory] = useState('All categories')
  const [level, setLevel] = useState('All levels')
  const [location, setLocation] = useState('National')
  const [active, setActive] = useState(false)
  const skills = input.trim() ? detect(input) : profile.skills
  const sample = profile.demo && !input.trim()
  const pieces = input.split(',')
  const last = pieces.at(-1).trim().toLowerCase()
  const earlier = detect(pieces.slice(0, -1).join(','))
  const suggestions = active && last ? allSkills.filter(s => s.toLowerCase().includes(last) && !earlier.includes(s)).slice(0, 6) : []
  const results = match(skills, sample).filter(role => {
    const term = query.trim().toLowerCase()
    return (category === 'All categories' || role.category === category) && (level === 'All levels' || role.level === level) &&
      (!term || [role.name, role.category, ...role.required].some(x => x.toLowerCase().includes(term)))
  })
  const reset = () => { setQuery(''); setInput(''); setCategory('All categories'); setLevel('All levels'); setLocation('National') }
  return <div className="space-y-5">
    <div><p className="mb-1.5 text-xs font-bold tracking-[.15em] text-brand uppercase">Find your fit</p><h1 className="font-display text-[34px] font-extrabold tracking-tight">Job &amp; Skill Matching</h1><p className="mt-2 text-sm text-muted">Compare your skills with role requirements, then find resources to close the gaps.</p></div>
    <section className={`${panel} p-4 sm:p-5`}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold">Search roles or required skills<span className="relative"><Search size={17} className="pointer-events-none absolute top-3.5 left-3 text-brand"/><input className={`${selectClass} pl-9`} placeholder="e.g. Developer or SQL" value={query} onChange={e => setQuery(e.target.value)}/></span></label>
        <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setActive(false) }}><label className="grid gap-1.5 text-sm font-bold">Try your own skills (comma-separated)<input className={selectClass} placeholder="e.g. Python, SQL, Excel" value={input} onFocus={() => setActive(true)} onChange={e => { setInput(e.target.value); setActive(true) }} onKeyDown={e => { if (e.key === 'Escape') setActive(false) }}/></label>
          {!!suggestions.length && <div className="absolute top-full z-10 mt-1 flex w-full flex-wrap gap-1 rounded-xl border border-line bg-white p-2 shadow-lg" aria-label="Skill suggestions">{suggestions.map(skill => <button key={skill} onClick={() => { setInput([...pieces.slice(0,-1).map(s => s.trim()), skill].join(', ') + ', '); setActive(false) }} className="min-h-11 rounded-md bg-violet-50 px-3 text-sm font-bold text-brand hover:bg-violet-100">{skill}</button>)}</div>}
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3"><Select label="Category" value={category} onChange={setCategory} options={['All categories', ...new Set(roles.map(role => role.category))]}/><Select label="Experience" value={level} onChange={setLevel} options={['All levels', ...levels]}/><Select label="U.S. salary location" value={location} onChange={setLocation} options={['National', 'High-cost metro', 'Lower-cost metro']}/></div>
    </section>
    <div className="flex flex-wrap items-center justify-between gap-2"><div className="text-sm text-muted" aria-live="polite"><strong className="text-ink">{results.length} {results.length === 1 ? 'role' : 'roles'}</strong> · {sample ? 'Sample match percentages' : input.trim() ? `${skills.length} recognized skills in your search` : 'Matched against your resume'}</div><button onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-bold text-brand hover:bg-violet-100"><SlidersHorizontal size={16}/> Clear filters</button></div>
    {results.length === 0 && <div className={`${panel} p-8 text-center`}><h2 className="font-display text-xl font-extrabold">No matching roles</h2><p className="mt-2 text-sm text-muted">Try another search or clear the filters.</p></div>}
    <div className="grid gap-4 xl:grid-cols-2">{results.map(role => <article key={role.name} className={`${panel} flex flex-col p-5`}>
      <div className="flex items-start gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-brand"><BriefcaseBusiness size={20}/></div><div className="min-w-0 flex-1"><h2 className="font-display text-lg font-extrabold">{role.name}</h2><p className="text-sm text-muted">{role.category} · {role.level}</p></div><span className="shrink-0 rounded-lg bg-violet-100 px-2.5 py-1.5 text-sm font-extrabold text-brand">{role.score}%</span></div>
      <div className="mt-4 h-1.5 rounded-full bg-violet-100"><div className="h-full rounded-full bg-brand" style={{ width: `${role.score}%` }}/></div>
      <p className="mt-4 text-sm font-bold">Required skills</p><div className="mt-2 flex flex-wrap gap-1.5">{role.required.map(skill => <span key={skill} className="rounded-lg bg-canvas px-2.5 py-1 text-sm text-muted">{skill}</span>)}</div>
      <p className="mt-4 text-sm font-bold">Missing skills &amp; learning resources</p><div className="mt-1 flex flex-wrap gap-2">{role.missing.length ? role.missing.map(skill => <a key={skill} className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-sm font-bold text-[#88441b] hover:bg-orange-100" href={resource(skill)} target="_blank" rel="noreferrer">{skill} <ArrowUpRight size={14}/></a>) : <p className="py-2 text-sm text-[#196343]">No listed skill gaps.</p>}</div>
      <div className="mt-auto pt-4 text-sm text-muted"><p className="border-t border-line pt-3"><strong className="text-ink">{money(role, location, level === 'All levels' ? 'Role default' : level)} USD / year</strong> · Demo estimate, not verified market data</p></div>
    </article>)}</div>
  </div>
}
