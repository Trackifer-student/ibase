import { useEffect, useState } from 'react'
import { dailySignature, localStudyDay, questionForStudyDay, restoreDailyAttempt } from '../utils/dailyTechnical.js'
import { readDraft, writeDraft } from '../utils/activityDrafts.js'
import { interviewProbes } from '../data/interviewProbes.js'

function DailyAttempt({ question, day, onPractice }) {
  const [attempt, setAttempt] = useState(() => restoreDailyAttempt(question, day, readDraft('daily-technical')))
  const [error, setError] = useState('')
  const save = next => {
    setAttempt(next)
    try { writeDraft('daily-technical', { day, signature: dailySignature(question), ...next }); setError('') }
    catch { setError('Your response is still on this page, but device storage could not save it. Copy it before leaving.') }
  }
  return <section className="daily-technical" aria-labelledby="daily-technical-title">
    <div className="daily-heading"><div><p className="eyebrow">One question. Every day.</p><h2 id="daily-technical-title">Today’s technical</h2></div><time dateTime={day}>{new Date(`${day}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</time></div>
    <p className="daily-meta">{question.category} · {question.difficulty} · Interview practice</p>
    <h3>{question.prompt}</h3>
    <label htmlFor="daily-technical-answer">Explain it in your own words</label>
    <textarea id="daily-technical-answer" maxLength={6000} value={attempt.answer} onChange={event => save({ ...attempt, answer: event.target.value })} placeholder="State your assumptions, then walk through the reasoning." />
    <div className="daily-actions"><button className="primary-button" disabled={!attempt.revealed && !attempt.answer.trim()} onClick={() => save({ ...attempt, revealed: !attempt.revealed })}>{attempt.revealed ? 'Hide benchmark' : 'Compare with the benchmark'}</button><span>Your response saves on this profile. New question at local midnight.</span></div>
    {error && <p role="status" className="daily-save-error">{error}</p>}
    {attempt.revealed && <div className="daily-benchmark" aria-live="polite"><h4>A strong answer connects these ideas</h4><p>{question.strongAnswer}</p><h4>Check your explanation</h4><ul>{question.keyPoints.map(point => <li key={point}>{point}</li>)}</ul><p className="daily-followup"><strong>One more step:</strong> {interviewProbes(question)[0]}</p><button className="secondary-button" onClick={() => onPractice(question.id)}>Keep practicing this question →</button></div>}
    <p className="daily-note">Self-guided practice, not an AI grade or a readiness score. Your answer stays in the existing study-storage and optional sync system.</p>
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
  return question ? <DailyAttempt key={`${day}:${dailySignature(question)}`} question={question} day={day} onPractice={onPractice} /> : null
}
