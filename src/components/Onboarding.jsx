import { useState } from 'react'
import styles from './Onboarding.module.css'

export default function Onboarding({ onComplete }) {
  const [leaving, setLeaving] = useState(false)

  const handleStart = () => {
    setLeaving(true)
    setTimeout(onComplete, 480)
  }

  return (
    <div className={`${styles.container} ${leaving ? styles.leaving : styles.entering}`}>
      <div className={styles.content}>
        <div className={styles.logoWrap}>
          <div className={styles.logo}>
            <span className={styles.logoOuter} />
            <span className={styles.logoInner} />
          </div>
        </div>

        <h1 className={styles.title}>Ritual</h1>
        <p className={styles.tagline}>Small habits. Big life.</p>

        <div className={styles.divider} />

        <p className={styles.description}>
          Choose up to five habits to show up for every day. Complete them all and watch your
          consistency grow over time.
        </p>

        <button className={styles.button} onClick={handleStart}>
          Begin
        </button>
      </div>
    </div>
  )
}
