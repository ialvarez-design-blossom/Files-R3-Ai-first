interface StorageIndicatorProps {
  usedGB: number
  totalGB: number
}

export default function StorageIndicator({ usedGB, totalGB }: StorageIndicatorProps) {
  const pct  = Math.min(usedGB / totalGB, 1)
  const r    = 11
  const circ = 2 * Math.PI * r
  const dash = pct * circ

  return (
    <div className="flex items-center gap-3 h-12 px-4 bg-white border border-gray-200 rounded-xl w-[250px] flex-shrink-0">
      {/* Text */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 leading-none">Storage</p>
        <p className="text-xs font-semibold text-gray-500 mt-0.5 leading-none">
          {usedGB} GB / {totalGB} GB
        </p>
      </div>

      {/* Donut chart */}
      <svg width="32" height="32" viewBox="0 0 32 32" className="flex-shrink-0">
        {/* Track */}
        <circle
          cx="16" cy="16" r={r}
          fill="none"
          stroke="#E0E6ED"
          strokeWidth="4"
        />
        {/* Fill */}
        <circle
          cx="16" cy="16" r={r}
          fill="none"
          stroke="#D97706"
          strokeWidth="4"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 16 16)"
        />
      </svg>
    </div>
  )
}
