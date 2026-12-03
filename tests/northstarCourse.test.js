import test from 'node:test'
import assert from 'node:assert/strict'
import { northstarOpening, northstarForecast, northstarDcf, northstarChapters, gradeNorthstar } from '../src/data/northstarCourse.js'
import { coreStudy } from '../src/data/depth/coreStudy.js'
import { tracks } from '../src/data/curriculum.js'
import { restoreLesson, lessonSignature, writeDraft, readDraft } from '../src/utils/activityDrafts.js'
import { mergeProgress } from '../src/utils/progressMerge.js'
import { validSavedValue } from '../src/utils/progressBackup.js'
import { lessonContext } from '../worker/lessonContext.js'
const near = (actual,expected) => assert.ok(Math.abs(actual-expected)<.000001,`${actual} versus ${expected}`)
const lessons = tracks.flatMap(t=>t.modules.flatMap(m=>m.lessons))
const memoryStorage = () => {const data = new Map();return {getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)}}
test('forecast reconciles income, cash, PP&E and both sides of the balance sheet in every year and scenario',()=>{
  const o = northstarOpening
  near(o.cash+o.ar+o.inventory+o.ppe,o.debt+o.ap+o.equity)
  for(const [growth,margin] of [[.10,.15],[.05,.12]]) {
    let cash=o.cash,ppe=o.ppe,equity=o.equity,priorNwc=200
    for(const year of northstarForecast(growth,margin)) {
      near(year.deltaNwc,year.ar+year.inventory-year.ap-priorNwc)
      cash += year.cfo-year.capex; ppe += year.capex-year.da; equity += year.ni
      near(cash+year.ar+year.inventory+ppe,300+year.ap+equity)
      near(year.ufcf-(year.cfo-year.capex),24*.75)
      priorNwc=year.nwc
    }
  }
  const y=northstarForecast()[0]
  near(y.ni,105.75);near(y.ufcf,81.75);near(y.nwc,220)
})
test('DCF uses dated next-period cash flow and a separately discounted terminal value',()=>{
  // Independent hand calculation from the published base assumptions.
  const explicit=81.75/1.1+89.925/1.1**2+98.9175/1.1**3
  const futureTerminal=98.9175*1.03/.07, pvTerminal=futureTerminal/1.1**3
  const d=northstarDcf()
  near(d.pvExplicit,explicit);near(d.terminalValue,futureTerminal);near(d.ev,explicit+pvTerminal)
  near(d.perShare,(explicit+pvTerminal-300+180)/50)
  assert.ok(northstarDcf(.05,.12).perShare<d.perShare)
  const chapter=northstarChapters.find(c=>c.id==='dcf')
  const base=Object.fromEntries(chapter.fields.map(f=>[f.id,String(f.answer)]))
  assert.ok(gradeNorthstar(chapter,base).every(f=>f.correct))
  assert.ok(gradeNorthstar(chapter,base,'pressure').every(f=>!f.correct))
  const stress=northstarDcf(.05,.12)
  assert.ok(gradeNorthstar(chapter,Object.fromEntries(chapter.fields.map(f=>[f.id,stress[f.id].toFixed(2)])),'pressure').every(f=>f.correct))
})
test('acquisition and buyout outputs reflect financing, tax, share count and dated sponsor proceeds',()=>{
  const ma=northstarChapters.find(c=>c.id==='acquisition')
  const maAnswers={interest:'24',combined:String(100+20+(12-24-4)*.75),eps:'2.16',accretion:'8',noSynergy:'1.98'}
  assert.ok(gradeNorthstar(ma,maAnswers).every(f=>f.correct))
  const lbo=northstarChapters.find(c=>c.id==='buyout')
  assert.ok(gradeNorthstar(lbo,{ev:'2000',equity:'1500',moic:'2.14',irr:(((1500/700)**.2-1)*100).toFixed(2),stress:'1000'}).every(f=>f.correct))
  assert.ok(gradeNorthstar(lbo,{ev:'2000',equity:'2000',moic:'2.86',irr:'22',stress:'1500'}).some(f=>!f.correct))
})
test('case checks reject blank, malformed and unit-bearing answers, while accepting properly grouped numbers',()=>{
  for(const chapter of northstarChapters) {
    const answers=Object.fromEntries(chapter.fields.map(f=>[f.id,String(f.answer)]))
    assert.ok(gradeNorthstar(chapter,answers).every(f=>f.correct),chapter.id)
    for(const raw of ['', ' ', 'Infinity','NaN','1e3','$100','10%','1,00']) {
      const wrong=Object.fromEntries(chapter.fields.map(f=>[f.id,raw]))
      assert.ok(gradeNorthstar(chapter,wrong).every(f=>!f.correct),`${chapter.id}: ${raw}`)
    }
  }
  const comps=northstarChapters.find(c=>c.id==='comparables')
  assert.ok(gradeNorthstar(comps,{ev:'1,672'}).find(f=>f.id==='ev').correct)
  const repair=northstarChapters.find(c=>c.id==='repair')
  assert.ok(gradeNorthstar(repair,Object.fromEntries(repair.fields.map(f=>[f.id,f.initial]))).every(f=>!f.correct))
})
test('all eight chapters and targeted explanations are reachable once without replacing existing completion steps',()=>{
  assert.equal(northstarChapters.length,8)
  assert.equal(Object.keys(coreStudy).length,17)
  for(const [id,step] of Object.entries(coreStudy)) {
    const lesson=lessons.find(l=>l.id===id)
    assert.ok(lesson,id);assert.equal(lesson.steps.filter(s=>s===step).length,1,id)
    assert.equal(step.studyNotes.length,3)
  }
  for(const chapter of northstarChapters) {
    const lesson=lessons.find(l=>l.id===chapter.lessonId)
    assert.ok(lesson,chapter.id)
    assert.equal(lesson.steps.filter(s=>s.type==='northstar-course').length,1)
    assert.equal(lesson.steps.at(-1).type,'complete')
    const step=lesson.steps.findIndex(s=>s.type==='northstar-course')
    const context=lessonContext(lesson.id,step,'Please complete the worksheet')
    assert.ok(context.hintOnly)
    assert.ok(!context.text.includes('planted error'))
    assert.ok(!context.text.includes('fields'))
  }
})
test('additive lesson expansion restores the exact unchanged question and unfinished response',()=>{
  const storage=memoryStorage()
  const old={id:'case',steps:[{type:'intro',title:'Start'},{type:'number',title:'Calculate cash',answer:12},{type:'complete',title:'Done'}]}
  writeDraft('lesson:case',{signature:lessonSignature(old),step:1,number:'1',written:'unfinished'},storage)
  const expanded={...old,steps:[old.steps[0],{type:'teach',title:'More depth'},old.steps[1],{type:'northstar-course',title:'Case'},old.steps[2]]}
  assert.equal(restoreLesson(expanded,storage).step,2)
  assert.equal(restoreLesson(expanded,storage).number,'1')
  const changed={...expanded,steps:expanded.steps.map(s=>s.type==='number'?{...s,answer:15}:s)}
  assert.equal(restoreLesson(changed,storage).step,0)
  assert.equal(restoreLesson({...old,steps:[old.steps[0],old.steps[2]]},storage).step,0)
})
test('Northstar drafts keep scenario, reasoning and answers through existing backup and sync',()=>{
  const storage=memoryStorage(),payload={scenario:'pressure',answers:{ev:'725'},reasoning:'Lower margins reduce NOPAT.'}
  writeDraft('northstar-course:dcf',payload,storage,20)
  const value=JSON.parse(storage.getItem('ibase-activity-drafts'))
  assert.ok(validSavedValue('ibase-activity-drafts',value))
  const merged=mergeProgress({'ibase-activity-drafts':JSON.stringify(value)},{})
  assert.deepEqual(readDraft('northstar-course:dcf',{getItem:k=>merged[k]}),payload)
})
test('every previously available step in expanded lessons keeps its answer draft after additive migration',()=>{
  for(const lesson of lessons) {
    if(!coreStudy[lesson.id]&&!northstarChapters.some(c=>c.lessonId===lesson.id)) continue
    const old={...lesson,steps:lesson.steps.filter(s=>s!==coreStudy[lesson.id]&&s.type!=='northstar-course')}
    const storage=memoryStorage()
    for(let index=0;index<old.steps.length;index++) {
      writeDraft(`lesson:${lesson.id}`,{signature:lessonSignature(old),step:index,written:'Still working',number:'42'},storage)
      const restored=restoreLesson(lesson,storage)
      assert.equal(lesson.steps[restored.step],old.steps[index],`${lesson.id}: ${index}`)
      assert.equal(restored.written,'Still working')
    }
  }
})
