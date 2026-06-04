import type { ReactNode } from 'react'
import { IconChevronDown } from './Icons'

/* ── Choice chip (tabs row) ─────────────────────────────────────── */
interface ChoiceChipProps {
  label: string
  active?: boolean
  onClick: () => void
}
export function ChoiceChip({ label, active, onClick }: ChoiceChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        h-8 px-3 rounded-2xl text-sm font-semibold whitespace-nowrap transition-colors
        ${active
          ? 'bg-gray-800 text-white'
          : 'bg-[#f3f6f9] text-gray-800 hover:bg-gray-200'}
      `}
    >
      {label}
    </button>
  )
}

/* ── Filter chip (dropdown trigger) ─────────────────────────────── */
interface FilterChipProps {
  label: string
  active?: boolean
  onClick: () => void
}
export function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-3 h-8 p-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors
        ${active
          ? 'bg-brand/10 border border-brand text-brand'
          : 'bg-white border border-[#bcccde] text-gray-800 hover:bg-gray-50'}
      `}
    >
      {label}
      <IconChevronDown size={20} className="flex-shrink-0" />
    </button>
  )
}

/* ── Action chip (role pill / new button) ───────────────────────── */
interface ActionChipProps {
  label: string
  icon?: ReactNode
  onClick?: () => void
  className?: string
  showChevron?: boolean
}
export function ActionChip({ label, icon, onClick, className = '', showChevron }: ActionChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-1 h-8 px-2 rounded-2xl border-2 border-white
        bg-gray-100 text-sm font-semibold text-gray-800 whitespace-nowrap transition-colors hover:bg-gray-200
        ${className}
      `}
    >
      {icon}
      <span className="px-1">{label}</span>
      {showChevron && <IconChevronDown size={16} className="text-gray-500" />}
    </button>
  )
}
