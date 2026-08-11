'use client'

import { useEffect, useState } from 'react'
import { useMessageRequest } from '@/components/Contact/MessageRequestContext'

const CONTACT_EMAIL = 'ranzgsilvestre@gmail.com'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  description: '',
}

export default function MessageRequestModal() {
  const { open, closeModal, showToast } = useMessageRequest()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeModal()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, closeModal])

  if (!open) return null

  const onChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          description: form.description,
          _subject: `Portfolio message: ${form.subject}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to send')
      }

      setForm(initialForm)
      closeModal()
      showToast('Message was sent. Thanks for reaching out!')
    } catch {
      showToast('Could not send the message. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[1900] flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-stone-900/45 backdrop-blur-[2px]"
        aria-label="Close message form"
        onClick={closeModal}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-request-title"
        className="relative z-10 max-h-[min(92dvh,40rem)] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-stone-200 bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6 md:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-stone-400">Message request</p>
            <h3
              id="message-request-title"
              className="mt-1 font-serif text-2xl tracking-[0.02em] text-stone-900"
            >
              Let&apos;s talk
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="rounded-full border border-stone-200 px-3 py-1 text-sm text-stone-500 transition hover:border-stone-400 hover:text-stone-900"
          >
            Close
          </button>
        </div>

        <form className="space-y-4" onSubmit={onSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium tracking-[0.03em] text-stone-700">
              Name
            </span>
            <input
              required
              name="name"
              value={form.name}
              onChange={onChange}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm tracking-[0.02em] text-stone-900 outline-none transition focus:border-stone-400 focus:bg-white"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium tracking-[0.03em] text-stone-700">
              Email
            </span>
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm tracking-[0.02em] text-stone-900 outline-none transition focus:border-stone-400 focus:bg-white"
              placeholder="you@email.com"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium tracking-[0.03em] text-stone-700">
              Subject
            </span>
            <input
              required
              name="subject"
              value={form.subject}
              onChange={onChange}
              className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm tracking-[0.02em] text-stone-900 outline-none transition focus:border-stone-400 focus:bg-white"
              placeholder="What is this about?"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium tracking-[0.03em] text-stone-700">
              Description
            </span>
            <textarea
              required
              name="description"
              value={form.description}
              onChange={onChange}
              rows={5}
              className="w-full resize-y rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm tracking-[0.02em] text-stone-900 outline-none transition focus:border-stone-400 focus:bg-white"
              placeholder="Tell me about your project or request…"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-stone-900 px-5 py-3 text-sm font-medium tracking-[0.04em] text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </div>
  )
}
