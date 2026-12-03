import test from 'node:test'
import assert from 'node:assert/strict'
import { advancedAssessments, advancedQuestion, dcfChallengeCase, acquisitionChallengeCase, lboChallengeCase } from '../src/data/advancedAssessments.js'
import { interviewFollowUps, interviewProbeGuides } from '../src/data/interviewFollowUps.js'
import { interviewQuestions } from '../src/data/interviewQuestions.js'
import { interviewRating } from '../src/data/interviewProbes.js'
import { tracks } from '../src/data/curriculum.js'
import { prepareQuestions, extractModuleQuestions, isCorrect } from '../src/utils/quizBuilder.js'
const near=(a,b)=>assert.ok(Math.abs(a-b)<.011,`${a} / ${b}`)
const modules=tracks.flatMap(t=>t.modules)
test('all six DCF case variants agree with an independent two-year cash-flow and valuation calculation',()=>{
 for(let i=0;i<6;i++) {
  const revenue=900+40*i,release=12+2*i,debt=220+10*i
  const calc=(growth,margin)=>{
   const sales1=revenue*(1+growth),sales2=sales1*(1+growth)
   const fcf1=sales1*margin*.75+sales1*.04-sales1*.07-(sales1-revenue)*.2
   const fcf2=sales2*margin*.75+sales2*.04-sales2*.07-(sales2-sales1)*.2
   const terminal=fcf2*1.025/.075
   const equity=fcf1/1.1+(fcf2+release+terminal)/1.1**2-debt+35
   return {sales1,fcf1,terminal,equity}
  }
  const base=calc(.10,.16),stress=calc(.04,.12)
  near(advancedQuestion('dcf-cash',i).answer,base.fcf1)
  near(advancedQuestion('dcf-collection',i).answer,base.fcf1-base.sales1/365*5)
  near(advancedQuestion('dcf-terminal',i).answer,base.terminal)
  near(advancedQuestion('dcf-equity',i).answer,base.equity)
  near(advancedQuestion('dcf-pressure',i).answer,stress.equity/50)
  assert.ok(!isCorrect(advancedQuestion('dcf-equity',i),String(base.equity+release/1.1**2)))
  assert.ok(!isCorrect(advancedQuestion('dcf-terminal',i),String((dcfChallengeCase(i).years[1].fcf+release)*1.025/.075)))
 }
})
test('mixed acquisition funding and LBO uses affect their independent answer keys',()=>{
 for(let i=0;i<6;i++) {
  const a=acquisitionChallengeCase(i),price=360+30*i,interest=price*.6*.08,shares=50+price*.4/20
  const ni=118+(12-interest-5)*.75
  near(advancedQuestion('ma-eps',i).answer,ni/shares)
  near(advancedQuestion('ma-breakeven',i).answer,(2*shares-118)/.75+interest+5)
  near(a.combined,ni)
  const l=lboChallengeCase(i),equity=(800+50*i)+20+30-500
  near(advancedQuestion('lbo-funding',i).answer,equity)
  near(advancedQuestion('lbo-return',i).answer,((750/equity)**.2-1)*100)
  near(l.equity,equity)
 }
})
test('module Analyst Challenge selects linked cases with coherent givens and maintains format/key randomization',()=>{
 for(const [moduleId,templates] of Object.entries(advancedAssessments)) {
  const bank=extractModuleQuestions(modules.find(m=>m.id===moduleId)),count=moduleId==='dcf'?6:3
  let history={}
  for(let run=0;run<8;run++) {
   const questions=prepareQuestions(bank,count,'hard',history)
   assert.equal(questions.length,templates.length)
   assert.ok(questions.every(q=>q.challengeId))
   assert.equal(new Set(questions.map(q=>q.variantIndex)).size,1)
   assert.equal(new Set(questions.map(q=>q.caseBrief)).size,1)
   for(const q of questions) {
    assert.notEqual(q.variantIndex,history[q.id])
    assert.ok(isCorrect(q,q.type==='number'?String(q.answer):q.correctIndices))
   }
   for(const q of questions) for(const related of bank.filter(item=>item.caseId===q.caseId)) history[related.id]=q.variantIndex
  }
 }
})
test('targeted interview follow-ups have real-question links, specific checks and critical-error guidance',()=>{
 assert.equal(Object.keys(interviewFollowUps).length,12)
 for(const [id,probes] of Object.entries(interviewFollowUps)) {
  const q=interviewQuestions.find(item=>item.id===id)
  assert.ok(q,id);assert.equal(probes.length,2)
  assert.deepEqual(interviewProbeGuides(q),probes)
  for(const p of probes) {assert.ok(p.benchmark.length>90);assert.equal(p.checks.length,3);assert.ok(p.criticalError.length>35)}
 }
})
test('guided interview follow-ups and material errors override main-answer coverage without claiming automated grading',()=>{
 const q=interviewQuestions.find(item=>item.id==='dcf-2')
 assert.equal(interviewRating(q,q.keyPoints.length,false,[]).rating,'weak')
 assert.equal(interviewRating(q,q.keyPoints.length,false,[0]).rating,'weak')
 assert.equal(interviewRating(q,q.keyPoints.length,false,[0,1]).rating,'strong')
 assert.equal(interviewRating(q,q.keyPoints.length,true,[0,1]).rating,'weak')
 assert.equal(interviewRating(q,q.keyPoints.length,false,[0,0]).rating,'weak')
 assert.equal(interviewRating(q,q.keyPoints.length,false,[99,-1,NaN]).rating,'weak')
 const unguided=interviewQuestions.find(item=>item.id==='beh-1')
 assert.equal(interviewRating(unguided,unguided.keyPoints.length,false,[]).rating,'strong')
})
