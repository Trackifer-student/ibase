import { interviewQuestions } from '../data/interviewQuestions.js'
const categories = new Set(['Accounting', 'Corporate Finance', 'Valuation', 'DCF', 'M&A', 'LBO', 'Markets'])
export function localStudyDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
export function studyDayOrdinal(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return null
  const [year, month, date] = day.split('-').map(Number)
  const time = Date.UTC(year, month - 1, date), check = new Date(time)
  return check.getUTCFullYear() === year && check.getUTCMonth() === month - 1 && check.getUTCDate() === date ? time / 86400000 : null
}
// Interleave topics so the daily sequence does not become a long accounting-only run.
export function technicalRotation(questions = interviewQuestions) {
  const groups = [...categories].map(category => questions.filter(question => question.category === category).sort((a, b) => Number(a.id.startsWith('daily-')) - Number(b.id.startsWith('daily-')) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)))
  return Array.from({ length: Math.max(0, ...groups.map(group => group.length)) }, (_, index) => groups.flatMap(group => group[index] ? [group[index]] : [])).flat()
}
export const dailyTechnicalBank = technicalRotation()
export const dailyBehavioralBank = interviewQuestions.filter(question => question.category === 'Behavioral').sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
export function questionForStudyDay(day, bank = dailyTechnicalBank) {
  const ordinal = studyDayOrdinal(day)
  if (ordinal === null || !bank.length) return null
  const offset = ordinal - studyDayOrdinal('2026-12-01')
  return bank[((offset % bank.length) + bank.length) % bank.length]
}
export const dailySignature = question => JSON.stringify([question.id, question.prompt, question.strongAnswer, question.keyPoints, ...(question.followUps ? [question.followUps] : [])])
export function restoreDailyAttempt(question, day, draft) {
  if (!draft || draft.day !== day || draft.signature !== dailySignature(question)) return { answer: '', revealed: false }
  return { answer: typeof draft.answer === 'string' ? draft.answer.slice(0, 6000) : '', revealed: draft.revealed === true }
}
