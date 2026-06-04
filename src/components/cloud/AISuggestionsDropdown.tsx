import { IconBlossomAI, IconX } from '../ui/Icons'

export interface SuggestionItem {
  label: string
  description: string
  filterLabel: string
  fn: (f: import('../../types/cloud').CloudFile) => boolean
}

interface AISuggestionsDropdownProps {
  query: string
  suggestions: SuggestionItem[]
  onAccept: (item: SuggestionItem) => void
  onClose: () => void
}

export default function AISuggestionsDropdown({
  query,
  suggestions,
  onAccept,
  onClose,
}: AISuggestionsDropdownProps) {
  return (
    <div className="absolute z-40 left-0 right-0 top-[calc(100%+6px)] bg-white rounded-2xl shadow-modal border border-gray-100 overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <IconBlossomAI size={13} className="text-brand flex-shrink-0" />
          <span className="text-xs font-semibold text-gray-800">AI suggestions</span>
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <IconX size={13} />
        </button>
      </div>

      {/* Subtitle */}
      <p className="px-4 pt-3 pb-1 text-xs font-medium text-gray-400">
        No exact match for{' '}
        <span className="text-gray-600 font-semibold">"{query}"</span>
        . Blossom AI found these related results:
      </p>

      {/* Suggestions list */}
      <div className="px-3 pb-3 pt-1 flex flex-col gap-0.5">
        {suggestions.map(s => (
          <button
            key={s.label}
            onClick={() => onAccept(s)}
            className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-left w-full"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800">{s.label}</p>
              <p className="text-xs font-medium text-gray-400 mt-0.5">{s.description}</p>
            </div>
          </button>
        ))}
      </div>

    </div>
  )
}
