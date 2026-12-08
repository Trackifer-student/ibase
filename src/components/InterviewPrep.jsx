import InterviewClock from './InterviewClock.jsx'
import { interviewProbeGuides } from '../data/interviewFollowUps.js'
import { progressStorage as localStorage } from '../utils/progressStorage.js'
import { useEffect, useMemo, useState } from 'react'
import {
  interviewCategories,
  interviewDifficulties,
  interviewQuestions,
} from '../data/interviewQuestions'
import { interviewProbes, interviewRating } from '../data/interviewProbes.js'
import { shuffle } from '../utils/quizBuilder'

function InterviewPrep({ onBack, onLearn, initialQuestionId = null }) {
  const initialQuestion = interviewQuestions.find((item) => item.id === initialQuestionId) || null
  const [screen, setScreen] = useState(initialQuestion ? 'practice' : 'home')
  const [category, setCategory] = useState(initialQuestion?.category || 'Accounting')
  const [difficulty, setDifficulty] = useState(initialQuestion?.difficulty || 'All')
  const [currentQuestion, setCurrentQuestion] = useState(initialQuestion)
  const [answer, setAnswer] = useState('')
  const [probeAnswers, setProbeAnswers] = useState(['', ''])
  const [followUpsCovered, setFollowUpsCovered] = useState([])
  const [criticalError, setCriticalError] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [coveredPoints, setCoveredPoints] = useState([])
  const [voiceSupported] = useState(() =>
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
  )
  const [listening, setListening] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState('')
  const [reviewWeakMode, setReviewWeakMode] = useState(false)

  const [weakIds, setWeakIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ibase-interview-review')) || []
    } catch {
      return []
    }
  })

  const [mockSeconds,setMockSeconds] = useState(120)
  const [mockQuestions, setMockQuestions] = useState([])
  const [mockIndex, setMockIndex] = useState(0)
  const [mockRatings, setMockRatings] = useState([])

  useEffect(() => {
    localStorage.setItem('ibase-interview-review', JSON.stringify(weakIds))
  }, [weakIds])

  useEffect(() => () => window.speechSynthesis?.cancel(), [currentQuestion?.id])

  const filteredQuestions = useMemo(() => {
    return interviewQuestions.filter((question) => {
      const categoryMatch =
        category === 'All' || question.category === category

      const difficultyMatch =
        difficulty === 'All' || question.difficulty === difficulty

      return categoryMatch && difficultyMatch
    })
  }, [category, difficulty])

  const resetAnswer = () => {
    setAnswer('')
    setProbeAnswers(['', '']); setCriticalError(false); setFollowUpsCovered([])
    setRevealed(false)
    setCoveredPoints([])
    setListening(false)
    setVoiceStatus('')
  }

  const pickPracticeQuestion = (pool = filteredQuestions) => {
    const picked = shuffle(pool)[0] || null
    setCurrentQuestion(picked)
    resetAnswer()
  }

  const startPractice = () => {
    setReviewWeakMode(false)
    setScreen('practice')
    pickPracticeQuestion()
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const startWeakReview = () => {
    const pool = interviewQuestions.filter((question) =>
      weakIds.includes(question.id),
    )

    if (!pool.length) return

    setReviewWeakMode(true)
    setScreen('practice')
    setCurrentQuestion(shuffle(pool)[0])
    resetAnswer()
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const startMock = () => {
    const behavioral = shuffle(
      interviewQuestions.filter((q) => q.category === 'Behavioral'),
    ).slice(0, 2)

    const technical = shuffle(
      interviewQuestions.filter(
        (q) =>
          !['Behavioral', 'Markets', 'Deals'].includes(q.category),
      ),
    ).slice(0, 5)

    const marketDeal = shuffle(
      interviewQuestions.filter((q) =>
        ['Markets', 'Deals'].includes(q.category),
      ),
    ).slice(0, 1)

    const questions = shuffle([
      ...behavioral,
      ...technical,
      ...marketDeal,
    ])

    setMockQuestions(questions)
    setMockIndex(0)
    setMockRatings([])
    setCurrentQuestion(questions[0])
    resetAnswer()
    setScreen('mock')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const startVoice = () => {
    const Recognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!Recognition) {
      setVoiceStatus('Voice input is not available in this browser. Type your answer instead.')
      return
    }

    const recognition = new Recognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      setListening(true)
      setVoiceStatus('Listening...')
    }

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || ''

      setAnswer((current) =>
        current ? `${current} ${transcript}` : transcript,
      )
      setVoiceStatus(transcript ? 'Voice answer added.' : 'No speech was captured.')
    }

    recognition.onerror = () => {
      setListening(false)
      setVoiceStatus('Voice input failed. Type your answer instead.')
    }

    recognition.onend = () => setListening(false)

    recognition.start()
  }

  const markWeak = (questionId) => {
    setWeakIds((current) => [...new Set([...current, questionId])])
  }

  const markStrong = (questionId) => {
    setWeakIds((current) => current.filter((id) => id !== questionId))
  }

  const rateQuestion = () => {
    if (!currentQuestion) return

    // Learners check each rubric point themselves after comparing the benchmark.
    // This is a structured self-assessment, not automated AI grading.
    const total = currentQuestion.keyPoints.length
    const covered = coveredPoints.length
    const { rating } = interviewRating(currentQuestion, covered, criticalError, followUpsCovered)

    if (rating === 'weak') {
      markWeak(currentQuestion.id)
    } else {
      markStrong(currentQuestion.id)
    }

    if (screen === 'mock') {
      const nextRatings = [
        ...mockRatings,
        {
          questionId: currentQuestion.id,
          rating,
          covered,
          total,
          criticalError,
          followUpsCovered: followUpsCovered.length,
          requiredFollowUps: interviewProbeGuides(currentQuestion).length,
        },
      ]

      setMockRatings(nextRatings)

      if (mockIndex >= mockQuestions.length - 1) {
        setScreen('mock-summary')
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }

      const nextIndex = mockIndex + 1
      setMockIndex(nextIndex)
      setCurrentQuestion(mockQuestions[nextIndex])
      resetAnswer()
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    if (reviewWeakMode) {
      const nextWeakIds =
        rating === 'strong'
          ? weakIds.filter((id) => id !== currentQuestion.id)
          : [...new Set([...weakIds, currentQuestion.id])]

      const pool = interviewQuestions.filter((question) =>
        nextWeakIds.includes(question.id),
      )

      if (!pool.length) {
        setReviewWeakMode(false)
        setScreen('home')
        setCurrentQuestion(null)
        resetAnswer()
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }

      pickPracticeQuestion(pool)
      return
    }

    pickPracticeQuestion(filteredQuestions)
  }

  if (screen === 'mock-summary') {
    const covered = mockRatings.reduce((sum, item) => sum + item.covered, 0)
    const total = mockRatings.reduce((sum, item) => sum + item.total, 0)
    const percent = total ? Math.round((covered / total) * 100) : 0

    return (
      <section className="interview-page">
        <div className="interview-shell">
          <button className="back-button" onClick={() => setScreen('home')}>
            ← Interview Prep
          </button>

          <div className="interview-summary">
            <p className="eyebrow">MOCK COMPLETE</p>
            <h1>
              {percent >= 85
                ? 'Strong rubric coverage.'
                : percent >= 70
                  ? 'Good base. Tighten the misses.'
                  : 'Review the missed points and try again.'}
            </h1>

            <div className="quiz-score">
              <strong>
                {covered} / {total}
              </strong>
              <span>main-answer rubric points covered ({percent}%)</span>
            </div>

            <p>Guided follow-ups self-reported covered: {mockRatings.reduce((sum,item)=>sum+(item.followUpsCovered || 0),0)} / {mockRatings.reduce((sum,item)=>sum+(item.requiredFollowUps || 0),0)}. This is separate from main-answer coverage.</p>
            <p>
              Questions below 75% main-answer coverage, missing guided follow-up coverage or with a reported material error were added to your review
              queue. Scores are based on the points you checked, not automatic grading. A high overall percentage does not cancel material errors; review each flagged question.
            </p>

            <div className="quiz-result-actions">
              <button
                className="secondary-button"
                onClick={() => setScreen('home')}
              >
                Back to prep
              </button>

              <button className="primary-button" onClick={startMock}>
                Run another mock
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if ((screen === 'practice' || screen === 'mock') && currentQuestion) {
    return (
      <section className="interview-page">
        <div className="interview-shell">
          <div className="interview-runner-top">
            <button
              className="back-button"
              onClick={() => {
                setReviewWeakMode(false)
                setScreen('home')
              }}
            >
              ← Exit
            </button>

            {screen === 'mock' && (
              <span>
                Question {mockIndex + 1} / {mockQuestions.length}
              </span>
            )}
          </div>

          <div className="interview-question-card">
            <div className="interview-question-meta">
              <span>{currentQuestion.category}</span>
              <span>{currentQuestion.difficulty}</span>
            </div>

            {screen === 'mock' && <InterviewClock key={`${mockIndex}-${currentQuestion.id}`} seconds={mockSeconds} active={!revealed} />}
            <h1>{currentQuestion.prompt}</h1>
            {screen === 'mock' && typeof window.speechSynthesis !== 'undefined' && <button className="secondary-button" onClick={()=>{window.speechSynthesis.cancel();window.speechSynthesis.speak(new SpeechSynthesisUtterance(currentQuestion.prompt))}}>Read question aloud</button>}

            <p className="interview-hint">
              Answer as if you are in the interview. Reveal the benchmark, then
              check the specific points you actually covered. This is a guided
              self-assessment, not AI grading.
            </p>

            <textarea
              className="interview-answer"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              aria-label="Interview answer"
            />

            <section className="interview-probes"><h2>Go one level deeper</h2><p>Try these follow-ups before revealing the benchmark. These are practice prompts, not automated grading.</p>{interviewProbes(currentQuestion).map((prompt, index) => <label key={prompt}>{prompt}<textarea aria-label={`Follow-up ${index + 1}`} value={probeAnswers[index]} onChange={e => setProbeAnswers(current => current.map((value, i) => i === index ? e.target.value : value))} /></label>)}</section>
            <div className="interview-answer-tools">
              {voiceSupported && <p className="local-note">Optional browser dictation may process audio through your browser’s speech provider. IBase does not record or save audio. You can also speak aloud without dictation and use the rubric.</p>}
              {voiceSupported && (
                <button
                  className="secondary-button"
                  onClick={startVoice}
                  disabled={listening}
                >
                  {listening ? 'Listening...' : 'Say answer'}
                </button>
              )}

              {!revealed && (
                <button
                  className="primary-button"
                  onClick={() => setRevealed(true)}
                >
                  Reveal strong answer
                </button>
              )}
            </div>

            {voiceStatus && (
              <p className="interview-status" role="status" aria-live="polite">
                {voiceStatus}
              </p>
            )}

            {revealed && (
              <div className="interview-benchmark">
                <p className="eyebrow">STRONG ANSWER</p>
                <p>{currentQuestion.strongAnswer}</p>

                <fieldset className="interview-rubric">
                  <legend>Which points did your answer actually cover?</legend>
                  <p>Compare your answer with the benchmark. Check only the points you explained correctly.</p>
                  {currentQuestion.keyPoints.map((point, index) => (
                    <label key={point} className="interview-rubric-point">
                      <input
                        type="checkbox"
                        checked={coveredPoints.includes(index)}
                        onChange={() => setCoveredPoints((current) =>
                          current.includes(index)
                            ? current.filter((item) => item !== index)
                            : [...current, index],
                        )}
                      />
                      <span>{point}</span>
                    </label>
                  ))}
                  <div className="interview-rubric-score" role="status" aria-live="polite">
                    <strong>{coveredPoints.length} / {currentQuestion.keyPoints.length}</strong>
                    <span>
                      {Math.round((coveredPoints.length / currentQuestion.keyPoints.length) * 100)}% covered
                      {' · '}
                      {interviewRating(currentQuestion, coveredPoints.length, criticalError, followUpsCovered).rating === 'strong'
                        ? 'Meets review threshold'
                        : 'Add to review queue'}
                    </span>
                  </div>
                </fieldset>

                {interviewProbeGuides(currentQuestion).length > 0 && <section className="interview-probe-review"><h2>Review the changed assumptions</h2><p>Compare your follow-up answers with these guides. Check an item only if you explained every listed point. These are self-reported checks, not an independent interview assessment.</p>{interviewProbeGuides(currentQuestion).map((probe,index)=><article key={probe.prompt}><h3>Follow-up {index+1}</h3><p>{probe.prompt}</p><p>{probe.benchmark}</p><ul>{probe.checks.map(check=><li key={check}>{check}</li>)}</ul><p><strong>Material error to watch for:</strong> {probe.criticalError}</p><label className="interview-rubric-point"><input type="checkbox" checked={followUpsCovered.includes(index)} onChange={()=>setFollowUpsCovered(current=>current.includes(index)?current.filter(item=>item!==index):[...current,index])}/>I explained all the listed points in follow-up {index+1} without a material error.</label></article>)}<p role="status">Follow-up coverage: {followUpsCovered.length} / {interviewProbeGuides(currentQuestion).length}</p></section>}
                <label className="interview-rubric-point"><input type="checkbox" checked={criticalError} onChange={e => setCriticalError(e.target.checked)} /> My main answer or a follow-up contained a material error (for example, reversing a cash-flow sign, confusing enterprise and equity value, or contradicting the core conclusion).</label>
                <div className="interview-self-grade">
                  <p>Use the checklist to decide what to revisit. At least 75% main-answer coverage, all supplied guided follow-ups covered and no material error meets the self-review threshold. A material error keeps the question in review regardless of coverage. Unguided follow-ups remain reflection prompts.</p>
                  <button
                    className="primary-button"
                    onClick={rateQuestion}
                  >
                    Save rubric score &amp; {screen === 'mock' ? 'continue' : 'next question'} →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="interview-page">
      <div className="interview-shell">
        <button className="back-button" onClick={onBack}>
          ← Back Home
        </button>

        <div className="interview-intro">
          <p className="eyebrow">INTERVIEW PREP</p>

          <h1>Practice investment banking questions by topic and difficulty.</h1>

          <p className="page-intro">
            Answer technical, behavioral, markets, and deal questions yourself,
            compare with a strong benchmark, and score each answer against a
            point-by-point rubric. Progress is saved on this device.
          </p>
        </div>

        <p className="beginner-caption">New to finance? <button className="inline-course-link" onClick={onLearn}>Learn the basics first →</button> Otherwise, choose a topic below, try an answer, then reveal the example and rate yourself.</p>
        <div className="interview-mode-grid">
          <article>
            <span>01</span>
            <h2>Practice Mode</h2>
            <p>
              Drill a specific topic and difficulty. Check each answer against
              a rubric so you know exactly what to improve.
            </p>

            <label>
              Topic
              <select
                aria-label="Topic"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="All">All topics</option>
                {interviewCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Difficulty
              <select
                aria-label="Difficulty"
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value)}
              >
                <option value="All">All levels</option>
                {interviewDifficulties.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <button className="primary-button" onClick={startPractice}>
              Start practice →
            </button>
          </article>

          <article>
            <span>02</span>
            <h2>Timed Mock Interview</h2>
            <p>
              Eight mixed questions: behavioral, technical, and markets/deals.
              No hints until you reveal the benchmark.
            </p>

            <label>Time per question<select value={mockSeconds} onChange={e=>setMockSeconds(Number(e.target.value))}><option value={60}>60 seconds</option><option value={90}>90 seconds</option><option value={120}>120 seconds</option><option value={180}>180 seconds</option></select></label>
            <p>Answer out loud, type or use optional dictation. Each new question starts a timer; reveal the benchmark to enter self-review. No automatic voice grading.</p>
            <div className="mock-breakdown">
              <span>2 behavioral</span>
              <span>5 technical</span>
              <span>1 markets / deal</span>
            </div>

            <button className="primary-button" onClick={startMock}>
              Start mock →
            </button>
          </article>
        </div>

        <div className="interview-review-card">
          <div>
            <p className="eyebrow">REVIEW QUEUE</p>
            <h2>{weakIds.length} questions need work</h2>
            <p>
              Questions stay here when main-answer coverage is below 75%, guided follow-up checks are incomplete or a material error is reported. Revisit the main answer and any supplied follow-up guides.
            </p>
          </div>

          <button
            className="secondary-button"
            onClick={startWeakReview}
            disabled={!weakIds.length}
          >
            Review weak questions →
          </button>
        </div>
      </div>
    </section>
  )
}

export default InterviewPrep
