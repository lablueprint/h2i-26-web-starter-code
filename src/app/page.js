'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from './lib/supabase'
import styles from './page.module.css'

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push('/roadmap')
    })
  }, [router])

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/roadmap` },
    })
  }

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.branding}>
          <h1 className={styles.title}>Route Kitchen</h1>
          <p className={styles.subtitle}>
            A Companion App for<br />
            the Bicycle Kitchen® in Sunny<br />
            Los Angeles
          </p>
          <div className={styles.divider} />
          <p className={styles.tagline}>Learn. Ride. Explore.</p>
        </div>
        <div className={styles.roadDecoration}>
          <div className={styles.road} />
          <div className={styles.roadBikes}>
            🚲 🚲 🚲 🚲 🚲 🚲
          </div>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.bikeCluster}>
          <div className={styles.bikeRow}>
            <span className={styles.bigBike}>🚲</span>
            <span className={styles.bigBike}>🚲</span>
            <span className={styles.bigBike}>🚲</span>
          </div>
          <div className={styles.bikeRow}>
            <span className={styles.bigBike}>🚲</span>
            <span className={styles.bigBike}>🚲</span>
          </div>
          <div className={styles.bikeRow}>
            <span className={styles.bigBike}>🚲</span>
            <span className={styles.bigBike}>🚲</span>
            <span className={styles.bigBike}>🚲</span>
          </div>
        </div>

        <div className={styles.buttons}>
          <button onClick={handleGoogleSignIn} className={styles.googleBtn}>
            Sign Up With Google
          </button>
        </div>
      </div>

      <div className={styles.bottomBikes}>
        {'🚲 '.repeat(12)}
      </div>
    </div>
  )
}
