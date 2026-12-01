import { useRef, useState } from 'react'
import { aiWorkflowCases, aiCaseSignature, reviewAIClaims, restoreAIWorkflow } from '../data/ai/workflows.js'
import { readDraft, writeDraft } from '../utils/activityDrafts.js'

export default function AIWorkflow({ caseId, onBack, onContinue }) {
 const pack = aiWorkflowCases[caseId]
 const [draft, setDraft] = useState(() => restoreAIWorkflow(pack, readDraft(`ai-workflow:${caseId}`)))
 const [saveError, setSaveError] = useState('')
 const [copyStatus, setCopyStatus] = useState('')
 const promptRef = useRef(null)
 const fullPrompt = `${pack.prompt}\n\nFictional training source pack:\n${pack.sources.map(([id, text]) => `${id}: ${text}`).join('\n')}`
 const save = next => {
  setDraft(next)
  try { writeDraft(`ai-workflow:${caseId}`, { signature: aiCaseSignature(pack), ...next }); setSaveError('') }
  catch { setSaveError('Your work is still on this page, but device storage could not save it. Copy your handoff before leaving.') }
 }
 const reviewed = reviewAIClaims(pack, draft.decisions)
 const complete = draft.decisions.every(Boolean)
 async function copyPrompt() {
  try { await navigator.clipboard.writeText(fullPrompt); setCopyStatus('Prompt and fictional source pack copied.') }
  catch { promptRef.current?.focus(); promptRef.current?.select(); setCopyStatus('Select and copy the prompt below. Clipboard access is unavailable.') }
 }
 return <article className="lesson-card ai-workflow">
  <p className="eyebrow">ANALYST WORKFLOW LAB · FICTIONAL TRAINING DATA</p><h1>{pack.jobTitle}</h1><p className="lesson-lead">{pack.brief}</p>
  <p className="ai-local-note">This exercise runs locally and does not call an AI service or upload files. Drafts follow your existing device storage and optional sync settings.</p>
  <section><h2>1. Read the authorized source pack</h2><p>These excerpts are invented for practice. Their IDs are evidence references within this case, not actual filings or client documents.</p><dl className="ai-source-pack">{pack.sources.map(([id, text]) => <div key={id}><dt>{id}</dt><dd>{text}</dd></div>)}</dl></section>
  <section><h2>2. Specify the task</h2><p>Use the template to see how an analyst states the output, sources, limits and required checks. It includes the fictional source pack so you can try it independently in a tool you are permitted to use.</p><label htmlFor={`prompt-${caseId}`}>Prompt and training inputs</label><textarea ref={promptRef} id={`prompt-${caseId}`} className="ai-prompt" value={fullPrompt} readOnly rows={10} /><button className="secondary-button" onClick={copyPrompt}>Copy prompt and source pack</button><p role="status" className="ai-local-note">{copyStatus}</p></section>
  <section><h2>3. Review the simulated AI draft</h2><p>For each statement, decide whether it is supported and usable as written under this pack’s assumptions, or needs revision/removal. This draft was authored for the exercise; it is not a live AI response.</p>
   {pack.claims.map((claim, index) => <fieldset className="ai-claim" key={claim.text}><legend>{index + 1}. {claim.text}</legend><div className="ai-review-options">{[['use','Use as written'],['revise','Revise or remove']].map(([value, label]) => <label key={value}><input type="radio" name={`${caseId}-${index}`} value={value} checked={draft.decisions[index] === value} onChange={() => save({ ...draft, checked: false, decisions: draft.decisions.map((choice, i) => i === index ? value : choice) })} />{label}</label>)}</div>{draft.checked && <p className="ai-claim-feedback"><strong>{reviewed[index].correct ? 'Your review matches.' : 'Revisit this statement.'}</strong> {claim.reason}</p>}</fieldset>)}
   <button className="primary-button" disabled={!complete} onClick={() => save({ ...draft, checked: true })}>Check my review</button>
   {draft.checked && <p role="status">{reviewed.filter(item => item.correct).length} of {reviewed.length} statements reviewed correctly. Read each explanation and revise any missed decisions. This checks these statements, not overall job readiness.</p>}
  </section>
  <section><h2>4. Write the analyst handoff</h2><label htmlFor={`handoff-${caseId}`}>{pack.handoff}</label><textarea id={`handoff-${caseId}`} value={draft.handoff} maxLength={4000} rows={5} placeholder="Your conclusion, source IDs, independent checks and unresolved issue…" onChange={event => save({ ...draft, handoff: event.target.value })} /><p className="ai-local-note">Your written handoff is saved but is not automatically graded. Compare it with the example or ask a knowledgeable reviewer.</p><details><summary>Compare with an example handoff</summary><p>{pack.sampleHandoff}</p></details></section>
  {saveError && <p role="alert">{saveError}</p>}
  <div className="lesson-actions"><button className="secondary-button" onClick={onBack}>← Back</button><button className="primary-button" disabled={!draft.checked} onClick={onContinue}>Continue to the handoff checklist →</button></div>
 </article>
}
