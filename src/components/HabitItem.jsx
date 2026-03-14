import styles from './HabitItem.module.css'

export default function HabitItem({ habit, completed, onToggle, delay = 0 }) {
  return (
    <li
      className={`${styles.item} ${completed ? styles.completed : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      onClick={onToggle}
      role="checkbox"
      aria-checked={completed}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onToggle() } }}
    >
      <div className={styles.check}>
        {completed && (
          <svg viewBox="0 0 16 16" fill="none" className={styles.checkIcon}>
            <polyline
              points="3 8 6.5 11.5 13 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
      <span className={styles.name}>{habit.name}</span>
    </li>
  )
}
