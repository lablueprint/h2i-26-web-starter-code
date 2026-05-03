'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '../lib/supabase'
import styles from './page.module.css'

const SIDEBAR_CARDS = [
  {
    gradient: 'linear-gradient(135deg, #D4611A 0%, #E8705A 50%, #E8507B 100%)',
    emoji: '⛑️',
    title: 'Refresh your memory on essential safety tips!',
    btnText: 'Click to begin!',
    href: '/safety',
  },
  {
    gradient: 'linear-gradient(135deg, #E8705A 0%, #E8507B 50%, #C850C0 100%)',
    emoji: '🚧💪💧',
    title: 'What to remember when you ride?',
    btnText: 'Click to begin!',
    href: '/preparation',
  },
  {
    gradient: 'linear-gradient(135deg, #C850C0 0%, #7B5EA7 50%, #4158D0 100%)',
    emoji: '⭐',
    title: 'Explore your achievements!',
    btnText: 'View Awards',
    href: '/achievements',
  },
]

// Approximate positions on the S-curve SVG road
const NODE_POSITIONS = [
  { x: 58, y: 22 },  // Route 1 – upper curve
  { x: 47, y: 52 },  // Route 2 – middle
  { x: 42, y: 82 },  // Route 3 – lower
]

export default function RoadmapPage() {
  const router = useRouter()
  const [routes, setRoutes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push('/')
        return
      }
      fetchRoutes()
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.push('/')
    })
    return () => subscription.unsubscribe()
  }, [router])

  const fetchRoutes = async () => {
    const res = await fetch('/api/routes')
    const data = await res.json()
    setRoutes(Array.isArray(data) ? data : [])
    setLoading(false)
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <span>🚲 Loading your roadmap...</span>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.headerCard}>
          <span className={styles.headerText}>Ready to begin your journey?</span>
          <div className={styles.route1Badge}>Route 1</div>
        </div>

        <div className={styles.roadWrapper}>
          {/* Winding road SVG */}
          <svg
            viewBox="0 0 380 680"
            className={styles.roadSvg}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Road shadow */}
            <path
              d="M 210,10 C 330,90 50,260 185,380 C 320,495 55,590 185,670"
              stroke="#1a1a1a"
              strokeWidth="74"
              fill="none"
              strokeLinecap="round"
            />
            {/* Main road */}
            <path
              d="M 210,10 C 330,90 50,260 185,380 C 320,495 55,590 185,670"
              stroke="#2d2d2d"
              strokeWidth="68"
              fill="none"
              strokeLinecap="round"
            />
            {/* Center dashes */}
            <path
              d="M 210,10 C 330,90 50,260 185,380 C 320,495 55,590 185,670"
              stroke="#666"
              strokeWidth="3"
              fill="none"
              strokeDasharray="28 18"
              strokeLinecap="round"
            />
          </svg>

          {/* Route nodes overlaid */}
          {routes.map((route, i) => {
            const pos = NODE_POSITIONS[i] || { x: 50, y: 50 }
            const isLocked = route.is_locked
            return (
              <div
                key={route.id}
                className={`${styles.routeNode} ${isLocked ? styles.locked : styles.unlocked}`}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              >
                {isLocked ? (
                  <span className={styles.nodeName}>{route.name || `Route ${i + 1}`}</span>
                ) : (
                  <Link href={`/roadmap/${route.id}`} className={styles.nodeLink}>
                    {route.name || `Route ${i + 1}`}
                  </Link>
                )}
                {isLocked && <span className={styles.lockIcon}>🔒</span>}
              </div>
            )
          })}

          {/* Decorations */}
          <div className={styles.starDecoration} style={{ left: '20%', top: '88%' }}>⭐</div>
          <div className={styles.gemDecoration} style={{ left: '68%', top: '60%' }}>💎</div>
        </div>

        <p className={styles.hint}>Complete routes to unlock newer ones!</p>
      </div>

      <div className={styles.right}>
        {SIDEBAR_CARDS.map((card, i) => (
          <div
            key={i}
            className={styles.sideCard}
            style={{ background: card.gradient }}
          >
            <div className={styles.sideCardContent}>
              <p className={styles.sideCardTitle}>{card.title}</p>
              <Link href={card.href} className={styles.sideCardBtn}>
                {card.btnText}
              </Link>
            </div>
            <span className={styles.sideCardEmoji}>{card.emoji}</span>
          </div>
        ))}
      </div>

      <div className={styles.bottomBikes}>
        {'🚲 '.repeat(10)}
      </div>
    </div>
  )
}
