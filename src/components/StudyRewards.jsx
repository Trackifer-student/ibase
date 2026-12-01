import { useState } from 'react'
import { deskThemes, rewardProgress, dealBreaks } from '../utils/studyRewards.js'

export default function StudyRewards({ points, theme, onTheme }) {
  const progress = rewardProgress(points)
  const [puzzleIndex, setPuzzleIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const puzzle = dealBreaks[puzzleIndex]
  return <section className="study-rewards" aria-label="Study rewards">
    <div className="rewards-intro"><p className="eyebrow">Your study desk</p><h2>A little progress. A little personality.</h2><p>50 XP for each new lesson finished. Use your points to unlock desk colors. Your balance stays yours; colors do not spend it.</p></div>
    <div className="desk-rewards">
      <div className="reward-total"><strong>{progress.earned.toLocaleString()} XP</strong><span>{progress.next ? `${progress.remaining} XP to ${progress.next.label}` : 'Every desk color unlocked'}</span></div>
      <progress value={progress.percent} max="100" aria-label={progress.next ? `Progress to ${progress.next.label}` : 'All desk colors unlocked'} />
      <div className="desk-themes" role="group" aria-label="Desk color">
        {deskThemes.map(item => <button key={item.id} disabled={progress.earned < item.points} aria-pressed={theme === item.id} onClick={() => onTheme(item.id)}><span className="theme-chip" style={{ background: item.color }} aria-hidden="true" /><span>{item.label}<small>{progress.earned < item.points ? `${item.points} XP to unlock` : theme === item.id ? 'Selected' : 'Choose color'}</small></span></button>)}
      </div>
      <p className="reward-note">XP records study activity. It is not a skill rating. Every lesson and lab stays free to access.</p>
    </div>
    <details className="deal-break"><summary>A quick deal break <span>Try a bite-sized puzzle</span></summary><div className="deal-break-body"><p className="eyebrow">{puzzleIndex + 1} of {dealBreaks.length} · No timer, no points at stake</p><h3>{puzzle.title}</h3><p>{puzzle.prompt}</p><div role="group" aria-label="Puzzle answers">{puzzle.options.map((option, index) => <button key={option} aria-pressed={answer === index} onClick={() => setAnswer(index)}>{option}</button>)}</div>{answer !== null && <div className="deal-break-feedback" role="status"><strong>{answer === puzzle.correct ? 'That’s the connection.' : 'Here’s the twist.'}</strong><p>{puzzle.explanation}</p><button onClick={() => { setPuzzleIndex((puzzleIndex + 1) % dealBreaks.length); setAnswer(null) }}>Try another puzzle →</button></div>}</div></details>
  </section>
}
