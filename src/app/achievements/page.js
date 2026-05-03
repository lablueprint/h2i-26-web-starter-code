'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'
import MiniSidebar from '../components/MiniSidebar'
import styles from './page.module.css'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function AchievementsPage() {
  const router = useRouter()
  const [progress, setProgress] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.push('/'); return }

      const res = await fetch(`/api/progress?user_id=${session.user.id}`)
      const data = await res.json()
      setProgress(Array.isArray(data) ? data : [])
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

  return (
    <div className={styles.page}>
      <div className={styles.topRow}>
        <div className={styles.headerCard}>
          <div className={styles.headerContent}>
            <h1 className={styles.headerTitle}>Medal Gallery</h1>
            <p className={styles.headerSub}>View all your awards here!</p>
            <button className={styles.headerBtn}>You're a Cycling Pro!</button>
          </div>
          <span className={styles.headerEmoji}>⭐</span>
        </div>
        <MiniSidebar exclude="achievements" />
      </div>

      <div className={styles.achievementsSection}>
        {progress.length === 0 ? (
          <div className={styles.emptyCard}>
            <span className={styles.emptyEmoji}>🚲</span>
            <p className={styles.emptyTitle}>No achievements yet!</p>
            <p className={styles.emptySub}>Complete a route on the roadmap to earn your first award.</p>
          </div>
        ) : (
          <div className={styles.achievementsGrid}>
            {progress.map((item) => (
              <div key={item.id} className={styles.achievementCard}>
                <span className={styles.achievementEmoji}>🏅</span>
                <p className={styles.achievementRoute}>
                  {item.routes?.name || `Route #${item.route_id}`} Unlocked
                </p>
                <p className={styles.achievementDate}>{formatDate(item.completed_at)}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.bikeDecor}>🚲</div>
      <div className={styles.bottomBikes}>{'🚲 '.repeat(12)}</div>
    </div>
  )
}
