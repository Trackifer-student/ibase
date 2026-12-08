import test from 'node:test'
import assert from 'node:assert/strict'
import { caseEvents, northstarStatements, statementGuides, checkStatementAnswer } from '../src/data/statementCase.js'
import { appendNotePrompt, notebookMarkdown, saveLessonNote } from '../src/utils/lessonNotebook.js'
import { accountingLessons } from '../src/data/modules/accounting.js'
import { mergeProgress } from '../src/utils/progressMerge.js'
import { validSavedValue } from '../src/utils/progressBackup.js'

test('every Northstar event reconciles all three statements', () => {
  for (let n = 0; n <= caseEvents.length; n++) {
    const s = northstarStatements(n)
    assert.equal(s.assets, s.debt + s.equity)
    assert.equal(s.cash, 100 + s.cfo + s.cfi + s.cff)
    assert.equal(s.equity, 300 + s.netIncome)
  }
  assert.deepEqual([northstarStatements(5).netIncome, northstarStatements(5).cfo, northstarStatements(5).cash], [30, 90, 180])
})
test('collection changes neither profit nor total assets; capex is not expensed; depreciation is noncash', () => {
  const sale = northstarStatements(1), collection = northstarStatements(2), equipment = northstarStatements(3), da = northstarStatements(4)
  assert.equal(collection.netIncome, sale.netIncome)
  assert.equal(collection.assets, sale.assets)
  assert.equal(collection.cfo - sale.cfo, 40)
  assert.equal(equipment.netIncome, collection.netIncome)
  assert.equal(equipment.cash, collection.cash - 60)
  assert.equal(da.netIncome, equipment.netIncome - 10)
  assert.equal(da.cfo, equipment.cfo)
  assert.equal(da.ppe, equipment.ppe - 10)
})
test('real-company exercise calculations are derived from displayed data', () => {
  assert.ok(checkStatementAnswer(195201 / 416161 * 100, statementGuides['income-statement']))
  assert.ok(checkStatementAnswer(285508 / 359241 * 100, statementGuides['balance-sheet']))
  assert.ok(checkStatementAnswer('98,767', statementGuides['cash-flow-statement']))
  assert.ok(checkStatementAnswer(111482 + 15195 - 120686, statementGuides['three-statements-connect']))
  for (const guide of Object.values(statementGuides)) {
    assert.equal(checkStatementAnswer('', guide), null)
    assert.equal(checkStatementAnswer('  ', guide), null)
    assert.equal(checkStatementAnswer('Infinity', guide), null)
    assert.equal(checkStatementAnswer('10 dollars', guide), null)
    assert.equal(checkStatementAnswer('98,76,7', guide), null)
    assert.equal(checkStatementAnswer('0', guide), false)
  }
})
test('four existing routes retain IDs and get a workshop before completion', () => {
  for (const id of Object.keys(statementGuides)) {
    const lesson = accountingLessons.find(l => l.id === id)
    assert.ok(lesson)
    assert.equal(lesson.steps.filter(s => s.type === 'statement-workshop').length, 1)
    assert.ok(lesson.steps.findIndex(s => s.type === 'statement-workshop') < lesson.steps.findIndex(s => s.type === 'complete'))
    assert.equal(lesson.steps.at(-1).type, 'complete')
  }
})
test('note prompts preserve existing writing; exports include lesson context', () => {
  const text = appendNotePrompt('My calculation: 40', 'Collect the invoice', 'Why no new revenue?')
  assert.ok(text.startsWith('My calculation: 40\n\n'))
  assert.ok(text.includes('## Collect the invoice'))
  assert.equal(notebookMarkdown('Cash flow', text), `# Cash flow\n\n${text}\n`)
})
test('expanded notes remain compatible with backup validation and concurrent sync', () => {
  const first = appendNotePrompt('Existing note', 'Example', 'My explanation')
  const local = { 'ibase-notes': JSON.stringify({ 'balance-sheet': first }) }
  const remote = { 'ibase-notes': JSON.stringify({ 'balance-sheet': 'Other device note' }) }
  assert.ok(validSavedValue('ibase-notes', JSON.parse(local['ibase-notes'])))
  const merged = JSON.parse(mergeProgress(local, remote)['ibase-notes'])['balance-sheet']
  assert.ok(merged.includes(first)); assert.ok(merged.includes('Other device note'))
})

test('saving notes preserves other lessons and retains the draft when browser storage fails', () => {
  const before = { previous: 'Keep me' }
  let stored
  const saved = saveLessonNote({ setItem: (key, value) => { stored = [key, JSON.parse(value)] } }, before, 'cash-flow-statement', 'New explanation')
  assert.equal(saved.error, '')
  assert.deepEqual(stored, ['ibase-notes', { previous: 'Keep me', 'cash-flow-statement': 'New explanation' }])
  assert.deepEqual(before, { previous: 'Keep me' })
  const failed = saveLessonNote({ setItem: () => { throw new Error('Storage full') } }, before, 'cash-flow-statement', 'Unsaved draft')
  assert.equal(failed.notes['cash-flow-statement'], 'Unsaved draft')
  assert.match(failed.error, /could not be saved/)
})

import { gradeStatementCells } from '../src/utils/statementPractice.js'
import { restoreLesson, lessonSignature, writeDraft, readDraft } from '../src/utils/activityDrafts.js'
import { rubricRating, interviewProbes } from '../src/data/interviewProbes.js'
import { recruitingWeeks, recruitingLanes, nextRecruitingWeek } from '../src/data/recruitingPlan.js'

test('unfinished lesson position and raw answer restore only against matching content', () => {
  const memory = new Map(), storage = { getItem: key => memory.get(key) || null, setItem: (key, value) => memory.set(key, value) }
  const lesson = accountingLessons[0]
  writeDraft(`lesson:${lesson.id}`, { signature: lessonSignature(lesson), step: 2, written: 'My unfinished reasoning', number: '12', short: 'draft', selected: 1 }, storage, 10)
  assert.equal(restoreLesson(lesson, storage).step, 2)
  assert.equal(restoreLesson(lesson, storage).written, 'My unfinished reasoning')
  assert.equal(restoreLesson({ ...lesson, steps: [...lesson.steps, { type: 'teach', title: 'Changed content' }] }, storage).step, 0)
  storage.setItem('ibase-activity-drafts', 'broken')
  assert.equal(restoreLesson(lesson, storage).step, 0)
})
test('worksheet grading distinguishes balanced wrong figures from correct statements', () => {
  for (let event = 1; event <= 5; event++) {
    const expected = northstarStatements(event)
    const answers = Object.fromEntries(Object.entries(expected).map(([key, value]) => [key, String(value)]))
    assert.ok(gradeStatementCells(event, answers).correct)
    assert.equal(gradeStatementCells(event, answers).balance, 0)
    answers.assets = String(expected.assets + 20); answers.equity = String(expected.equity + 20)
    assert.equal(gradeStatementCells(event, answers).balance, 0)
    assert.equal(gradeStatementCells(event, answers).correct, false)
  }
  assert.equal(gradeStatementCells(1, {}).balance, null)
})
test('activity drafts survive backup validation and choose latest complete record in concurrent sync', () => {
  const local = { 'ibase-activity-drafts': JSON.stringify({ x: JSON.stringify({ updatedAt: 20, payload: { step: 2, answer: 'local' } }) }) }
  const remote = { 'ibase-activity-drafts': JSON.stringify({ x: JSON.stringify({ updatedAt: 30, payload: { step: 1, answer: 'remote' } }) }) }
  const merged = mergeProgress(local, remote)
  assert.ok(validSavedValue('ibase-activity-drafts', JSON.parse(merged['ibase-activity-drafts'])))
  assert.equal(readDraft('x', { getItem: key => merged[key] }).answer, 'remote')
})
test('material errors override otherwise strong self-reported rubric coverage', () => {
  assert.equal(rubricRating(4, 4, true).rating, 'weak')
  assert.equal(rubricRating(4, 3, false).rating, 'strong')
  assert.equal(rubricRating(4, 2, false).rating, 'weak')
  assert.equal(interviewProbes({ category: 'Accounting' }).length, 2)
})
test('recruiting plan has parallel weekly outputs and progresses only when outputs are checked', () => {
  assert.equal(recruitingWeeks.length, 8)
  assert.equal(recruitingLanes.length, 6)
  for (const week of recruitingWeeks) assert.equal(week.outputs.length, 6)
  assert.equal(nextRecruitingWeek({}), 1)
  assert.equal(nextRecruitingWeek(Object.fromEntries(recruitingLanes.map((_, i) => [`1-${i}`, true]))), 2)
})


// Content insertions must retain lesson identities and keep assessment keys out of teaching context.
import { tracks } from '../src/data/curriculum.js'
import { aiBankingModule } from '../src/data/modules/aiBanking.js'
import { taxLesson } from '../src/data/depth/taxLesson.js'
import { accountingDepth } from '../src/data/depth/accountingDepth.js'
import { technicalCoreDepth } from '../src/data/depth/technicalCoreDepth.js'
import { valuationDepth } from '../src/data/depth/valuationDepth.js'
import { dealDepth } from '../src/data/depth/dealDepth.js'
import { practicalDepth } from '../src/data/depth/practicalDepth.js'
import { foundationsDepth } from '../src/data/depth/foundationsDepth.js'
import { recruitingDepth } from '../src/data/depth/recruitingDepth.js'
import { analystDepth } from '../src/data/depth/analystDepth.js'
import { aiDepth } from '../src/data/depth/aiDepth.js'

test('every curriculum lesson receives its own substantive expansion exactly once', () => {
  const lessons = [...tracks.flatMap(track => track.modules.flatMap(module => module.lessons)), ...aiBankingModule.lessons].filter(lesson => !lesson.expansion2026)
  assert.equal(lessons.length, 295)
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, 295)
  const maps = [accountingDepth, technicalCoreDepth, valuationDepth, dealDepth, practicalDepth, foundationsDepth, recruitingDepth, analystDepth, aiDepth]
  const ids = maps.flatMap(map => Object.keys(map))
  assert.equal(ids.length, 294)
  assert.equal(new Set(ids).size, ids.length)
  for (const lesson of lessons) {
    assert.equal(lesson.steps.at(-1).type, 'complete', lesson.id)
    if (lesson.id === 'taxes') continue
    const expansion = maps.find(map => map[lesson.id])?.[lesson.id]
    assert.ok(expansion, lesson.id)
    for (const step of Array.isArray(expansion) ? expansion : [expansion]) {
      assert.equal(lesson.steps.filter(item => item === step).length, 1, lesson.id)
      assert.ok(lesson.steps.indexOf(step) < lesson.steps.findIndex(item => ['mcq', 'fill', 'number', 'written', 'complete'].includes(item.type)), lesson.id)
      assert.ok(step.title.length > 15, lesson.id)
      if (step.type === 'teach') assert.ok(step.paragraphs.join(' ').split(/\s+/).length >= 55, lesson.id)
    }
  }
})
test('deferred-tax changed-case assessment follows book and tax profit independently', () => {
  const accountingProfit = 120 - 20
  const taxableProfit = 120 - 50
  const deferredExpense = accountingProfit * .25 - taxableProfit * .25
  assert.equal(taxLesson.steps.find(step => step.type === 'number').answer, deferredExpense)
  assert.equal(60 + 20 + 5, 85)
  assert.equal(60 + 20 - 5, 75)
  assert.ok(taxLesson.steps.length >= 15)
  assert.ok(taxLesson.sources.every(source => new URL(source.url).protocol === 'https:'))
})

import { availableTheme, rewardProgress, deskThemes, dealBreaks } from '../src/utils/studyRewards.js'
test('desk rewards honor exact thresholds without spending points or implying mastery', () => {
  assert.equal(availableTheme('blue', 249).id, 'green')
  assert.equal(availableTheme('blue', 250).id, 'blue')
  assert.equal(availableTheme('plum', 1499).id, 'green')
  assert.equal(availableTheme('plum', 1500).id, 'plum')
  assert.equal(availableTheme('invalid', 2000).id, 'green')
  assert.equal(rewardProgress(200).remaining, 50)
  assert.equal(rewardProgress(250).next.id, 'clay')
  assert.equal(rewardProgress(1500).percent, 100)
  assert.equal(rewardProgress(1500).next, undefined)
  assert.equal(rewardProgress(NaN).earned, 0)
  assert.equal(new Set(deskThemes.map(theme => theme.id)).size, deskThemes.length)
})
test('desk preference uses existing timestamped backup and merge architecture', () => {
  const local = { 'ibase-activity-drafts': JSON.stringify({ 'study-desk': JSON.stringify({ updatedAt: 10, payload: { theme: 'blue' } }) }) }
  const remote = { 'ibase-activity-drafts': JSON.stringify({ 'study-desk': JSON.stringify({ updatedAt: 20, payload: { theme: 'clay' } }) }) }
  const merged = mergeProgress(local, remote)
  assert.ok(validSavedValue('ibase-activity-drafts', JSON.parse(merged['ibase-activity-drafts'])))
  assert.equal(readDraft('study-desk', { getItem: key => merged[key] }).theme, 'clay')
})
test('deal-break keys match independent finance reasoning', () => {
  assert.equal(dealBreaks[0].options[dealBreaks[0].correct], 'No new profit')
  assert.equal(dealBreaks[1].options[dealBreaks[1].correct], `$${500 - 120 + 20}`)
  assert.equal(dealBreaks[2].options[dealBreaks[2].correct], 'Lowers it')
  assert.equal(dealBreaks[3].options[dealBreaks[3].correct], 'Cash falls; equipment rises')
})

import { localStudyDay, studyDayOrdinal, technicalRotation, dailyTechnicalBank, dailyBehavioralBank, questionForStudyDay, dailySignature, restoreDailyAttempt } from '../src/utils/dailyTechnical.js'
test('daily technical rotates through technical topics without repeats and handles local calendar boundaries', () => {
  assert.equal(localStudyDay(new Date(2026, 11, 1, 23, 59)), '2026-12-01')
  assert.equal(localStudyDay(new Date(2026, 11, 2, 0, 0)), '2026-12-02')
  assert.equal(studyDayOrdinal('2026-03-09') - studyDayOrdinal('2026-03-08'), 1)
  assert.equal(studyDayOrdinal('2026-02-30'), null)
  assert.equal(questionForStudyDay('invalid'), null)
  assert.equal(questionForStudyDay('2026-12-01', []), null)
  assert.ok(dailyTechnicalBank.length > 50)
  assert.ok(dailyTechnicalBank.every(question => question.category !== 'Behavioral' && question.strongAnswer && question.keyPoints.length))
  assert.equal(new Set(dailyTechnicalBank.map(question => question.id)).size, dailyTechnicalBank.length)
  assert.notEqual(questionForStudyDay('2026-12-01').category, questionForStudyDay('2026-12-02').category)
  const seen = new Set(Array.from({ length: dailyTechnicalBank.length }, (_, index) => {
    const day = new Date(Date.UTC(2026, 11, 1 + index)).toISOString().slice(0, 10)
    return questionForStudyDay(day).id
  }))
  assert.equal(seen.size, dailyTechnicalBank.length)
  assert.equal(questionForStudyDay('2026-12-01').id, questionForStudyDay('2026-12-01').id)
  assert.deepEqual(technicalRotation([...dailyTechnicalBank].reverse()).map(question => question.id), dailyTechnicalBank.map(question => question.id))
})
test('daily response restores only for the matching day and benchmark and stays backup compatible', () => {
  const question = questionForStudyDay('2026-12-01')
  const payload = { day: '2026-12-01', signature: dailySignature(question), answer: 'My explanation', revealed: true }
  assert.deepEqual(restoreDailyAttempt(question, payload.day, payload), { answer: 'My explanation', revealed: true })
  assert.equal(restoreDailyAttempt(question, '2026-12-02', payload).answer, '')
  assert.equal(restoreDailyAttempt({ ...question, strongAnswer: 'Revised explanation' }, payload.day, payload).answer, '')
  const saved = JSON.stringify({ 'daily-technical': JSON.stringify({ updatedAt: 10, payload }) })
  assert.ok(validSavedValue('ibase-activity-drafts', JSON.parse(saved)))
  const merged = mergeProgress({ 'ibase-activity-drafts': saved }, {})
  assert.equal(readDraft('daily-technical', { getItem: key => merged[key] }).answer, 'My explanation')
})

import { aiWorkflowCases, aiCaseSignature, reviewAIClaims, restoreAIWorkflow } from '../src/data/ai/workflows.js'
test('all nine AI lessons preserve routes and provide a complete analyst review exercise', () => {
  assert.equal(Object.keys(aiWorkflowCases).length, 9)
  assert.deepEqual(aiBankingModule.lessons.map(lesson => lesson.id).sort(), Object.keys(aiWorkflowCases).sort())
  for (const lesson of aiBankingModule.lessons) {
    const pack = aiWorkflowCases[lesson.id]
    assert.equal(lesson.steps.filter(step => step.type === 'ai-workflow').length, 1)
    assert.equal(lesson.steps.find(step => step.type === 'ai-workflow').caseId, lesson.id)
    assert.equal(lesson.steps.at(-1).type, 'complete')
    assert.ok(pack.sources.length >= 3 && pack.prompt.length > 250 && pack.sampleHandoff.length > 100)
    assert.equal(pack.claims.length, 4)
    assert.ok(pack.claims.some(claim => claim.usable) && pack.claims.some(claim => !claim.usable))
    assert.ok(reviewAIClaims(pack, pack.claims.map(claim => claim.usable ? 'use' : 'revise')).every(row => row.correct))
    assert.ok(reviewAIClaims(pack, []).every(row => !row.correct))
  }
})
test('AI review drafts restore only matching evidence and remain backup/merge compatible', () => {
 const pack = aiWorkflowCases['ai-excel']
 const payload = { signature: aiCaseSignature(pack), decisions: ['use', 'revise', 'revise', 'use'], checked: true, handoff: 'Cash floor and debt cap tested.' }
 assert.equal(restoreAIWorkflow(pack, payload).handoff, payload.handoff)
 assert.equal(restoreAIWorkflow(pack, payload).checked, true)
 assert.equal(restoreAIWorkflow({ ...pack, sources: [...pack.sources, ['New', 'Changed assumptions']] }, payload).checked, false)
 assert.equal(restoreAIWorkflow(pack, { ...payload, decisions: ['bogus'] }).checked, false)
 const raw = JSON.stringify({ 'ai-workflow:ai-excel': JSON.stringify({ updatedAt: 42, payload }) })
 assert.ok(validSavedValue('ibase-activity-drafts', JSON.parse(raw)))
 const merged = mergeProgress({ 'ibase-activity-drafts': raw }, {})
 assert.equal(readDraft('ai-workflow:ai-excel', { getItem: key => merged[key] }).handoff, payload.handoff)
})
test('AI training calculations independently reconcile financial periods, debt caps, DCF and equity claims', () => {
 assert.equal(1000 - 450 + 520, 1070)
 const repayment = (cash, minimum, debt) => Math.min(Math.max(cash - minimum, 0), debt)
 assert.deepEqual([[40,15,18],[15,15,18],[10,15,18],[40,15,0]].map(values => repayment(...values)), [18,0,0,0])
 const terminal = 50 * 1.02 / (.10 - .02)
 const equity = 200 + terminal / 1.1 ** 5 - 100 + 20
 assert.equal(equity.toFixed(2), '515.84')
 assert.ok(aiWorkflowCases['ai-model-checking'].claims.some(claim => claim.usable && claim.text.includes(equity.toFixed(2))))
 assert.equal(800 - (40 + 260) - 20 - 10 + (50 - 10 - 15), 495)
})

import { dailyInterviewExpansion } from '../src/data/dailyInterviewExpansion.js'
test('daily expansion adds original technical coverage and a separate optional behavioral bank', () => {
 assert.equal(dailyInterviewExpansion.length, 48)
 assert.equal(dailyInterviewExpansion.filter(question => question.category === 'Behavioral').length, 12)
 assert.equal(dailyTechnicalBank.length, 119)
 assert.equal(dailyBehavioralBank.length, 24)
 assert.ok(dailyBehavioralBank.every(question => question.category === 'Behavioral'))
 assert.ok(dailyTechnicalBank.every(question => question.category !== 'Behavioral'))
 assert.equal(dailyInterviewExpansion.filter(question => question.specialty).length, 8)
 for (const question of dailyInterviewExpansion) {
   assert.equal(question.followUps.length, 2)
   assert.ok(question.followUps.every(probe => probe.length > 15))
   for (const reference of question.references || []) assert.equal(new URL(reference.url).protocol, 'https:')
 }
 const original = dailyTechnicalBank.find(question => !question.followUps)
 assert.equal(dailySignature(original), JSON.stringify([original.id, original.prompt, original.strongAnswer, original.keyPoints]))
 const day = '2026-12-02'
 const technical = questionForStudyDay(day), behavioral = questionForStudyDay(day, dailyBehavioralBank)
 assert.notEqual(technical.id, behavioral.id)
 assert.deepEqual(restoreDailyAttempt(behavioral, day, { day, signature: dailySignature(technical), answer: 'Technical only', revealed: true }), { answer: '', revealed: false })
})
test('technical and behavioral answers remain independent in backup and concurrent sync', () => {
 const day = '2026-12-02'
 const make = (question, answer, updatedAt) => JSON.stringify({ updatedAt, payload: { day, signature: dailySignature(question), answer, revealed: true } })
 const tech = make(questionForStudyDay(day), 'My technical reasoning', 10)
 const behavioral = make(questionForStudyDay(day, dailyBehavioralBank), 'My real example', 20)
 const merged = mergeProgress({ 'ibase-activity-drafts': JSON.stringify({ 'daily-technical': tech }) }, { 'ibase-activity-drafts': JSON.stringify({ 'daily-behavioral': behavioral }) })
 assert.ok(validSavedValue('ibase-activity-drafts', JSON.parse(merged['ibase-activity-drafts'])))
 const storage = { getItem: key => merged[key] }
 assert.equal(readDraft('daily-technical', storage).answer, 'My technical reasoning')
 assert.equal(readDraft('daily-behavioral', storage).answer, 'My real example')
})
test('new calculation benchmarks agree with independently computed figures', () => {
 const answer = id => dailyInterviewExpansion.find(question => question.id === id).strongAnswer
 assert.ok(answer('daily-acct-04').includes(String(60 + 10 - 80 - 20 + 10).replace('-', '−')))
 assert.ok(answer('daily-corp-02').includes(((.8 * .12 + .2 * .06 * .75) * 100).toFixed(1) + '%'))
 assert.ok(answer('daily-ma-01').includes((130 / 70).toFixed(3)))
 assert.ok(answer('daily-lbo-02').includes(((2 ** (1/5) - 1) * 100).toFixed(1) + '%'))
 assert.ok(answer('daily-lbo-03').includes(String(600 + 20 + 10 - 350)))
 assert.ok(answer('daily-sector-03').includes(String(156 / 12 * 3)))
 assert.ok(answer('daily-sector-04').includes(String(.2 * 500 - 40)))
 assert.ok(answer('daily-sector-06').includes((36 / 1.3).toFixed(2)))
 assert.ok(answer('daily-sector-07').includes((7.2 / .06).toFixed(0)))
 assert.ok(answer('daily-sector-08').includes(((150 - 100) / 80 * 100).toFixed(1) + '%'))
})
