import { useRef } from 'react'
import type { ReactNode } from 'react'
import { IconEdit, IconShare, IconBlossomAI, IconDownload, IconCopy, IconFolderMove, IconLink, IconTrash, IconMessageCircle, IconClock } from '../ui/Icons'
import type { DropdownAction } from '../../types/cloud'
import { useOutsideClick } from '../../hooks/useOutsideClick'

interface ActionsDropdownProps {
  top: number
  right: number
  onAction: (action: DropdownAction) => void
  onClose: () => void
}

const items: { action: DropdownAction; label: string; icon: ReactNode; danger?: boolean }[] = [
  { action: 'rename',    label: 'Rename',                icon: <IconEdit size={18} /> },
  { action: 'share',     label: 'Sharing options',       icon: <IconShare size={18} /> },
  { action: 'ai-share',  label: 'Share with Blossom AI', icon: <IconBlossomAI size={18} /> },
  { action: 'comments',  label: 'Comments',              icon: <IconMessageCircle size={18} /> },
  { action: 'activity',  label: 'Activity',              icon: <IconClock size={18} /> },
  { action: 'download',  label: 'Download',              icon: <IconDownload size={18} /> },
  { action: 'duplicate', label: 'Duplicate',             icon: <IconCopy size={18} /> },
  { action: 'move',      label: 'Move',                  icon: <IconFolderMove size={18} /> },
  { action: 'copy-link', label: 'Copy link',             icon: <IconLink size={18} /> },
  { action: 'delete',    label: 'Delete',                icon: <IconTrash size={18} />, danger: true },
]

export default function ActionsDropdown({ top, right, onAction, onClose }: ActionsDropdownProps) {
  const ref = useRef<HTMLDivElement>(null)
  useOutsideClick(ref, onClose)

  const maxHeight = Math.min(360, window.innerHeight - top - 16)

  return (
    <div
      ref={ref}
      style={{ top, right, position: 'fixed', maxHeight }}
      className="z-50 w-[220px] bg-white rounded-xl border border-gray-200 shadow-modal p-2 overflow-y-auto"
    >
      {items.map(({ action, label, icon, danger }, i) => {
        // separator before Delete
        const showDivider = danger && i > 0
        return (
          <div key={action}>
            {showDivider && <div className="h-px bg-gray-100 my-1 mx-1" />}
            <button
              onClick={() => { onAction(action); onClose() }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-colors text-left
                ${danger
                  ? 'text-[#DC2626] hover:bg-red-50'
                  : 'text-gray-800 hover:bg-gray-100'
                }`}
            >
              <span className={`flex-shrink-0 ${danger ? 'text-[#DC2626]' : 'text-gray-500'}`}>
                {icon}
              </span>
              {label}
            </button>
          </div>
        )
      })}
    </div>
  )
}
