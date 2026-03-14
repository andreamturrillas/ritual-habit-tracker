import { useState, useEffect } from 'react'
import { useTheme } from './hooks/useTheme'
import { useHabits } from './hooks/useHabits'
import { useCompletions } from './hooks/useCompletions'
import Onboarding from './components/Onboarding'
import HabitSetup from './components/HabitSetup'
import Dashboard from './components/Dashboard'
import History from './components/History'

export default function App() {
  const [view, setView] = useState(null)
  const { theme, toggleTheme } = useTheme()
  const { habits, addHabit, removeHabit } = useHabits()
  const { completions, toggleCompletion, isCompleted, getTodayCount, isFullBoard, getStats } =
    useCompletions(habits)

  useEffect(() => {
    const onboarded = localStorage.getItem('ritual_onboarded')
    if (!onboarded) {
      setView('onboarding')
    } else if (habits.length === 0) {
      setView('setup')
    } else {
      setView('dashboard')
    }
  }, [])

  if (!view) return null

  const nav = (v) => setView(v)

  return (
    <div data-theme={theme} style={{ height: '100%' }}>
      {view === 'onboarding' && (
        <Onboarding
          onComplete={() => {
            localStorage.setItem('ritual_onboarded', 'true')
            nav('setup')
          }}
        />
      )}

      {view === 'setup' && (
        <HabitSetup
          habits={habits}
          addHabit={addHabit}
          removeHabit={removeHabit}
          onComplete={() => nav('dashboard')}
          isEdit={habits.length > 0}
        />
      )}

      {view === 'dashboard' && (
        <Dashboard
          habits={habits}
          isCompleted={isCompleted}
          toggleCompletion={toggleCompletion}
          getTodayCount={getTodayCount}
          isFullBoard={isFullBoard}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenHistory={() => nav('history')}
          onManageHabits={() => nav('setup')}
        />
      )}

      {view === 'history' && (
        <History
          habits={habits}
          getStats={getStats}
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => nav('dashboard')}
        />
      )}
    </div>
  )
}
