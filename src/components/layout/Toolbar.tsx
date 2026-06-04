import type { ReactNode } from 'react'
import { IconGrid, IconBell } from '../ui/Icons'

/* File type icons for tabs */
const IFolder = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>
  </svg>
)
const IDocument = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12h6m-6 4h6M7 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V8l-5-4H7z"/>
    <path d="M13 4v4h4"/>
  </svg>
)
const ILegal = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
    <path d="M9 12h6M9 16h4"/>
  </svg>
)

interface Tab { id: string; label: string; icon: ReactNode }

const tabs: Tab[] = [
  { id: 'files',      icon: <IFolder />,   label: 'Files'               },
  { id: 'banking',    icon: <IDocument />, label: 'Online banking files' },
  { id: 'statements', icon: <ILegal />,    label: 'Statements'          },
]

interface ToolbarProps {
  activeTab?: string
  onTabChange?: (id: string) => void
  usedGB?: number
  totalGB?: number
  onStorageClick?: () => void
}

export default function Toolbar({ activeTab = 'files', onTabChange, usedGB = 0, totalGB = 10, onStorageClick }: ToolbarProps) {
  const pct  = Math.min(usedGB / totalGB, 1)
  const r    = 9
  const circ = 2 * Math.PI * r
  const dash = pct * circ

  return (
    <div className="h-16 bg-white flex flex-col items-stretch flex-shrink-0 relative">
      {/* Tab row */}
      <div className="flex items-stretch flex-1 px-6">
        {/* Left: tabs */}
        <div className="flex items-stretch gap-5">
          {tabs.map(tab => {
            const isActive = tab.id === activeTab
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange?.(tab.id)}
                className={`
                  relative flex items-center gap-2 px-1 text-sm font-semibold transition-colors
                  ${isActive ? 'text-gray-800' : 'text-gray-500 hover:text-gray-700'}
                `}
              >
                <span>{tab.icon}</span>
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-sm bg-brand z-10" />
                )}
              </button>
            )
          })}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Right: storage indicator + actions */}
        <div className="flex items-center gap-3">

          {/* Storage indicator */}
          <button
            onClick={onStorageClick}
            className="flex items-center gap-2 hover:opacity-75 transition-opacity"
          >
            <span className="text-sm font-medium text-gray-500">
              Storage&nbsp;&nbsp;{usedGB} GB / {totalGB} GB
            </span>
            <svg width="22" height="22" viewBox="0 0 24 24" className="flex-shrink-0">
              <circle cx="12" cy="12" r={r} fill="none" stroke="#E0E6ED" strokeWidth="3" />
              <circle cx="12" cy="12" r={r} fill="none" stroke="#D97706" strokeWidth="3"
                strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
                transform="rotate(-90 12 12)"
              />
            </svg>
          </button>

          <div className="w-px h-5 bg-gray-200" />

          <button className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors">
            <IconGrid size={20} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors">
            <IconBell size={20} />
          </button>
        </div>
      </div>

      {/* Bottom line: gray base */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-200 z-0" />
    </div>
  )
}
