import { useEffect, useState } from 'react'
import { IconX } from '../ui/Icons'

/* ── Types ────────────────────────────────────────────────────────── */
export type ToastVariant = 'success' | 'error'

export interface ToastData {
  id: string
  variant: ToastVariant
  message: string
}

/* ── Variant tokens — matching Blossom design system ─────────────── */
const VARIANT_STYLES: Record<ToastVariant, { bg: string; text: string; iconColor: string }> = {
  success: {
    bg:        'bg-[#ecfdf5]',
    text:      'text-[#047857]',
    iconColor: 'text-[#047857]',
  },
  error: {
    bg:        'bg-[#fef2f2]',
    text:      'text-[#b91c1c]',
    iconColor: 'text-[#b91c1c]',
  },
}

/* ── Single Toast item ────────────────────────────────────────────── */
interface ToastItemProps {
  toast: ToastData
  onDismiss: (id: string) => void
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  /* Slide up on mount */
  useEffect(() => {
    const raf = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(raf)
  }, [])

  /* Auto-dismiss after 3.5 s */
  useEffect(() => {
    const t = setTimeout(dismiss, 3500)
    return () => clearTimeout(t)
  }, [])

  function dismiss() {
    setLeaving(true)
    setTimeout(() => onDismiss(toast.id), 280)
  }

  const s = VARIANT_STYLES[toast.variant]

  return (
    <div
      style={{
        transform: visible && !leaving ? 'translateY(0)' : 'translateY(20px)',
        opacity:   visible && !leaving ? 1 : 0,
        transition: 'transform 0.28s cubic-bezier(0.34, 1.4, 0.64, 1), opacity 0.22s ease',
      }}
      className={`
        flex items-start gap-3 w-[854px] p-4 rounded-xl
        shadow-modal ${s.bg}
      `}
    >
      {/* Message */}
      <p className={`flex-1 text-sm font-semibold leading-[18px] ${s.text}`}>
        {toast.message}
      </p>

      {/* Close */}
      <button
        onClick={dismiss}
        className={`flex-shrink-0 w-5 h-5 flex items-center justify-center transition-opacity hover:opacity-70 ${s.iconColor}`}
      >
        <IconX size={16} />
      </button>
    </div>
  )
}

/* ── Toast container — bottom-center ─────────────────────────────── */
interface ToastContainerProps {
  toasts: ToastData[]
  onDismiss: (id: string) => void
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem toast={t} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  )
}

/* ── Hook ─────────────────────────────────────────────────────────── */
let _id = 0

export function useToast() {
  const [toasts, setToasts] = useState<ToastData[]>([])

  const dismiss = (id: string) =>
    setToasts(prev => prev.filter(t => t.id !== id))

  const showToast = (variant: ToastVariant, message: string) => {
    const id = `toast-${++_id}`
    setToasts(prev => [...prev, { id, variant, message }])
  }

  const success = (message: string) => showToast('success', message)
  const error   = (message: string) => showToast('error',   message)

  return { toasts, dismiss, success, error }
}
