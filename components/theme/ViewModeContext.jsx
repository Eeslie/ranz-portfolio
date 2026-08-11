'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const ViewModeContext = createContext(null)

export function useViewMode() {
  const ctx = useContext(ViewModeContext)
  if (!ctx) throw new Error('useViewMode must be used within ViewModeProvider')
  return ctx
}

export function ViewModeProvider({ children }) {
  const [mode, setMode] = useState('works')
  const isDark = mode === 'story'

  const goWorks = useCallback(() => {
    setMode('works')
  }, [])

  const goStory = useCallback(() => {
    setMode('story')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark-story', isDark)
    document.body.classList.toggle('dark-story', isDark)
  }, [isDark])

  const value = useMemo(
    () => ({ mode, isDark, setMode, goWorks, goStory }),
    [mode, isDark, goWorks, goStory]
  )

  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>
}
