import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md'
  disabled?: boolean
  onClick?: () => void
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  className?: string
}

const variants = {
  primary:   'bg-brand text-white hover:bg-brand-hover disabled:bg-gray-200 disabled:text-gray-400',
  secondary: 'bg-white border border-gray-200 text-gray-800 hover:bg-gray-100 disabled:opacity-50',
  ghost:     'text-gray-800 hover:bg-gray-100 disabled:opacity-50',
  danger:    'bg-red-600 text-white hover:bg-red-700 disabled:opacity-50',
}

const sizes = {
  sm: 'h-8 px-4 text-sm gap-1.5',
  md: 'h-10 px-5 text-sm gap-2',
}

export default function Button({ children, variant = 'primary', size = 'md', disabled, onClick, leftIcon, rightIcon, className = '' }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center font-semibold rounded-xl transition-colors whitespace-nowrap
        ${variants[variant]} ${sizes[size]} ${className}
      `}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  )
}
