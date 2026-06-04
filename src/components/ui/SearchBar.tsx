import { useState } from 'react'
import { IconBlossomAI, IconX } from './Icons'

interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (v: string) => void
  onAISearch?: (query: string) => void
  onClear?: () => void
  selected?: boolean   // true when AI filter is active (from parent)
  className?: string
}

export default function SearchBar({
  placeholder = 'Search or ask AI...',
  value,
  onChange,
  onAISearch,
  onClear,
  selected = false,
  className = '',
}: SearchBarProps) {
  const [focused, setFocused] = useState(false)

  const isActive = focused || selected   // gray-200 bg whenever focused OR filter active

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onAISearch) onAISearch(value)
    if (e.key === 'Escape') { (e.target as HTMLInputElement).blur(); setFocused(false) }
  }

  return (
    <div className={`flex items-center gap-3 h-12 px-3 rounded-xl transition-all ${isActive ? 'bg-gray-200' : 'bg-gray-100'} ${className}`}>
      <IconBlossomAI size={18} className="text-gray-500 flex-shrink-0" />

      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm font-medium text-gray-800 placeholder-gray-400 outline-none"
      />

      {/* X circle — only when AI filter is active (selected from parent) */}
      {selected && onClear ? (
        <button
          onClick={onClear}
          className="w-5 h-5 flex items-center justify-center rounded-full bg-gray-400 hover:bg-gray-500 transition-colors flex-shrink-0"
        >
          <IconX size={10} className="text-white" />
        </button>
      ) : value.length > 0 && onAISearch ? (
        <span className="text-2xs font-semibold text-gray-400 flex-shrink-0 select-none">
          ↵ Search with AI
        </span>
      ) : null}
    </div>
  )
}
