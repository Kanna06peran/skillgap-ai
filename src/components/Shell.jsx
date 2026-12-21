import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Activity, ArrowUpRight, BookOpen, BriefcaseBusiness, ChevronRight, CircleHelp, FileText, LayoutDashboard, Menu, RotateCcw, Sparkles, X } from 'lucide-react'
import { demo } from '../data/careers'

const nav = [
  [LayoutDashboard, 'Overview', '/dashboard'],
  [FileText, 'Resume Analysis', '/resume'],
  [BriefcaseBusiness, 'Job Matching', '/jobs'],
  [BookOpen, 'Learning Roadmap', '/dashboard#roadmap'],
]

export function Brand() {
  return <Link to="/home" className="inline-flex min-h-11 items-center gap-2.5 rounded-lg" aria-label="SkillGap AI home">
    <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-linear-to-br from-[#9566fe] to-[#6334cd] text-white shadow-md shadow-violet-300/45"><Activity size={22} strokeWidth={2.5}/></span>
    <span className="font-display text-[20px] font-extrabold tracking-[-.055em]">SkillGap <span className="text-brand">AI</span></span>
  </Link>
}

export function Action({ to, children, variant = 'primary', className = '', ...props }) {
  const styles = { primary: 'bg-brand text-white shadow-sm shadow-violet-300 hover:bg-[#5428be]', light: 'bg-white text-[#4f279e] hover:bg-violet-100', outline: 'border border-line bg-white text-ink hover:bg-violet-50' }
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${styles[variant]} ${className}`
  return to ? <Link className={classes} to={to} {...props}>{children}</Link> : <button className={classes} {...props}>{children}</button>
}

function Sidebar({ active, reset, mobile, close }) {
  return <aside aria-label="Sidebar" className={`${mobile ? 'flex' : 'hidden lg:flex'} fixed inset-y-0 left-0 z-30 w-[236px] flex-col border-r border-line bg-white px-[18px]`}>
    <div className="flex h-[74px] shrink-0 items-center justify-between px-2"><Brand/>{mobile && <button onClick={close} className="grid size-11 place-items-center" aria-label="Close navigation"><X size={20}/></button>}</div>
    <div className="mt-8 px-3 text-xs font-bold tracking-[.13em] text-muted uppercase">Workspace</div>
    <nav className="mt-3 grid gap-1" aria-label="Workspace">
      {nav.map(([Icon, label, to]) => <Link key={to} to={to} aria-current={active === label ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-[10px] px-3 text-sm font-bold transition ${active === label ? 'bg-[#eee7ff] text-[#6030ca]' : 'text-muted hover:bg-violet-50 hover:text-brand'}`}><Icon size={18} strokeWidth={1.9}/>{label}{active === label && <span className="ml-auto size-1.5 rounded-full bg-brand"/>}</Link>)}
    </nav>
    <div className="mt-auto pb-5">
      <div className="relative overflow-hidden rounded-xl border border-[#ece2fc] bg-linear-to-br from-[#f8f4ff] to-[#f4efff] p-3.5">
        <span className="absolute -right-5 -top-6 size-24 rounded-full border-[13px] border-violet-100/80" aria-hidden="true"/>
        <span className="relative grid size-8 place-items-center rounded-lg bg-[#e9ddff] text-brand"><Sparkles size={16}/></span>
        <p className="relative mt-2 text-sm font-extrabold">Make your next move</p>
        <p className="relative mt-1 text-sm leading-5 text-muted">See how your skills line up with real roles.</p>
        <Link to="/resume" className="relative mt-1.5 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-brand">Analyze resume <ArrowUpRight size={15}/></Link>
      </div>
      <Link to="/home" className="mt-3 flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-semibold text-muted hover:bg-violet-50"><CircleHelp size={17}/> About SkillGap AI</Link>
      <button onClick={reset} className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm font-semibold text-muted hover:bg-violet-50"><RotateCcw size={16}/> Reset demo profile</button>
    </div>
  </aside>
}

export default function Shell() {
  const [profile, setProfile] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem('skillgap-profile'))
      return Array.isArray(data?.skills) ? data : demo
    } catch { return demo }
  })
  const [menu, setMenu] = useState(false)
  const [notice, setNotice] = useState('')
  const location = useLocation()
  useEffect(() => {
    try { localStorage.setItem('skillgap-profile', JSON.stringify(profile)) } catch { /* private browser */ }
  }, [profile])
  useEffect(() => {
    setMenu(false)
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    else window.scrollTo(0, 0)
  }, [location])
  useEffect(() => {
    if (!menu) return
    const close = event => { if (event.key === 'Escape') { setMenu(false); document.getElementById('menu-trigger')?.focus() } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menu])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3000)
    return () => clearTimeout(timer)
  }, [notice])
  const active = nav.find(([, , url]) => url === location.pathname + location.hash)?.[1] || (location.pathname === '/' ? 'Overview' : 'Home')
  const reset = () => { setProfile(demo); setNotice('Demo profile restored.'); setMenu(false) }
  return <>
    <Sidebar active={active} reset={reset}/>
    {menu && <div className="lg:hidden"><button tabIndex={-1} onClick={() => setMenu(false)} aria-label="Dismiss navigation" className="fixed inset-0 z-20 bg-[#241538]/40"/><Sidebar active={active} reset={reset} mobile close={() => { setMenu(false); document.getElementById('menu-trigger')?.focus() }}/></div>}
    <div className="min-w-0 lg:pl-[236px]">
      <header className="flex h-[70px] items-center justify-between gap-3 border-b border-line bg-white/95 px-4 sm:px-7 lg:px-8 2xl:px-10">
        <div className="flex min-w-0 items-center gap-2.5 text-sm font-bold">
          <button id="menu-trigger" aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid size-11 shrink-0 place-items-center rounded-lg text-brand hover:bg-violet-50 lg:hidden"><Menu size={21}/></button>
          <span className="hidden text-muted sm:inline">Workspace</span><ChevronRight size={14} className="hidden shrink-0 text-muted sm:block"/><span className="truncate">{active}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4"><span className="inline-flex items-center gap-1.5 rounded-full border border-[#eaddff] bg-[#f7f0ff] px-2.5 py-1 text-xs font-bold text-[#6433b6]"><span className="size-1.5 rounded-full bg-[#8044e2]"/>{profile.demo ? 'Demo Mode' : 'Resume Profile'}</span><span className="grid size-9 place-items-center rounded-full bg-[#eae0ff] text-sm font-extrabold text-[#6133bc]" aria-label={profile.demo ? 'Demo user' : 'Your profile'}>{profile.demo ? 'DU' : 'YP'}</span></div>
      </header>
      <main className="mx-auto max-w-[1560px] px-4 py-6 sm:px-7 lg:px-8 lg:py-7 2xl:px-10"><Outlet context={{ profile, setProfile }}/></main>
    </div>
    {notice && <div role="status" className="fixed right-5 bottom-5 z-40 rounded-xl bg-[#2d1b4c] px-5 py-3 text-sm font-bold text-white shadow-lg">{notice}</div>}
  </>
}
