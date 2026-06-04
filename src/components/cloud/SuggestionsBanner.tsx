import { IconX } from '../ui/Icons'

interface SuggestionsBannerProps {
  count: number
  onReview: () => void
  onDismiss: () => void
}

export default function SuggestionsBanner({ count, onReview, onDismiss }: SuggestionsBannerProps) {
  return (
    <div className="w-full h-full flex items-center gap-3 px-4 bg-[#eff6ff]">
      {/* Message */}
      <p className="flex-1 text-sm font-semibold text-[#1d4ed8] min-w-0">
        You have {count} pending {count === 1 ? 'suggestion' : 'suggestions'} on your files from your team.
      </p>

      {/* Review button */}
      <button
        onClick={onReview}
        className="flex-shrink-0 px-2 py-2 rounded-lg border border-[#001d3d] text-sm font-semibold text-[#001d3d] hover:bg-blue-100 transition-colors whitespace-nowrap"
      >
        Review suggestions
      </button>

      {/* Close */}
      <button
        onClick={onDismiss}
        className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-[#1d4ed8] hover:text-blue-900 transition-colors"
      >
        <IconX size={16} />
      </button>
    </div>
  )
}
