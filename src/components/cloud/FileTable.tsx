import type { MouseEvent } from 'react'
import Checkbox from '../ui/Checkbox'
import FileRow from './FileRow'
import { IconArrowDown } from '../ui/Icons'
import type { CloudFile, SortField, SortDir } from '../../types/cloud'

interface FileTableProps {
  files: CloudFile[]
  selected: Set<string>
  onSelectOne: (id: string) => void
  onSelectAll: () => void
  sort: { field: SortField; dir: SortDir }
  onSort: (field: SortField) => void
  onDotsClick: (fileId: string, e: MouseEvent<HTMLButtonElement>) => void
  onAISummary: (file: CloudFile) => void
  activeDropdownId: string | null
}

const HEADERS: { label: string; field?: SortField; ai?: boolean }[] = [
  { label: 'Name',          field: 'name'         },
  { label: 'Owner',         field: 'owner'        },
  { label: 'Size',          field: 'size'         },
  { label: 'Date modified', field: 'dateModified' },
  { label: 'Shared with'                          },
  { label: 'AI tag'                               },
]

export default function FileTable({
  files, selected, onSelectOne, onSelectAll,
  sort, onSort, onDotsClick, onAISummary, activeDropdownId,
}: FileTableProps) {
  const allSelected  = files.length > 0 && files.every(f => selected.has(f.id))
  const someSelected = files.some(f => selected.has(f.id)) && !allSelected

  return (
    <div className="bg-white flex flex-col flex-1 min-h-0 overflow-hidden">
      {/* Header row — fixed, never scrolls */}
      <div className="flex-shrink-0 grid grid-cols-[28px_minmax(0,1fr)_100px_100px_130px_110px_90px_32px] items-center gap-3 px-0 h-10 bg-white">
        <div className="flex items-center justify-center">
          <Checkbox
            checked={allSelected}
            indeterminate={someSelected}
            onChange={onSelectAll}
          />
        </div>

        {HEADERS.map(({ label, field, ai }) => (
          <button
            key={label}
            disabled={!field}
            onClick={() => field && onSort(field)}
            className={`
              flex items-center gap-1 text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500 text-left
              ${field ? 'hover:text-gray-700 cursor-pointer' : 'cursor-default'}
            `}
          >
            {label}
            {field && sort.field === field && (
              <IconArrowDown
                size={12}
                className={`flex-shrink-0 transition-transform ${sort.dir === 'asc' ? 'rotate-180' : ''}`}
              />
            )}
          </button>
        ))}

        <div /> {/* actions col spacer */}
      </div>

      {/* Data rows — scrollable */}
      <div className="flex-1 overflow-y-auto">
        {files.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-sm font-medium text-gray-400">
            No files found
          </div>
        ) : (
          files.map((file, i) => {
            const isSel   = selected.has(file.id)
            const prevSel = i > 0 && selected.has(files[i - 1].id)
            const nextSel = i < files.length - 1 && selected.has(files[i + 1].id)
            return (
              <FileRow
                key={file.id}
                file={file}
                selected={isSel}
                onSelect={onSelectOne}
                onDotsClick={onDotsClick}
                onAISummary={onAISummary}
                isDropdownOpen={activeDropdownId === file.id}
                isFirstInSelection={isSel && !prevSel}
                isLastInSelection={isSel && !nextSel}
              />
            )
          })
        )}
      </div>
    </div>
  )
}
