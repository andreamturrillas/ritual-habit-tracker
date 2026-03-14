import { useState, useCallback } from 'react'

const KEY = 'ritual_completions'

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

function save(completions) {
  localStorage.setItem(KEY, JSON.stringify(completions))
}

export function useCompletions(habits) {
  const [completions, setCompletions] = useState(load)

  const toggleCompletion = useCallback((habitId) => {
    const today = todayStr()
    setCompletions((prev) => {
      const exists = prev.some((c) => c.date === today && c.habitId === habitId)
      const next = exists
        ? prev.filter((c) => !(c.date === today && c.habitId === habitId))
        : [...prev, { date: today, habitId }]
      save(next)
      return next
    })
  }, [])

  const isCompleted = useCallback(
    (habitId, date = todayStr()) => completions.some((c) => c.date === date && c.habitId === habitId),
    [completions]
  )

  const getTodayCount = useCallback(() => {
    const today = todayStr()
    return completions.filter((c) => c.date === today).length
  }, [completions])

  const isFullBoard = useCallback(
    (date = todayStr()) => {
      if (habits.length === 0) return false
      return habits.every((h) => completions.some((c) => c.date === date && c.habitId === h.id))
    },
    [completions, habits]
  )

  // Returns completion data for history view
  const getStats = useCallback(
    (dates) => {
      const habitStats = habits.map((h) => ({
        habit: h,
        count: dates.filter((d) => completions.some((c) => c.date === d && c.habitId === h.id)).length,
        total: dates.length,
      }))

      const fullBoardDates = dates.filter((d) =>
        habits.length > 0 && habits.every((h) => completions.some((c) => c.date === d && c.habitId === h.id))
      )

      const completionByDate = dates.map((d) => ({
        date: d,
        completed: completions.filter((c) => c.date === d && habits.some((h) => h.id === c.habitId)).length,
        total: habits.length,
      }))

      return { habitStats, fullBoardDates, completionByDate }
    },
    [completions, habits]
  )

  return { completions, toggleCompletion, isCompleted, getTodayCount, isFullBoard, getStats }
}
