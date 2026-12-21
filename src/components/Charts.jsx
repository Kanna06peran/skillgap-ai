import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { groups } from '../data/careers'

export const panel = 'min-w-0 rounded-2xl border border-line bg-white shadow-[0_3px_12px_#24124505]'
const tooltip = { borderRadius: 12, borderColor: '#eae6f0', fontSize: 14 }
const bars = ['#7644e3', '#9d78ee', '#bea7f6']
export function MatchChart({ matches }) {
  const data = matches.slice(0, 3)
  return <div role="img" aria-label={data.map(role => `${role.name}: ${role.score}%`).join(', ')} className="grid grid-cols-[minmax(78px,126px)_minmax(0,1fr)] gap-2 sm:gap-3">
    <div className="grid h-[174px] grid-rows-3 pb-[15px] pt-[5px]">{data.map(role => <span key={role.name} className="flex items-center text-xs font-bold leading-tight text-muted sm:text-sm">{role.name}</span>)}</div>
    <div className="h-[174px] min-w-0"><ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 5, bottom: 0, left: 0, right: 11 }}>
        <CartesianGrid horizontal={false} stroke="#ede8f6" strokeDasharray="3 4"/>
        <XAxis type="number" domain={[0, 100]} ticks={[0,25,50,75,100]} tickFormatter={n => `${n}%`} tick={{ fill: '#615a71', fontSize: 12 }} axisLine={false} tickLine={false} height={23}/>
        <YAxis type="category" dataKey="name" hide/>
        <Tooltip cursor={{ fill: '#f5efff' }} contentStyle={tooltip} formatter={n => [`${n}%`, 'Role match']}/>
        <Bar dataKey="score" barSize={25} radius={[0,6,6,0]} isAnimationActive={false}>{data.map((role, i) => <Cell key={role.name} fill={bars[i]}/>)}</Bar>
      </BarChart>
    </ResponsiveContainer></div>
  </div>
}
export function Distribution({ skills }) {
  const data = groups.map(([name,color,items]) => ({ name,color,value: items.split('|').filter(s => skills.includes(s)).length })).filter(group => group.value)
  if (!data.length) return <div className="grid h-[174px] place-items-center rounded-xl bg-canvas px-4 text-center text-sm text-muted">No catalog skills detected yet.</div>
  return <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:flex-nowrap lg:justify-start" role="img" aria-label={data.map(group => `${group.name}: ${group.value}`).join(', ')}>
    <div className="relative h-[170px] w-[162px] shrink-0">
      <ResponsiveContainer width="100%" height="100%"><PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={49} outerRadius={73} paddingAngle={3} cornerRadius={5} stroke="none" isAnimationActive={false}>{data.map(group => <Cell key={group.name} fill={group.color}/>)}</Pie>
        <Tooltip contentStyle={tooltip}/>
      </PieChart></ResponsiveContainer>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-content-center text-center"><span className="font-display text-[30px] leading-tight font-extrabold">{skills.length}</span><span className="text-xs font-semibold text-muted">Total skills</span></div>
    </div>
    <ul className="min-w-0 flex-1 space-y-2.5">{data.map(group => <li key={group.name} className="flex items-center gap-2 text-sm font-semibold text-muted"><span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: group.color }}/><span>{group.name}</span><span className="ml-auto pl-2 font-bold text-ink">{group.value}</span></li>)}</ul>
  </div>
}
