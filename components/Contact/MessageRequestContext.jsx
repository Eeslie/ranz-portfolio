'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const MessageRequestContext = createContext(null)

export function useMessageRequest() {
  const ctx = useContext(MessageRequestContext)
  if (!ctx) {
    throw new Error('useMessageRequest must be used within MessageRequestProvider')
  }
  return ctx
}

export function MessageRequestProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const openModal = useCallback(() => setOpen(true), [])
  const closeModal = useCallback(() => setOpen(false), [])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timer)
  }, [toast])

  return (
    <MessageRequestContext.Provider value={{ open, openModal, closeModal, showToast }}>
      {children}
      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 left-1/2 z-[2000] -translate-x-1/2 rounded-full px-5 py-3 text-sm font-medium tracking-[0.02em] shadow-lg ${
            toast.type === 'error'
              ? 'bg-red-700 text-white'
              : 'bg-stone-900 text-white'
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </MessageRequestContext.Provider>
  )
}
