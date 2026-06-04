import type { SharedUser } from '../../types/cloud'

interface AvatarProps {
  user: SharedUser
  size?: 'sm' | 'md'
  showBadge?: boolean
  dimmed?: boolean
}

const COLORS: Record<string, string> = {
  M: 'bg-blue-50 text-gray-600',
  A: 'bg-gray-100 text-gray-600',
  J: 'bg-gray-100 text-gray-600',
  C: 'bg-gray-100 text-gray-600',
  E: 'bg-gray-100 text-gray-600',
}

const badgeColor: Record<string, string> = {
  Organization: 'bg-brand',
  Role: 'bg-brand',
  Group: 'bg-brand',
}

export default function Avatar({ user, size = 'md', showBadge, dimmed }: AvatarProps) {
  const dim = size === 'sm' ? 'w-6 h-6 text-[10px]' : 'w-9 h-9 text-sm'
  const colorClass = COLORS[user.initials] ?? 'bg-gray-100 text-gray-600'
  const hasBadge = showBadge && user.role

  return (
    <div className={`relative rounded-full flex-shrink-0 ${dim} ${colorClass} flex items-center justify-center font-semibold ${dimmed ? 'opacity-60' : ''}`}>
      {user.initials}
      {hasBadge && (
        <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full flex items-center justify-center ${badgeColor[user.role!] ?? 'bg-brand'}`}>
          <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
            <path d="M12 2l3 6.5L22 9.3l-5 4.8 1.2 6.9L12 18l-6.2 3 1.2-6.9L2 9.3l7-.8L12 2z" />
          </svg>
        </span>
      )}
    </div>
  )
}

interface AvatarStackProps { users: SharedUser[]; max?: number }

export function AvatarStack({ users, max = 3 }: AvatarStackProps) {
  if (!users.length) return null
  const visible = users.slice(0, max)
  const extra   = users.length - max

  return (
    <div className="flex items-center -space-x-1.5">
      {visible.map(u => (
        <div
          key={u.id}
          className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-[10px] font-semibold ring-2 ring-white flex-shrink-0"
          title={u.name}
        >
          {u.initials}
        </div>
      ))}
      {extra > 0 && (
        <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[10px] font-semibold ring-2 ring-white flex-shrink-0">
          +{extra}
        </div>
      )}
    </div>
  )
}
