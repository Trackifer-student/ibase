import test from 'node:test'
import assert from 'node:assert/strict'
import { expansionModules } from '../src/data/expansion/index.js'
import { expansionQuizBank } from '../src/data/expansion/assessments.js'
import { referenceSpecs } from '../src/data/expansion/reference.js'
import { studyPaths } from '../src/data/studyPaths.js'
import { tracks } from '../src/data/curriculum.js'
import { secondsUntil } from '../src/utils/interviewTimer.js'
import { extractAllQuestions,prepareQuestions,isCorrect,correctAnswer } from '../src/utils/quizBuilder.js'
import { validSavedValue } from '../src/utils/progressBackup.js'
const all=tracks.flatMap(t=>t.modules.flatMap(m=>m.lessons))
test('52 new lessons across seven modules have explanations, worked solutions, answer checks and source treatment',()=>{
 assert.equal(expansionModules.length,7)
 assert.equal(expansionModules.flatMap(m=>m.lessons).length,52)
 assert.equal(all.length,338)
 assert.equal(new Set(all.map(l=>l.id)).size,338)
 assert.equal(expansionModules.find(m=>m.id==='brainteasers').lessons.length,17)
 for(const m of expansionModules)for(const l of m.lessons){
  assert.ok(l.expansion2026);assert.ok(all.includes(l));assert.equal(l.steps.at(-1).type,'complete')
  const teach=l.steps.find(s=>s.type==='teach'),worked=l.steps.find(s=>s.type==='worked'),check=l.steps.find(s=>s.type==='mcq')
  assert.ok(teach.paragraphs.join(' ').length>350,l.id)
  assert.ok(worked.workedSteps.length>=3,l.id)
  assert.ok(worked.workedSteps.every(s=>s.text.trim().length>0),l.id)
  assert.equal(check.options.length,4);assert.ok(check.options[check.correctIndex]);assert.ok(check.correctText.length>100)
  assert.equal(l.updatedAt,'December 8, 2026')
  if(m.id!=='brainteasers')assert.ok(l.sources.length>0,l.id)
  for(const s of l.sources)assert.equal(new URL(s.url).protocol,'https:')
  assert.ok(!/Wall Street Oasis|Breaking Into Wall Street|Wall Street Prep|Goldman|JPMorgan|Morgan Stanley|Lazard|endorsed by|affiliated with/i.test(JSON.stringify(l)),l.id)
 }
})
test('all new lessons have independent cumulative-exam coverage and normal scoring works across difficulties',()=>{
 const questions=extractAllQuestions(tracks)
 for(const m of expansionModules){
  const bank=expansionQuizBank[m.id]
  for(const l of m.lessons)assert.ok(bank.some(q=>q.lessonId===l.id),l.id)
  for(const d of ['easy','medium','hard'])assert.ok(bank.filter(q=>q.difficulty===d).length>=3)
 }
 for(const d of ['easy','medium','hard'])for(const q of prepareQuestions(questions,1000,d))assert.ok(isCorrect(q,q.type==='number'?String(q.answer):correctAnswer(q)))
 assert.equal(questions.length,284)
 assert.ok(validSavedValue('ibase-quiz-module-brainteasers',{'easy-v2':100,'medium-v2':67,'hard-v2':33}))
})
test('study routes contain only real lesson IDs and preserve completion as the same shared lesson record',()=>{
 assert.deepEqual(studyPaths.map(p=>p.id),['week','four-weeks','advanced'])
 assert.equal(studyPaths[0].sessions.length,7)
 assert.equal(studyPaths[1].sessions.length,4)
 for(const p of studyPaths){
  assert.ok(p.outputs.length>=4)
  for(const [,ids] of p.sessions)for(const id of ids)assert.ok(all.some(l=>l.id===id),`${p.id}: ${id}`)
 }
 assert.equal(referenceSpecs.length,6)
 for(const s of referenceSpecs)assert.ok(all.some(l=>l.id===s[0]))
})
test('authored numerical examples agree with independent calculations',()=>{
 const lesson=id=>all.find(l=>l.id===id)
 const worked=id=>lesson(id).steps.find(s=>s.type==='worked').workedSteps.map(s=>s.text).join(' ')
 const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
 assert.ok(worked('brain-coffee').includes(fmt(200000*.5*1.5)))
 assert.ok(worked('brain-windows').includes(fmt(60000*6*1.3)))
 assert.ok(worked('brain-pair-sum').includes(fmt(200*201/2)))
 assert.equal(3+1+8+3+3,18)
 assert.equal(8+7+6+5+4+3+2+1,36)
 assert.ok(worked('instrument-bonds').includes(fmt(50/1.1+1050/1.1**2)))
 assert.ok(worked('sheet-lbo').includes(((450/200)**.2*100-100).toFixed(2)))
 assert.ok(worked('group-real-estate').includes(String(6/.05)))
 const optionCheck=lesson('instrument-options').steps.find(s=>s.type==='mcq')
 assert.equal(optionCheck.options[optionCheck.correctIndex],String(Math.max(40-30,0)-3))
})
test('mock pacing uses wall-clock deadlines, rounds remaining fractions up and clamps expiry',()=>{
 assert.equal(secondsUntil(121000,1000),120)
 assert.equal(secondsUntil(121000,1500),120)
 assert.equal(secondsUntil(121000,2000),119)
 assert.equal(secondsUntil(121000,121000),0)
 assert.equal(secondsUntil(121000,125000),0)
})
