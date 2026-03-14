import { useState, useRef, useEffect } from 'react'
import { suggestions } from '../data/suggestions'
import styles from './HabitSetup.module.css'

export default function HabitSetup({ habits, addHabit, removeHabit, onComplete, isEdit }) {
  const [input, setInput] = useState('')
  const [filtered, setFiltered] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (input.trim().length < 1) {
      setFiltered([])
      setShowSuggestions(false)
      return
    }
    const q = input.toLowerCase()
    const results = suggestions
      .filter((s) => s.toLowerCase().includes(q) && !habits.some((h) => h.name.toLowerCase() === s.toLowerCase()))
      .slice(0, 5)
    setFiltered(results)
    setShowSuggestions(results.length > 0)
  }, [input, habits])

  const handleAdd = (name = input) => {
    const trimmed = name.trim()
    if (!trimmed) return
    if (habits.length >= 5) {
      setError('Maximum 5 habits reached.')
      return
    }
    if (habits.some((h) => h.name.toLowerCase() === trimmed.toLowerCase())) {
      setError('You already have this habit.')
      return
    }
    addHabit(trimmed)
    setInput('')
    setError('')
    setShowSuggestions(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  const canSubmit = habits.length > 0

  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <span className={styles.logoOuter} />
            <span className={styles.logoInner} />
          </div>
          <h1 className={styles.title}>{isEdit ? 'Manage habits' : 'Your habits'}</h1>
          <p className={styles.subtitle}>
            {isEdit
              ? 'Add or remove habits from your daily ritual.'
              : 'Choose up to 5 habits to track every day.'}
          </p>
        </div>

        <div className={styles.inputWrap}>
          <div className={styles.inputRow}>
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              placeholder="Add a habit…"
              value={input}
              onChange={(e) => { setInput(e.target.value); setError('') }}
              onKeyDown={handleKeyDown}
              disabled={habits.length >= 5}
              maxLength={40}
            />
            <button
              className={styles.addBtn}
              onClick={() => handleAdd()}
              disabled={!input.trim() || habits.length >= 5}
              aria-label="Add habit"
            >
              +
            </button>
          </div>

          {showSuggestions && (
            <ul className={styles.suggestions}>
              {filtered.map((s) => (
                <li key={s}>
                  <button
                    className={styles.suggestion}
                    onMouseDown={(e) => { e.preventDefault(); handleAdd(s) }}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {error && <p className={styles.error}>{error}</p>}
        </div>

        <ul className={styles.habitList}>
          {habits.map((h, i) => (
            <li key={h.id} className={styles.habitItem} style={{ animationDelay: `${i * 60}ms` }}>
              <span className={styles.habitDot} />
              <span className={styles.habitName}>{h.name}</span>
              <button
                className={styles.removeBtn}
                onClick={() => removeHabit(h.id)}
                aria-label={`Remove ${h.name}`}
              >
                ×
              </button>
            </li>
          ))}
          {habits.length === 0 && (
            <li className={styles.empty}>No habits yet. Add your first one above.</li>
          )}
        </ul>

        <div className={styles.footer}>
          <span className={styles.count}>{habits.length} / 5</span>
          <button className={styles.doneBtn} onClick={onComplete} disabled={!canSubmit}>
            {isEdit ? 'Save' : 'Start tracking'} →
          </button>
        </div>
      </div>
    </div>
  )
}
