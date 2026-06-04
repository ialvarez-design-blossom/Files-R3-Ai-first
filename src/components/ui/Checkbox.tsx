interface CheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange: (v: boolean) => void
}

export default function Checkbox({ checked, indeterminate, onChange }: CheckboxProps) {
  return (
    <button
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      onClick={() => onChange(!checked)}
      className={`
        w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-colors
        ${checked || indeterminate
          ? 'bg-gray-800 border-2 border-gray-800'
          : 'border border-gray-300 bg-white hover:border-gray-400'}
      `}
    >
      {indeterminate && !checked && (
        <span className="block w-2 h-px bg-white rounded-full" />
      )}
      {checked && (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )
}
