'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './MiniSidebar.module.css'

const CARDS = {
  safety: {
    gradient: 'linear-gradient(135deg, #D4611A 0%, #E8705A 50%, #E8507B 100%)',
    emoji: '⛑️',
    title: 'Refresh your memory on essential safety tips!',
    btnText: 'Click to begin!',
    href: '/safety',
  },
  preparation: {
    gradient: 'linear-gradient(135deg, #E8705A 0%, #E8507B 50%, #C850C0 100%)',
    emoji: '🚧💪💧',
    title: 'What to remember when you ride?',
    btnText: 'Click to begin!',
    href: '/preparation',
  },
  achievements: {
    gradient: 'linear-gradient(135deg, #C850C0 0%, #7B5EA7 50%, #4158D0 100%)',
    emoji: '⭐',
    title: 'Explore your achievements!',
    btnText: 'View Awards',
    href: '/achievements',
  },
}

export default function MiniSidebar({ exclude }) {
  const router = useRouter()
  const visibleCards = Object.entries(CARDS).filter(([key]) => key !== exclude)

  return (
    <div className={styles.sidebar}>
      <div className={styles.miniCards}>
        {visibleCards.map(([key, card]) => (
          <div
            key={key}
            className={styles.miniCard}
            style={{ background: card.gradient }}
          >
            <span className={styles.emoji}>{card.emoji}</span>
            <p className={styles.cardTitle}>{card.title}</p>
            <Link href={card.href} className={styles.cardBtn}>
              {card.btnText}
            </Link>
          </div>
        ))}
      </div>
      <Link href="/roadmap" className={styles.otherTabsBtn}>
        Check out the other tabs!
      </Link>
    </div>
  )
}
