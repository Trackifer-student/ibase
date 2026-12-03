import test from 'node:test'
import assert from 'node:assert/strict'
import { accountingPlain, deferredRevenueTimeline, deferredRevenueChecks } from '../src/data/depth/accountingPlain.js'
import { accountingLessons } from '../src/data/modules/accounting.js'
import { isAnswered, isCorrect } from '../src/utils/quizBuilder.js'
import { lessonSignature, restoreLesson, writeDraft } from '../src/utils/activityDrafts.js'
test('every accounting lesson starts with its own plain explanation before advanced detail',()=>{
 assert.equal(Object.keys(accountingPlain).length,accountingLessons.length)
 for(const lesson of accountingLessons) {
  assert.equal(lesson.steps[1],accountingPlain[lesson.id],lesson.id)
  assert.equal(lesson.steps.filter(s=>s===accountingPlain[lesson.id]).length,1)
  assert.equal(lesson.steps.at(-1).type,'complete')
 }
})
test('deferred revenue checks distinguish cumulative earned revenue, remaining liability and zero new cash',()=>{
 const payment=1200,months=12,delivered=3,earned=payment/months*delivered
 assert.equal(deferredRevenueChecks[0].answer,earned)
 assert.equal(deferredRevenueChecks[1].answer,payment-earned)
 assert.ok(isAnswered({...deferredRevenueChecks[2],type:'number'},'0'))
 assert.ok(isCorrect({...deferredRevenueChecks[2],type:'number'},'0'))
 assert.ok(!isCorrect({...deferredRevenueChecks[0],type:'number'},'1200'))
 assert.ok(!isCorrect({...deferredRevenueChecks[1],type:'number'},'300'))
 const accrual=accountingLessons.find(l=>l.id==='cash-vs-accrual')
 const example=accrual.steps.find(s=>s.title==='A customer prepays $1,200 for a one-year subscription.')
 assert.ok(example.workedSteps.some(s=>s.text.includes('$0 revenue')))
})
test('plain introductions preserve previously unfinished accounting positions and answers',()=>{
 for(const lesson of accountingLessons) {
  const additions=new Set([accountingPlain[lesson.id],deferredRevenueTimeline,...deferredRevenueChecks])
  const previous={...lesson,steps:lesson.steps.filter(s=>!additions.has(s))}
  const memory=new Map(),storage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)}
  for(let index=0;index<previous.steps.length;index++) {
   writeDraft(`lesson:${lesson.id}`,{signature:lessonSignature(previous),step:index,number:'50',written:'Unfinished explanation'},storage)
   const restored=restoreLesson(lesson,storage)
   assert.equal(lesson.steps[restored.step],previous.steps[index],lesson.id)
   assert.equal(restored.written,'Unfinished explanation')
  }
 }
})
