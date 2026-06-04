import { IconX } from '../ui/Icons'

interface StorageBannerProps {
  usedGB: number
  totalGB: number
  onReview: () => void
  onDismiss: () => void
}

export default function StorageBanner({ usedGB, totalGB, onReview, onDismiss }: StorageBannerProps) {
  return (
    <div className="w-full h-full flex items-center gap-3 px-5 bg-[#fffbeb]">

      {/* Message */}
      <p className="flex-1 text-sm font-semibold min-w-0" style={{ color: '#b45309' }}>
        You're running out of available space. Please check{' '}
        <span className="underline">Blossom AI</span>
        {' '}suggestions for freeing up space.{' '}
        {usedGB} GB / {totalGB} GB
      </p>

      {/* Review button */}
      <button
        onClick={onReview}
        className="flex-shrink-0 px-2 py-2 rounded-lg border border-gray-800 text-sm font-semibold text-gray-800 hover:bg-amber-100 transition-colors whitespace-nowrap"
      >
        Review
      </button>

      {/* Dismiss X */}
      <button
        onClick={onDismiss}
        className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-amber-600 hover:text-amber-800 transition-colors"
      >
        <IconX size={16} />
      </button>

    </div>
  )
}
