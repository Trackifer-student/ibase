import { useEffect, useState } from 'react'
import { northstarChapters, northstarDcf, gradeNorthstar } from '../data/northstarCourse.js'
import { readDraft, writeDraft } from '../utils/activityDrafts.js'
const format = number => number.toLocaleString('en-US',{maximumFractionDigits:2})
export default function NorthstarCourse({ chapterId, onBack, onContinue, onSaveNotes }) {
  const chapter = northstarChapters.find(item => item.id === chapterId)
  const [saved] = useState(() => readDraft(`northstar-course:${chapterId}`) || {})
  const [answers,setAnswers] = useState(saved.answers || Object.fromEntries(chapter.fields.map(f=>[f.id,f.initial || ''])))
  const [reasoning,setReasoning] = useState(saved.reasoning || '')
  const [scenario,setScenario] = useState(saved.scenario === 'pressure' ? 'pressure' : 'base')
  const [checked,setChecked] = useState(false), [revealed,setRevealed] = useState(saved.revealed === true), [error,setError] = useState(''), [noteStatus,setNoteStatus] = useState('')
  // Report external-storage failures without discarding the visible attempt.
  // eslint-disable-next-line react/set-state-in-effect
  useEffect(()=>{ try {writeDraft(`northstar-course:${chapterId}`,{answers,reasoning,scenario,revealed});setError('')} catch {setError('This exercise could not be saved. Copy your work before leaving.')} },[chapterId,answers,reasoning,scenario,revealed])
  const results=gradeNorthstar(chapter,answers,scenario), correct=results.filter(f=>f.correct).length
  const outline = `${chapter.title}\n\n${chapter.notes.map(([title,text])=>`${title}\n${text}`).join('\n\n')}\n\nRemember: ${chapter.takeaway}\n\nExplain in my own words: ${chapter.reasoning}\n`
  const saveNotes = text => { const result=onSaveNotes(text); setNoteStatus(result === false ? 'Could not save to Notes. Copy the outline instead.' : 'Added to this lesson’s Notes. Open Notes to edit it.') }
  const changeScenario = next => {setScenario(next);setAnswers({});setChecked(false);setRevealed(false)}
  return <article className="lesson-card statement-workshop northstar-course">
    <p className="eyebrow">NORTHSTAR EQUIPMENT · CONTINUING COMPANY CASE</p><h1>{chapter.title}</h1>
    <p className="lesson-lead">{chapter.brief}</p>
    <p className="case-assumptions">Fictional national industrial company. Amounts are $ millions unless stated. Each chapter supplies its starting figures; you can study it without completing earlier chapters.</p>
    <p>Explore the connected chapters below. Open the lesson, then choose “Open Northstar assignment.”</p><nav className="case-chapters" aria-label="Northstar case chapters">{northstarChapters.map((item,i)=><a key={item.id} href={`/lesson/${item.lessonId}`} aria-current={item.id===chapter.id?'step':undefined}>{i+1}. {item.title}</a>)}</nav>
    <section aria-label="Study outline"><h2>Understand the logic</h2>{chapter.notes.map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}<p className="takeaway-box">{chapter.takeaway}</p><button className="secondary-button" onClick={()=>saveNotes(outline)}>Add study outline to Notes</button>{noteStatus&&<p role="status">{noteStatus}</p>}</section>
    <section><h2>Your analyst assignment</h2><p>{chapter.task}</p>
      <div className="statement-table-wrap"><table className="statement-table"><caption>Case inputs · supplied assumptions</caption><tbody>{chapter.inputs.map(([label,value])=><tr key={label}><th scope="row">{label}</th><td>{typeof value==='number'?format(value):value}</td></tr>)}</tbody></table></div>
      {chapter.scenarioSwitch&&<><label htmlFor="northstar-scenario">Operating scenario</label><select id="northstar-scenario" value={scenario} onChange={e=>changeScenario(e.target.value)}><option value="base">Base: 10% growth, 15% EBIT margin</option><option value="pressure">Margin pressure: 5% growth, 12% EBIT margin</option></select><p>Changing scenario clears the answer cells so a base-case answer is not mistaken for a stress-case attempt.</p><div className="statement-table-wrap"><table className="statement-table"><caption>{scenario==='pressure'?'Margin pressure':'Base'} · cash flows carried into the DCF</caption><thead><tr><th scope="col">Year</th><th scope="col">Revenue</th><th scope="col">EBIT</th><th scope="col">Increase in NWC</th><th scope="col">UFCF</th></tr></thead><tbody>{northstarDcf(...(scenario==='pressure'?[.05,.12]:[])).years.map(row=><tr key={row.year}><th scope="row">{row.year}</th><td>{format(row.revenue)}</td><td>{format(row.ebit)}</td><td>{format(row.deltaNwc)}</td><td>{row.ufcf.toFixed(4)}</td></tr>)}</tbody></table></div></>}
      <p>Enter numbers without currency symbols or % signs. Use negative numbers for negative amounts. Round final answers to two decimals.</p>
      <div className="northstar-fields">{results.map(field=><div className="northstar-field" key={field.id}><label htmlFor={`northstar-${field.id}`}>{field.label}{field.unit&&<small> {field.unit}</small>}</label>{field.options?<select id={`northstar-${field.id}`} value={answers[field.id]||''} onChange={e=>{setAnswers({...answers,[field.id]:e.target.value});setChecked(false)}}><option value="">Choose an answer</option>{field.options.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select>:<input id={`northstar-${field.id}`} inputMode="decimal" aria-describedby={checked?`northstar-feedback-${field.id}`:undefined} value={answers[field.id]??''} onChange={e=>{setAnswers({...answers,[field.id]:e.target.value});setChecked(false)}}/>}{checked&&<p id={`northstar-feedback-${field.id}`}><strong>{field.correct?'Correct.':'Revisit.'}</strong> {field.explanation}</p>}</div>)}</div>
      <label htmlFor="northstar-reasoning">{chapter.reasoning}</label><textarea id="northstar-reasoning" value={reasoning} onChange={e=>setReasoning(e.target.value)} placeholder="Explain the business logic, the calculation and a limitation…"/>
      <div className="workshop-actions"><button className="primary-button" onClick={()=>setChecked(true)}>Check my work</button><button className="secondary-button" onClick={()=>saveNotes(`${outline}\nMy ${scenario} attempt: ${JSON.stringify(answers)}\nMy reasoning: ${reasoning}\nSolution revealed: ${revealed}\n`)}>Save attempt to Notes</button></div>
      {checked&&<div role="status"><h3>{correct} of {results.length} checks correct</h3><p>{correct===results.length?'The checked outputs are correct. Now explain the links without the worksheet.':'Use the field-by-field explanations to repair your work, then check again.'} {revealed?'You viewed the solution; try a later attempt independently.':''}</p><p>Your written explanation is saved but not automatically graded. These checks demonstrate this exercise’s outputs, not technical mastery or a reviewed spreadsheet model.</p></div>}
      {error&&<p role="alert">{error}</p>}
      <details onToggle={e=>{if(e.currentTarget.open)setRevealed(true)}}><summary>Reveal the worked solution</summary><ol>{results.map(field=><li key={field.id}><strong>{field.label}: {field.options?field.options.find(([id])=>id===field.answer)?.[1]:format(field.answer)}</strong><p>{field.explanation}</p></li>)}</ol></details>
    </section>
    <p className="workshop-source">Original IBase fictional teaching case by Zachary Blacher with AI assistance. Updated December 3, 2026. Assumptions are supplied for learning; no company filing or independent banker review is claimed.</p>
    <div className="workshop-actions"><button onClick={onBack}>Back</button><button className="primary-button" onClick={onContinue}>Continue lesson</button></div>
  </article>
}
