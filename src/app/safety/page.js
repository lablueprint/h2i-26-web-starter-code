'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'
import MiniSidebar from '../components/MiniSidebar'
import styles from './page.module.css'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

export default function SafetyPage() {
  const router = useRouter()
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [started, setStarted] = useState(false)

  const [qIdx, setQIdx] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [wrongQuestions, setWrongQuestions] = useState([])
  const [phase, setPhase] = useState('main') // 'main' | 'retest' | 'complete'
  const [retestIdx, setRetestIdx] = useState(0)
  const [retestSelected, setRetestSelected] = useState(null)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.push('/'); return }

      const res = await fetch('/api/quiz')
      const data = await res.json()
      setQuestions(Array.isArray(data) ? data : [])
      setLoading(false)
    }
    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.push('/')
    })
    return () => subscription.unsubscribe()
  }, [router])

  if (loading) {
    return <div className={styles.loading}>🚲 Loading...</div>
  }

  const currentQuestion = questions[qIdx]

  const handleSelect = (option) => {
    if (selectedOption) return
    setSelectedOption(option)
    if (!option.is_correct) {
      setWrongQuestions(prev => [...prev, questions[qIdx]])
    }
  }

  const handleNext = () => {
    setSelectedOption(null)
    if (qIdx + 1 < questions.length) {
      setQIdx(qIdx + 1)
    } else {
      if (wrongQuestions.length > 0) setPhase('retest')
      else setPhase('complete')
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
    }
  }

  if (phase === 'complete') {
    return (
      <div className={styles.page}>
        <div className={styles.topRow}>
          <div className={styles.headerCard} style={{ background: 'linear-gradient(135deg, #D4611A, #E8507B)' }}>
            <div>
              <h1 className={styles.headerTitle}>Safety Tip Refresher Complete!</h1>
              <p className={styles.headerSub}>You're ready to ride safely 🚲</p>
            </div>
            <span className={styles.headerEmoji}>⛑️</span>
          </div>
          <MiniSidebar exclude="safety" />
        </div>
        <div className={styles.completeSection}>
          <div className={styles.completeCard}>
            <span className={styles.completeEmoji}>🏆</span>
            <p className={styles.completeText}>Great job! You reviewed all the safety tips.</p>
          </div>
        </div>
        <div className={styles.bottomBikes}>{'🚲 '.repeat(12)}</div>
      </div>
    )
  }

  const activeQuestion = phase === 'retest' ? wrongQuestions[retestIdx] : currentQuestion
  const activeSelected = phase === 'retest' ? retestSelected : selectedOption
  const handleActiveSelect = phase === 'retest' ? handleRetestSelect : handleSelect
  const handleActiveNext = phase === 'retest' ? handleRetestNext : handleNext

  return (
    <div className={styles.page}>
      <div className={styles.topRow}>
        <div className={styles.headerCard} style={{ background: 'linear-gradient(135deg, #D4611A, #E8705A, #E8507B)' }}>
          <div className={styles.headerContent}>
            <h1 className={styles.headerTitle}>
              {started
                ? phase === 'retest'
                  ? "🔄 Review time! Let's revisit some questions."
                  : 'Welcome to the Safety Tip Refresher!'
                : 'Welcome to the Safety Tip Refresher!'}
            </h1>
            {!started && (
              <p className={styles.headerSub}>Learn to ride your bike safely in the city!</p>
            )}
            {!started && (
              <button className={styles.startBtn} onClick={() => setStarted(true)}>
                Ready? Let's cycle!
              </button>
            )}
          </div>
          <span className={styles.headerEmoji}>⛑️</span>
        </div>
        <MiniSidebar exclude="safety" />
      </div>

      {started && activeQuestion && questions.length > 0 ? (
        <div className={styles.quizSection}>
          <div className={styles.quizLeft}>
            <div className={styles.quizBox}>
              <div className={styles.quizHeader}>It's Quiz Time!</div>
              <p className={styles.questionText}>{activeQuestion.question_text}</p>
            </div>
          </div>
          <div className={styles.quizRight}>
            <div className={styles.optionsGrid}>
              {activeQuestion.quiz_options?.map((option, i) => {
                let cls = styles.optionBtn
                if (activeSelected) {
                  if (option.is_correct) cls = `${styles.optionBtn} ${styles.correct}`
                  else if (activeSelected.id === option.id) cls = `${styles.optionBtn} ${styles.wrong}`
                }
                return (
                  <button key={option.id} className={cls} onClick={() => handleActiveSelect(option)}>
                    {OPTION_LABELS[i]}: {option.option_text}
                  </button>
                )
              })}
            </div>
            {activeSelected && (
              <button className={styles.nextBtn} onClick={handleActiveNext}>
                {phase === 'retest'
                  ? retestIdx + 1 < wrongQuestions.length ? 'Next →' : 'Finish'
                  : qIdx + 1 < questions.length ? 'Next →' : 'Finish'}
              </button>
            )}
          </div>
        </div>
      ) : started && questions.length === 0 ? (
        <div className={styles.emptySection}>
          <p className={styles.emptyText}>No quiz questions available yet. Check back soon!</p>
        </div>
      ) : null}

      <div className={styles.bottomDecoration}>
        <div className={styles.bottomRoad} />
        <span className={styles.helmetDecor}>⛑️</span>
      </div>
      <div className={styles.bottomBikes}>{'🚲 '.repeat(12)}</div>
    </div>
  )
}
