import { IconChevronLeft, IconChevronRight } from '../ui/Icons'

interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  perPage: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, totalItems, perPage, onChange }: PaginationProps) {
  const from = totalItems === 0 ? 0 : (page - 1) * perPage + 1
  const to   = Math.min(page * perPage, totalItems)

  return (
    <div className="flex items-center justify-between px-6 py-3 bg-white border-t border-gray-200">
      {/* "Showing X to Y of Z Files" — numbers bold, rest medium */}
      <p className="text-sm font-medium text-gray-800">
        Showing{' '}
        <span className="font-semibold">{from}</span>
        {' '}to{' '}
        <span className="font-semibold">{to}</span>
        {' '}of{' '}
        <span className="font-semibold">{totalItems}</span>
        {' '}Files
      </p>

      {/* Prev / Next chevrons */}
      <div className="flex items-center gap-3">
        <button
          disabled={page === 1}
          onClick={() => onChange(page - 1)}
          className="w-6 h-6 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <IconChevronLeft size={16} />
        </button>
        <button
          disabled={page === totalPages}
          onClick={() => onChange(page + 1)}
          className="w-6 h-6 flex items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <IconChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
