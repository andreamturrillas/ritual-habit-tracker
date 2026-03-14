import { useState, useCallback } from 'react'

const KEY = 'ritual_habits'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

function save(habits) {
  localStorage.setItem(KEY, JSON.stringify(habits))
}

export function useHabits() {
  const [habits, setHabits] = useState(load)

  const addHabit = useCallback((name) => {
    const trimmed = name.trim()
    if (!trimmed) return false
    setHabits((prev) => {
      if (prev.length >= 5) return prev
      if (prev.some((h) => h.name.toLowerCase() === trimmed.toLowerCase())) return prev
      const next = [
        ...prev,
        { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: trimmed, createdAt: new Date().toISOString() },
      ]
      save(next)
      return next
    })
    return true
  }, [])

  const removeHabit = useCallback((id) => {
    setHabits((prev) => {
      const next = prev.filter((h) => h.id !== id)
      save(next)
      return next
    })
  }, [])

  const reorderHabits = useCallback((reordered) => {
    save(reordered)
    setHabits(reordered)
  }, [])

  return { habits, addHabit, removeHabit, reorderHabits }
}
