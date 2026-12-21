import { allSkills, roles } from '../data/careers'

const aliases = { JavaScript: ['JS', 'ECMAScript'], TypeScript: ['TS'], 'Node.js': ['NodeJS', 'Node JS'], React: ['React.js', 'ReactJS'], 'Express.js': ['ExpressJS', 'Express JS'], AWS: ['Amazon Web Services'], 'Power BI': ['PowerBI'], 'REST APIs': ['REST API', 'RESTful APIs', 'RESTful API'], 'Google Cloud': ['GCP'] }
const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')
export function detect(text) {
  return allSkills.filter(skill => [skill, ...(aliases[skill] || [])].some(name =>
    new RegExp(`(?:^|[^\\w])${escape(name)}(?!\\w)`, 'i').test(text)))
}
export function match(skills, sample = false) {
  const known = new Set(skills)
  return roles.map((role, i) => {
    const missing = role.required.filter(skill => !known.has(skill))
    const score = sample && i < 3 ? [85, 70, 55][i] : Math.round(100 * (role.required.length - missing.length) / role.required.length)
    return { ...role, score, missing }
  }).sort((a, b) => b.score - a.score)
}
export const money = (role, location = 'National', experience = 'Role default') => {
  const factor = ({ National: 1, 'High-cost metro': 1.22, 'Lower-cost metro': .88 })[location] * ({ 'Role default': 1, 'Entry level': .84, 'Mid level': 1, Senior: 1.23 })[experience]
  return `$${Math.round(role.low * factor)}k–$${Math.round(role.high * factor)}k`
}
