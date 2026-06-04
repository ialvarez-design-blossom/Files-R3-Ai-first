import { useState, useMemo } from 'react'
import {
  IconX, IconSearch, IconFolder, IconArrowLeft,
  IconArrowDown, IconChevronRight,
} from '../../ui/Icons'
import Button from '../../ui/Button'
import type { CloudFile } from '../../../types/cloud'

/* ── Folder tree (nested mock data) ────────────────────────────── */
interface FolderNode {
  id: string
  name: string
  dateModified: string
  owner: string
  children: FolderNode[]
}

const ROOT: FolderNode[] = [
  {
    id: 'f-1', name: 'New folder', dateModified: '10/10/2023', owner: 'Jenny J.',
    children: [
      { id: 'f-1-1', name: 'Drafts',      dateModified: '10/08/2023', owner: 'Jenny J.', children: [] },
      { id: 'f-1-2', name: 'Final copies', dateModified: '10/07/2023', owner: 'Jenny J.', children: [] },
    ],
  },
  {
    id: 'f-2', name: 'Creative concept', dateModified: '10/10/2023', owner: 'Jenny J.',
    children: [
      { id: 'f-2-1', name: 'Design assets', dateModified: '09/20/2023', owner: 'Me', children: [] },
      { id: 'f-2-2', name: 'Mockups',        dateModified: '09/15/2023', owner: 'Me', children: [] },
    ],
  },
  {
    id: 'f-3', name: 'Credit Card', dateModified: '09/04/2022', owner: 'Me',
    children: [
      { id: 'f-3-1', name: 'Statements', dateModified: '09/01/2022', owner: 'Me', children: [] },
      { id: 'f-3-2', name: 'Archive',    dateModified: '08/15/2022', owner: 'Me', children: [] },
    ],
  },
  {
    id: 'f-4', name: 'Special Offer', dateModified: '09/04/2022', owner: 'Juan A.',
    children: [
      { id: 'f-4-1', name: 'Campaigns', dateModified: '09/02/2022', owner: 'Juan A.', children: [] },
    ],
  },
  {
    id: 'f-5', name: 'Q3 Reports', dateModified: '08/20/2022', owner: 'Me',
    children: [
      { id: 'f-5-1', name: 'Finance',    dateModified: '08/18/2022', owner: 'Me', children: [] },
      { id: 'f-5-2', name: 'Operations', dateModified: '08/10/2022', owner: 'Me', children: [] },
    ],
  },
  { id: 'f-6', name: 'HR Documents',  dateModified: '07/30/2022', owner: 'Me', children: [] },
  { id: 'f-7', name: 'Legal',         dateModified: '07/15/2022', owner: 'Me', children: [] },
  { id: 'f-8', name: 'Marketing',     dateModified: '06/20/2022', owner: 'Juan A.', children: [] },
  { id: 'f-9', name: 'Product docs',  dateModified: '06/10/2022', owner: 'Me', children: [] },
  { id: 'f-10', name: 'Compliance',   dateModified: '05/28/2022', owner: 'Me', children: [] },
  { id: 'f-11', name: 'Risk reports', dateModified: '05/10/2022', owner: 'Me', children: [] },
  { id: 'f-12', name: 'IT Assets',    dateModified: '04/22/2022', owner: 'Jenny J.', children: [] },
]

/** Recursively find a folder by id */
function findFolder(nodes: FolderNode[], id: string): FolderNode | null {
  for (const n of nodes) {
    if (n.id === id) return n
    const found = findFolder(n.children, id)
    if (found) return found
  }
  return null
}

/* ── Component ──────────────────────────────────────────────────── */
const TABS = [
  { id: 'all',      label: 'All'           },
  { id: 'my-files', label: 'My files'      },
  { id: 'shared',   label: 'Shared with me'},
]

interface MoveModalProps {
  file: CloudFile
  onClose: () => void
  onMove: (fileId: string, fileName: string) => void
  asSuggestion?: boolean
}

export default function MoveModal({ file, onClose, onMove, asSuggestion }: MoveModalProps) {
  const [search, setSearch]         = useState('')
  const [tab, setTab]               = useState('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [sort, setSort]             = useState<'asc' | 'desc'>('desc')
  // breadcrumb: array of folders navigated into (empty = root)
  const [breadcrumb, setBreadcrumb] = useState<FolderNode[]>([])

  const currentLevel = breadcrumb.length === 0
    ? ROOT
    : breadcrumb[breadcrumb.length - 1].children

  const filtered = useMemo(() => {
    return currentLevel
      .filter(f => {
        if (search.trim() && !f.name.toLowerCase().includes(search.toLowerCase())) return false
        if (tab === 'my-files') return f.owner === 'Me'
        if (tab === 'shared')   return f.owner !== 'Me'
        return true
      })
      .sort((a, b) => {
        const cmp = a.dateModified.localeCompare(b.dateModified)
        return sort === 'asc' ? cmp : -cmp
      })
  }, [currentLevel, search, tab, sort])

  const pageItems = filtered

  /* Navigation */
  const navigateInto = (folder: FolderNode) => {
    if (folder.children.length === 0) return
    setBreadcrumb(prev => [...prev, folder])
    setSelectedId(null)
  }

  const navigateTo = (index: number) => {
    // index -1 = root, 0 = first crumb, etc.
    setBreadcrumb(prev => index < 0 ? [] : prev.slice(0, index + 1))
    setSelectedId(null)
  }

  const handleTabChange = (id: string) => { setTab(id); setSelectedId(null) }

  const handleMove = () => {
    const target = findFolder(ROOT, selectedId ?? '')
    if (target) onMove(target.id, target.name)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[850px] h-[708px] flex flex-col overflow-hidden">

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-5 flex-shrink-0">
          <h2 className="text-sm font-semibold text-gray-800 truncate">
            {asSuggestion ? 'Suggest a move for' : 'Move'} &ldquo;{file.name}&rdquo;
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── Content ────────────────────────────────────────────── */}
        <div className="flex-1 overflow-hidden flex flex-col min-h-0 px-5">

          {/* Search */}
          <div className="flex items-center gap-4 h-12 px-3 bg-gray-100 rounded-xl flex-shrink-0">
            <IconSearch size={20} className="text-gray-500 flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent text-sm font-medium text-gray-800 placeholder-gray-500 outline-none"
            />
          </div>

          {/* Tabs */}
          <div className="relative flex items-stretch gap-5 flex-shrink-0">
            {TABS.map(t => {
              const isActive = tab === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => handleTabChange(t.id)}
                  className={`
                    relative flex items-center px-1 h-16 text-sm font-semibold transition-colors pb-[3px]
                    ${isActive ? 'text-gray-800' : 'text-gray-500 hover:text-gray-700'}
                  `}
                >
                  {t.label}
                  <span className={`absolute bottom-0 left-0 right-0 h-[3px] rounded-t-sm transition-opacity z-10 ${isActive ? 'bg-brand opacity-100' : 'bg-brand opacity-0'}`} />
                </button>
              )
            })}
            <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-200 rounded-t-sm" />
          </div>

          {/* Breadcrumb — visible only when inside a folder */}
          {breadcrumb.length > 0 && (
            <div className="flex items-center gap-1 py-2 flex-wrap flex-shrink-0">
              <button
                onClick={() => navigateTo(-1)}
                className="text-sm font-semibold text-brand hover:underline whitespace-nowrap"
              >
                My files
              </button>
              {breadcrumb.map((crumb, i) => (
                <span key={crumb.id} className="flex items-center gap-1">
                  <IconChevronRight size={14} className="text-gray-400 flex-shrink-0" />
                  {i === breadcrumb.length - 1 ? (
                    <span className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                      {crumb.name}
                    </span>
                  ) : (
                    <button
                      onClick={() => navigateTo(i)}
                      className="text-sm font-semibold text-brand hover:underline whitespace-nowrap"
                    >
                      {crumb.name}
                    </button>
                  )}
                </span>
              ))}
            </div>
          )}

          {/* Table header */}
          <div className="grid grid-cols-[28px_1fr_140px_28px] items-center gap-3 px-3 h-14 border-b border-gray-200 flex-shrink-0">
            <div />
            <span className="text-[10px] font-semibold uppercase tracking-[0.5px] text-gray-500">
              NAME
            </span>
            <button
              onClick={() => setSort(s => s === 'asc' ? 'desc' : 'asc')}
              className="flex items-center justify-end gap-1 text-[10px] font-semibold uppercase tracking-[0.5px] text-gray-500 hover:text-gray-700"
            >
              <IconArrowDown
                size={12}
                className={`flex-shrink-0 transition-transform ${sort === 'asc' ? 'rotate-180' : ''}`}
              />
              DATE MODIFIED
            </button>
            <div /> {/* spacer for chevron column */}
          </div>

          {/* Folder rows */}
          <div className="flex-1 overflow-y-auto">
            {pageItems.length === 0 ? (
              <div className="flex items-center justify-center h-24 text-sm font-medium text-gray-400">
                No folders found
              </div>
            ) : (
              pageItems.map(f => {
                const isSelected  = selectedId === f.id
                const hasChildren = f.children.length > 0
                return (
                  <div
                    key={f.id}
                    onClick={() => setSelectedId(isSelected ? null : f.id)}
                    className={`
                      grid grid-cols-[28px_1fr_140px_28px] items-center gap-3 px-3 h-14
                      cursor-pointer select-none transition-colors
                      ${isSelected ? 'bg-brand/5' : 'hover:bg-gray-50'}
                    `}
                  >
                    {/* Radio button */}
                    <div className="flex items-center justify-center" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedId(isSelected ? null : f.id)}
                        className={`
                          w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors
                          ${isSelected ? 'border-brand bg-brand' : 'border-gray-300 bg-white hover:border-brand'}
                        `}
                      >
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
                      </button>
                    </div>

                    {/* Name */}
                    <div className="flex items-center gap-2 min-w-0">
                      <IconFolder size={20} className="flex-shrink-0 text-gray-800" />
                      <span className="text-sm font-semibold text-gray-800 truncate">{f.name}</span>
                    </div>

                    {/* Date */}
                    <span className="text-sm font-medium text-gray-500 text-right">{f.dateModified}</span>

                    {/* Navigate into chevron */}
                    <div className="flex items-center justify-center" onClick={e => e.stopPropagation()}>
                      {hasChildren && (
                        <button
                          onClick={() => navigateInto(f)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                          title={`Open ${f.name}`}
                        >
                          <IconChevronRight size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>

        </div>

        {/* ── Footer ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-5 flex-shrink-0">
          <button className="flex items-center gap-2 text-sm font-semibold text-gray-800 underline underline-offset-2">
            <IconArrowLeft size={20} className="flex-shrink-0" />
            New folder
          </button>
          <Button onClick={handleMove} disabled={!selectedId}>
            {asSuggestion ? 'Send suggestion' : 'Move'}
          </Button>
        </div>

      </div>
    </div>
  )
}
