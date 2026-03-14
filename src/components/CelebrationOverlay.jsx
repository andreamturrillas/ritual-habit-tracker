import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import { getRandomQuote } from '../data/quotes'
import styles from './CelebrationOverlay.module.css'

export default function CelebrationOverlay({ onDismiss }) {
  const [quote] = useState(getRandomQuote)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // Elegant confetti burst in the app's palette
    const fire = (opts) =>
      confetti({
        particleCount: opts.count,
        angle: opts.angle,
        spread: opts.spread,
        origin: opts.origin,
        colors: ['#7A9EC0', '#B8D4E8', '#D4C5B0', '#A5C4A5', '#C9B8D4', '#F0E6D3'],
        startVelocity: opts.velocity ?? 40,
        decay: 0.92,
        gravity: 0.9,
        ticks: 280,
      })

    setTimeout(() => {
      fire({ count: 55, angle: 60, spread: 65, origin: { x: 0, y: 0.65 }, velocity: 45 })
      fire({ count: 55, angle: 120, spread: 65, origin: { x: 1, y: 0.65 }, velocity: 45 })
    }, 80)

    setTimeout(() => {
      fire({ count: 30, angle: 90, spread: 50, origin: { x: 0.5, y: 0.7 }, velocity: 35 })
    }, 350)
  }, [])

  const dismiss = () => {
    setLeaving(true)
    setTimeout(onDismiss, 380)
  }

  return (
    <div className={`${styles.backdrop} ${leaving ? styles.leaving : styles.entering}`} onClick={dismiss}>
      <div className={styles.card} onClick={(e) => e.stopPropagation()}>
        <p className={styles.emoji}>✦</p>
        <h2 className={styles.title}>All done.</h2>
        <p className={styles.sub}>Every habit. Every one. Today is yours.</p>

        <div className={styles.divider} />

        <blockquote className={styles.quote}>
          <p className={styles.quoteText}>"{quote.text}"</p>
          <footer className={styles.quoteAuthor}>— {quote.author}</footer>
        </blockquote>

        <button className={styles.closeBtn} onClick={dismiss}>
          Continue
        </button>
      </div>
    </div>
  )
}
