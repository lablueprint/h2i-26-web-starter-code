'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'
import styles from './page.module.css'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

export default function RouteWalkthroughPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id

  const [user, setUser] = useState(null)
  const [route, setRoute] = useState(null)
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)

  // Main flow state
  const [stepIdx, setStepIdx] = useState(0)
  const [questionIdx, setQuestionIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [wrongQuestions, setWrongQuestions] = useState([])

  // Retest state
  const [phase, setPhase] = useState('main') // 'main' | 'retest' | 'complete'
  const [retestIdx, setRetestIdx] = useState(0)
  const [retestSelected, setRetestSelected] = useState(null)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.push('/'); return }
      setUser(session.user)

      const res = await fetch(`/api/routes/${id}`)
      const data = await res.json()
      setRoute(data)
      setSteps(data.steps || [])
      setLoading(false)
    }
    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.push('/')
    })
    return () => subscription.unsubscribe()
  }, [router, id])

  const saveProgress = useCallback(async (userId) => {
    const totalQs = steps.reduce((acc, s) => acc + (s.quiz_questions?.length || 0), 0)
    const wrongCount = wrongQuestions.length
    const score = totalQs > 0 ? Math.round(((totalQs - wrongCount) / totalQs) * 100) : 100
    await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, route_id: parseInt(id), score }),
    })
  }, [id, steps, wrongQuestions])

  if (loading) {
    return <div className={styles.loading}>🚲 Loading route...</div>
  }

  const currentStep = steps[stepIdx]
  const isQuizStep = currentStep?.quiz_questions?.length > 0
  const currentQuestion = isQuizStep ? currentStep.quiz_questions[questionIdx] : null
  const totalSteps = steps.length
  const progress = totalSteps > 0 ? Math.round(((stepIdx) / totalSteps) * 100) : 0

  const handleSelectOption = (option) => {
    if (selectedOption) return
    setSelectedOption(option)
    if (!option.is_correct) {
      setWrongQuestions(prev => [...prev, currentQuestion])
    }
  }

  const handleNext = () => {
    if (!selectedOption && isQuizStep) return
    setSelectedOption(null)

    if (isQuizStep) {
      const questions = currentStep.quiz_questions
      if (questionIdx + 1 < questions.length) {
        setQuestionIdx(questionIdx + 1)
        return
      }
    }

    // Move to next step
    if (stepIdx + 1 < steps.length) {
      setStepIdx(stepIdx + 1)
      setQuestionIdx(0)
    } else {
      // All steps done
      if (wrongQuestions.length > 0) {
        setPhase('retest')
      } else {
        setPhase('complete')
        if (user) saveProgress(user.id)
      }
    }
  }

  const handleRetestSelect = (option) => {
    if (retestSelected) return
    setRetestSelected(option)
  }

  const handleRetestNext = () => {
    setRetestSelected(null)
    if (retestIdx + 1 < wrongQuestions.length) {
      setRetestIdx(retestIdx + 1)
    } else {
      setPhase('complete')
      if (user) saveProgress(user.id)
    }
  }

  // Complete screen
  if (phase === 'complete') {
    return (
      <div className={styles.page}>
        <div className={styles.completePage}>
          <div className={styles.completeCard}>
            <div className={styles.completeEmoji}>⭐🚲⭐</div>
            <h2 className={styles.completeTitle}>
              You completed {route?.name || `Route ${id}`}!
            </h2>
            <p className={styles.completeSubtitle}>Great job making it through the whole route.</p>
            <Link href="/roadmap" className={styles.completeBtn}>
              Back to Roadmap
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Retest screen
  if (phase === 'retest') {
    const retestQuestion = wrongQuestions[retestIdx]
    return (
      <div className={styles.page}>
        <div className={styles.topBar}>
          <h1 className={styles.routeTitle}>{route?.name || `Route ${id}`}</h1>
          <div className={styles.progressWrapper}>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: '95%' }} />
            </div>
          </div>
        </div>
        <div className={styles.content}>
          <div className={styles.mapPlaceholder}>
            <p className={styles.mapText}>Map coming soon</p>
          </div>
          <div className={styles.rightPanel}>
            <div className={styles.retestBanner}>
              🔄 Let's review a few questions you missed!
            </div>
            <div className={styles.quizBox}>
              <div className={styles.quizHeader}>It's Quiz Time!</div>
              <p className={styles.questionText}>{retestQuestion?.question_text}</p>
            </div>
            <div className={styles.optionsGrid}>
              {retestQuestion?.quiz_options?.map((option, i) => {
                let cls = styles.optionBtn
                if (retestSelected) {
                  if (option.is_correct) cls = `${styles.optionBtn} ${styles.correct}`
                  else if (retestSelected.id === option.id) cls = `${styles.optionBtn} ${styles.wrong}`
                }
                return (
                  <button key={option.id} className={cls} onClick={() => handleRetestSelect(option)}>
                    {OPTION_LABELS[i]}: {option.option_text}
                  </button>
                )
              })}
            </div>
            {retestSelected && (
              <button className={styles.nextBtn} onClick={handleRetestNext}>
                {retestIdx + 1 < wrongQuestions.length ? 'Next Question' : 'Finish'}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Main flow
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <h1 className={styles.routeTitle}>{route?.name || `Route ${id}`}</h1>
        <div className={styles.progressWrapper}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
          <span className={styles.progressLabel}>{stepIdx + 1} / {totalSteps}</span>
        </div>
      </div>

      {currentStep && (
        <div className={styles.content}>
          <div className={styles.mapPlaceholder}>
            <p className={styles.mapText}>Map coming soon</p>
          </div>

          <div className={styles.rightPanel}>
            {!isQuizStep ? (
              // Info step
              <div className={styles.infoCard}>
                {currentStep.title && (
                  <h2 className={styles.stepTitle}>{currentStep.title}</h2>
                )}
                <p className={styles.stepContent}>{currentStep.content}</p>
                <button className={styles.nextBtn} onClick={handleNext}>
                  Next →
                </button>
              </div>
            ) : (
              // Quiz step
              <>
                <div className={styles.quizBox}>
                  <div className={styles.quizHeader}>It's Quiz Time!</div>
                  {currentStep.title && (
                    <p className={styles.stepTitle}>{currentStep.title}</p>
                  )}
                  <p className={styles.questionText}>{currentQuestion?.question_text}</p>
                </div>
                <div className={styles.optionsGrid}>
                  {currentQuestion?.quiz_options?.map((option, i) => {
                    let cls = styles.optionBtn
                    if (selectedOption) {
                      if (option.is_correct) cls = `${styles.optionBtn} ${styles.correct}`
                      else if (selectedOption.id === option.id) cls = `${styles.optionBtn} ${styles.wrong}`
                    }
                    return (
                      <button
                        key={option.id}
                        className={cls}
                        onClick={() => handleSelectOption(option)}
                      >
                        {OPTION_LABELS[i]}: {option.option_text}
                      </button>
                    )
                  })}
                </div>
                {selectedOption && (
                  <button className={styles.nextBtn} onClick={handleNext}>
                    {stepIdx + 1 === steps.length && questionIdx + 1 === currentStep.quiz_questions.length
                      ? 'Finish'
                      : 'Next →'}
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <div className={styles.sideBikeLeft}>🚲</div>
      <div className={styles.sideBikeRight}>🚲</div>
    </div>
  )
}
