'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'
import MiniSidebar from '../components/MiniSidebar'
import styles from './page.module.css'

export default function PreparationPage() {
  const router = useRouter()
  const [gearItems, setGearItems] = useState([])
  const [checked, setChecked] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.push('/'); return }

      const res = await fetch('/api/gear')
      const data = await res.json()
      setGearItems(Array.isArray(data) ? data : [])
      setLoading(false)
    }
    init()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) router.push('/')
    })
    return () => subscription.unsubscribe()
  }, [router])

  const toggleCheck = (id) => {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  if (loading) {
    return <div className={styles.loading}>🚲 Loading...</div>
  }

  return (
    <div className={styles.page}>
      <div className={styles.topRow}>
        <div className={styles.headerCard}>
          <div className={styles.headerIcons}>
            <span>🚧</span>
            <span>💪</span>
            <span>💧</span>
          </div>
          <div className={styles.headerContent}>
            <h1 className={styles.headerTitle}>
              Here's everything you need to remember for your epic ride!
            </h1>
            <button className={styles.headerBtn}>Preparation is precaution!</button>
          </div>
        </div>
        <MiniSidebar exclude="preparation" />
      </div>

      <div className={styles.checklistSection}>
        <div className={styles.checklistCard}>
          {gearItems.length === 0 ? (
            <p className={styles.emptyText}>No gear items found. Check back soon!</p>
          ) : (
            gearItems.map((item) => (
              <label key={item.id} className={styles.checkItem}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={!!checked[item.id]}
                  onChange={() => toggleCheck(item.id)}
                />
                <span className={`${styles.itemText} ${checked[item.id] ? styles.itemChecked : ''}`}>
                  <span className={styles.itemName}>{item.name}</span>
                  {item.description && (
                    <span className={styles.itemDesc}> — {item.description}</span>
                  )}
                </span>
              </label>
            ))
          )}
        </div>
      </div>

      <div className={styles.bottomDecoration}>
        <div className={styles.bottomRoad} />
        <span className={styles.bikeDecor}>🚲</span>
      </div>
      <div className={styles.bottomBikes}>{'🚲 '.repeat(12)}</div>
    </div>
  )
}
