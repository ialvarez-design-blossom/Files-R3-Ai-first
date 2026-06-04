import type { ReactNode, MouseEvent } from 'react'
import { IconFolder, IconDocument, IconPhoto, IconZip, IconDotsVertical, IconBlossomAI } from '../ui/Icons'
import Checkbox from '../ui/Checkbox'
import { AvatarStack } from '../ui/Avatar'
import type { CloudFile } from '../../types/cloud'

const FILE_ICON: Record<string, ReactNode> = {
  folder: <IconFolder   size={20} className="text-gray-800" />,
  pdf:    <IconDocument size={20} className="text-gray-800" />,
  image:  <IconPhoto    size={20} className="text-gray-800" />,
  zip:    <IconZip      size={20} className="text-gray-800" />,
  doc:    <IconDocument size={20} className="text-gray-800" />,
}

interface FileRowProps {
  file: CloudFile
  selected: boolean
  onSelect: (id: string) => void
  onDotsClick: (fileId: string, e: MouseEvent<HTMLButtonElement>) => void
  onAISummary: (file: CloudFile) => void
  isDropdownOpen: boolean
  isFirstInSelection?: boolean
  isLastInSelection?: boolean
}

export default function FileRow({ file, selected, onSelect, onDotsClick, onAISummary, isDropdownOpen, isFirstInSelection, isLastInSelection }: FileRowProps) {
  const roundingClass = selected
    ? (isFirstInSelection && isLastInSelection)
      ? 'rounded-xl'
      : isFirstInSelection
        ? 'rounded-t-xl rounded-b-none'
        : isLastInSelection
          ? 'rounded-b-xl rounded-t-none'
          : 'rounded-none'
    : 'rounded-xl'

  return (
    <div
      className={`
        grid grid-cols-[28px_minmax(0,1fr)_100px_100px_130px_110px_90px_32px]
        items-center gap-3 px-0 h-[56px]
        transition-colors group ${roundingClass}
        ${selected || isDropdownOpen ? 'bg-gray-100' : 'hover:bg-gray-100'}
      `}
    >
      {/* Checkbox */}
      <div className="flex items-center justify-center">
        <Checkbox checked={selected} onChange={() => onSelect(file.id)} />
      </div>

      {/* Name */}
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="flex-shrink-0">{FILE_ICON[file.type] ?? FILE_ICON.doc}</span>
        <span className="text-sm font-semibold text-gray-800 truncate">{file.name}</span>

        {/* AI badge — visible only on row hover */}
        {file.aiSummaryAvailable && (
          <button
            onClick={(e) => { e.stopPropagation(); onAISummary(file) }}
            className="
              flex items-center gap-1 flex-shrink-0 px-2 py-0.5 rounded-lg
              bg-brand/10 text-brand text-xs font-semibold whitespace-nowrap
              opacity-0 group-hover:opacity-100 transition-opacity
              hover:bg-brand/20
            "
          >
            <IconBlossomAI size={11} className="flex-shrink-0" />
            AI summary available
          </button>
        )}
      </div>

      {/* Owner */}
      <span className="text-sm font-medium text-gray-500 truncate">{file.owner}</span>

      {/* Size */}
      <span className="text-sm font-medium text-gray-500">{file.size ?? '—'}</span>

      {/* Date */}
      <span className="text-sm font-medium text-gray-500">{file.dateModified}</span>

      {/* Shared with */}
      <div className="flex items-center">
        <AvatarStack users={file.sharedWith} max={3} />
      </div>

      {/* AI Tag */}
      <div className="flex items-center">
        {file.aiTag ? (
          <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-xs font-semibold text-gray-600 whitespace-nowrap">
            {file.aiTag}
          </span>
        ) : (
          <span className="text-sm font-medium text-gray-300">—</span>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center">
        <button
          onClick={(e: MouseEvent<HTMLButtonElement>) => onDotsClick(file.id, e)}
          className={`
            w-7 h-7 flex items-center justify-center rounded-lg transition-colors
            ${isDropdownOpen
              ? 'bg-gray-200 text-gray-800'
              : 'text-gray-400 hover:bg-gray-200 hover:text-gray-700 opacity-0 group-hover:opacity-100'}
          `}
        >
          <IconDotsVertical size={16} />
        </button>
      </div>
    </div>
  )
}
