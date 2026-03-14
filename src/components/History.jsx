import { useState, useMemo } from 'react'
import ThemeToggle from './ThemeToggle'
import styles from './History.module.css'

const PERIODS = ['Week', 'Month', 'YTD']

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function getDateRange(period) {
  const today = new Date()
  const dates = []

  if (period === 'Week') {
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      dates.push(d.toISOString().slice(0, 10))
    }
  } else if (period === 'Month') {
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today)
      d.setDate(today.getDate() - i)
      dates.push(d.toISOString().slice(0, 10))
    }
  } else {
    // YTD: Jan 1 to today
    const start = new Date(today.getFullYear(), 0, 1)
    const d = new Date(start)
    while (d <= today) {
      dates.push(d.toISOString().slice(0, 10))
      d.setDate(d.getDate() + 1)
    }
  }

  return dates
}

function dayLabel(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' })[0]
}


export default function History({ habits, getStats, theme, onToggleTheme, onBack }) {
  const [period, setPeriod] = useState('Week')

  const dates = useMemo(() => getDateRange(period), [period])
  const { habitStats, fullBoardDates, completionByDate } = useMemo(
    () => getStats(dates),
    [dates, getStats]
  )

  const totalDays = dates.length
  const activeDays = completionByDate.filter((d) => d.completed > 0).length

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack} aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back
        </button>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>History</h1>

        {/* Period toggle */}
        <div className={styles.periodToggle}>
          {PERIODS.map((p) => (
            <button
              key={p}
              className={`${styles.periodBtn} ${period === p ? styles.active : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Summary cards */}
        <div className={styles.cards}>
          <div className={styles.card}>
            <span className={styles.cardValue}>{fullBoardDates.length}</span>
            <span className={styles.cardLabel}>Full boards</span>
          </div>
          <div className={styles.card}>
            <span className={styles.cardValue}>{activeDays}</span>
            <span className={styles.cardLabel}>Active days</span>
          </div>
          <div className={styles.card}>
            <span className={styles.cardValue}>
              {totalDays > 0 ? Math.round((activeDays / totalDays) * 100) : 0}%
            </span>
            <span className={styles.cardLabel}>Consistency</span>
          </div>
        </div>

        {/* Heatmap */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Daily overview</h2>
          <Heatmap key={period} period={period} completionByDate={completionByDate} />
        </section>

        {/* Per-habit stats */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Per habit</h2>
          {habits.length === 0 ? (
            <p className={styles.empty}>No habits yet.</p>
          ) : (
            <ul className={styles.habitStats}>
              {habitStats.map(({ habit, count, total }) => (
                <li key={habit.id} className={styles.habitStat}>
                  <div className={styles.habitStatTop}>
                    <span className={styles.habitStatName}>{habit.name}</span>
                    <span className={styles.habitStatCount}>
                      {count} / {total}
                    </span>
                  </div>
                  <div className={styles.habitBar}>
                    <div
                      className={styles.habitBarFill}
                      style={{ width: `${total > 0 ? (count / total) * 100 : 0}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}


function Heatmap({ period, completionByDate }) {
  if (period === 'Week') {
    return (
      <div className={styles.heatWeek}>
        {/* Day labels row */}
        <div className={styles.weekLabels}>
          {completionByDate.map((d) => (
            <span key={d.date} className={styles.weekLabel}>
              {dayLabel(d.date)}
            </span>
          ))}
        </div>
        {/* Cells row */}
        <div className={styles.weekCells}>
          {completionByDate.map((d) => (
            <HeatCell key={d.date} data={d} size="md" />
          ))}
        </div>
      </div>
    )
  }

  if (period === 'Month') {
    return (
      <div className={styles.heatMonth}>
        {completionByDate.map((d) => (
          <HeatCell key={d.date} data={d} size="sm" />
        ))}
      </div>
    )
  }

  // YTD — GitHub style: columns = weeks, rows = days (Sun–Sat)
  const first = new Date(completionByDate[0]?.date + 'T12:00:00')
  const startDow = first.getDay()
  const padded = [...Array(startDow).fill(null), ...completionByDate]

  const weeks = []
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7))
  }

  return (
    <div className={styles.heatYtd}>
      {weeks.map((week, wi) => (
        <div key={wi} className={styles.heatWeekCol}>
          {week.map((d, di) =>
            d ? (
              <HeatCell key={d.date} data={d} size="xs" />
            ) : (
              <div key={di} className={styles.heatXsPlaceholder} />
            )
          )}
        </div>
      ))}
    </div>
  )
}

function HeatCell({ data, size = 'md' }) {
  const ratio = data.total > 0 ? data.completed / data.total : 0
  const level = ratio === 0 ? 0 : ratio < 1 ? 1 : 2
  const title = `${data.date}: ${data.completed}/${data.total} habits`

  return (
    <div
      className={`${styles.heatCell} ${styles[`heatCell_${size}`]} ${styles[`level${level}`]}`}
      title={title}
      aria-label={title}
    />
  )
}
