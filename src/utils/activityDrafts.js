import { progressStorage } from './progressStorage.js'
export const DRAFT_KEY = 'ibase-activity-drafts'
export function readDraft(id, storage = progressStorage) {
  try { const entry = JSON.parse(JSON.parse(storage.getItem(DRAFT_KEY) || '{}')[id] || 'null'); return entry?.payload || null } catch { return null }
}
export function writeDraft(id, payload, storage = progressStorage, now = Date.now()) {
  let drafts
  try { drafts = JSON.parse(storage.getItem(DRAFT_KEY) || '{}') } catch { drafts = {} }
  if (!drafts || typeof drafts !== 'object' || Array.isArray(drafts)) drafts = {}
  drafts[id] = JSON.stringify({ updatedAt: now, payload })
  storage.setItem(DRAFT_KEY, JSON.stringify(drafts))
}
export function lessonSignature(lesson) {
  return JSON.stringify(lesson.steps.map(s => [s.type, s.title, s.options, s.answer, s.correctIndex]))
}
export function restoreLesson(lesson, storage = progressStorage) {
  const draft = lesson && readDraft(`lesson:${lesson.id}`, storage)
  const empty = { step: 0, selected: null, short: '', number: '', written: '' }
  if (!draft || !Number.isInteger(draft.step) || draft.step < 0) return empty
  let step = draft.step
  if (draft.signature !== lessonSignature(lesson)) {
    // Preserve a current unchanged step only when the previous sequence survives
    // completely and in order. Edited/removed assessments deliberately reset.
    try {
      const previous = JSON.parse(draft.signature), current = JSON.parse(lessonSignature(lesson))
      if (!Array.isArray(previous) || !previous.length || previous.length >= current.length || previous.at(-1)?.[0] !== 'complete' || current.at(-1)?.[0] !== 'complete' || step >= previous.length) return empty
      const positions = []; let cursor = 0
      for (const old of previous) {
        while (cursor < current.length && JSON.stringify(current[cursor]) !== JSON.stringify(old)) cursor++
        if (cursor === current.length) return empty
        positions.push(cursor++)
      }
      step = positions[step]
    } catch { return empty }
  }
  if (step >= lesson.steps.length) return empty
  return { step, selected: Number.isInteger(draft.selected) ? draft.selected : null,
    short: typeof draft.short === 'string' ? draft.short : '', number: typeof draft.number === 'string' ? draft.number : '', written: typeof draft.written === 'string' ? draft.written : '' }
}
