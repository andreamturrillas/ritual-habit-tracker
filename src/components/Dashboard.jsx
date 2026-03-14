import { useState, useEffect } from 'react'
import HabitItem from './HabitItem'
import CelebrationOverlay from './CelebrationOverlay'
import ThemeToggle from './ThemeToggle'
import styles from './Dashboard.module.css'

function getGreeting() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'Good morning.'
  if (h >= 12 && h < 18) return 'Good afternoon.'
  if (h >= 18 && h < 22) return 'Good evening.'
  return 'Good night.'
}

function formatDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

export default function Dashboard({
  habits,
  isCompleted,
  toggleCompletion,
  getTodayCount,
  isFullBoard,
  theme,
  onToggleTheme,
  onOpenHistory,
  onManageHabits,
}) {
  const [celebrating, setCelebrating] = useState(false)
  const [prevCount, setPrevCount] = useState(getTodayCount())

  const todayCount = getTodayCount()

  useEffect(() => {
    if (todayCount > prevCount && isFullBoard()) {
      setCelebrating(true)
    }
    setPrevCount(todayCount)
  }, [todayCount])

  const completed = todayCount
  const total = habits.length
  const progressPct = total > 0 ? (completed / total) * 100 : 0

  return (
    <div className={styles.container}>
      {celebrating && (
        <CelebrationOverlay onDismiss={() => setCelebrating(false)} />
      )}

      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.logo}>
            <span className={styles.logoOuter} />
            <span className={styles.logoInner} />
          </div>
          <span className={styles.appName}>Ritual</span>
        </div>
        <div className={styles.headerRight}>
          <button className={styles.iconBtn} onClick={onManageHabits} title="Manage habits">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.dateBlock}>
          <p className={styles.greeting}>{getGreeting()}</p>
          <h1 className={styles.date}>{formatDate()}</h1>
        </div>

        <div className={styles.progressBlock}>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className={styles.progressLabel}>
            {completed === total && total > 0
              ? 'All complete ✓'
              : `${completed} of ${total} complete`}
          </span>
        </div>

        <ul className={styles.habitList}>
          {habits.map((h, i) => (
            <HabitItem
              key={h.id}
              habit={h}
              completed={isCompleted(h.id)}
              onToggle={() => toggleCompletion(h.id)}
              delay={i * 60}
            />
          ))}
        </ul>
      </main>

      <footer className={styles.footer}>
        <button className={styles.historyBtn} onClick={onOpenHistory}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          View history
        </button>
      </footer>
    </div>
  )
}
