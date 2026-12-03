import { useEffect, useState } from 'react'
import { dailySignature, dailyBehavioralBank, localStudyDay, questionForStudyDay, restoreDailyAttempt } from '../utils/dailyTechnical.js'
import { readDraft, writeDraft } from '../utils/activityDrafts.js'
import { interviewProbes } from '../data/interviewProbes.js'

function DailyAttempt({ question, day, onPractice, kind = 'technical' }) {
  const behavioral = kind === 'behavioral'
  const storageId = `daily-${kind}`
  const titleId = `${storageId}-title`
  const answerId = `${storageId}-answer`
  const [attempt, setAttempt] = useState(() => restoreDailyAttempt(question, day, readDraft(storageId)))
  const [error, setError] = useState('')
  const save = next => {
    setAttempt(next)
    try { writeDraft(storageId, { day, signature: dailySignature(question), ...next }); setError('') }
    catch { setError('Your response is still on this page, but device storage could not save it. Copy it before leaving.') }
  }
  return <section className="daily-technical" aria-labelledby={titleId}>
    <div className="daily-heading"><div><p className="eyebrow">{behavioral ? 'Your own story. Sharpened with practice.' : 'One question. Every day.'}</p><h2 id={titleId}>{behavioral ? 'Today’s behavioral' : 'Today’s technical'}</h2></div><time dateTime={day}>{new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time></div>
    <p className="daily-meta">{question.category}{question.specialty ? ` · ${question.specialty}` : ''} · {question.difficulty} · Interview practice</p>
    <h3>{question.prompt}</h3>
    <label htmlFor={answerId}>{behavioral ? 'Use your real experience' : 'Explain it in your own words'}</label>
    <textarea id={answerId} maxLength={6000} value={attempt.answer} onChange={event => save({ ...attempt, answer: event.target.value })} placeholder={behavioral ? 'Use a real example: context, your action, outcome and what you learned.' : 'State your assumptions, then walk through the reasoning.'} />
    <div className="daily-actions"><button className="primary-button" disabled={!attempt.revealed && !attempt.answer.trim()} onClick={() => save({ ...attempt, revealed: !attempt.revealed })}>{attempt.revealed ? 'Hide guidance' : behavioral ? 'Review answer guidance' : 'Compare with the benchmark'}</button><span>Your response saves on this profile. New question at local midnight.</span></div>
    {error && <p role="status" className="daily-save-error">{error}</p>}
    {attempt.revealed && <div className="daily-benchmark" aria-live="polite"><h4>{behavioral ? 'Build your own answer' : 'A strong answer connects these ideas'}</h4><p>{question.strongAnswer}</p><h4>{behavioral ? 'Check your story' : 'Check your explanation'}</h4><ul>{question.keyPoints.map(point => <li key={point}>{point}</li>)}</ul><p className="daily-followup"><strong>One more step:</strong> {interviewProbes(question)[0]}</p>{question.references && <ul className="policy-provider-links" aria-label="Primary references">{question.references.map(reference => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title} ↗</a></li>)}</ul>}<button className="secondary-button" onClick={() => onPractice(question.id)}>Keep practicing this question →</button></div>}
    <p className="daily-note">{behavioral ? 'Guidance is an outline, not a script or an invented personal story. ' : ''}Self-guided practice, not an AI grade or a readiness score. Your answer stays in the existing study-storage and optional sync system.</p>
  </section>
}

export default function DailyTechnical({ onPractice }) {
  const [day, setDay] = useState(localStudyDay)
  useEffect(() => {
    const refresh = () => setDay(localStudyDay())
    const now = new Date()
    const midnight = setTimeout(refresh, new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime() + 50)
    const timer = setInterval(refresh, 60000)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { clearTimeout(midnight); clearInterval(timer); window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [day])
  const question = questionForStudyDay(day)
  const behavioralQuestion = questionForStudyDay(day, dailyBehavioralBank)
  return <>{question && <DailyAttempt key={`${day}:${dailySignature(question)}`} question={question} day={day} onPractice={onPractice} />}{behavioralQuestion && <details className="daily-behavioral"><summary>Optional: today’s behavioral question</summary><DailyAttempt key={`behavioral:${day}:${dailySignature(behavioralQuestion)}`} question={behavioralQuestion} day={day} kind="behavioral" onPractice={onPractice} /></details>}</>
}
