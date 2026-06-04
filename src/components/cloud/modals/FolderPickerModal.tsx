import { useState, useMemo } from 'react'
import { IconX, IconSearch, IconFolder, IconChevronRight } from '../../ui/Icons'

/* ── Folder tree (same as MoveModal) ────────────────────────────── */
interface FolderNode {
  id: string
  name: string
  children: FolderNode[]
}

const ROOT: FolderNode[] = [
  {
    id: 'f-1', name: 'New folder',
    children: [
      { id: 'f-1-1', name: 'Drafts',        children: [] },
      { id: 'f-1-2', name: 'Final copies',  children: [] },
    ],
  },
  {
    id: 'f-2', name: 'Creative concept',
    children: [
      { id: 'f-2-1', name: 'Design assets', children: [] },
      { id: 'f-2-2', name: 'Mockups',       children: [] },
    ],
  },
  { id: 'f-3', name: 'Credit Card',     children: [{ id: 'f-3-1', name: 'Statements', children: [] }] },
  { id: 'f-4', name: 'Special Offer',   children: [{ id: 'f-4-1', name: 'Campaigns',  children: [] }] },
  { id: 'f-5', name: 'Q3 Reports',      children: [{ id: 'f-5-1', name: 'Finance',    children: [] }] },
  { id: 'f-6', name: 'HR Documents',    children: [] },
  { id: 'f-7', name: 'Legal',           children: [] },
  { id: 'f-8', name: 'Marketing',       children: [] },
  { id: 'f-9', name: 'Product docs',    children: [] },
  { id: 'f-10', name: 'Compliance',     children: [] },
  { id: 'f-11', name: 'Risk reports',   children: [] },
  { id: 'f-12', name: 'IT Assets',      children: [] },
]

function findFolder(nodes: FolderNode[], id: string): FolderNode | null {
  for (const n of nodes) {
    if (n.id === id) return n
    const found = findFolder(n.children, id)
    if (found) return found
  }
  return null
}

/* ── Component ───────────────────────────────────────────────────── */
interface FolderPickerModalProps {
  /** Context label shown in the header, e.g. the file name */
  fileLabel: string
  /** Currently suggested folder name (pre-selects matching node) */
  currentFolder?: string
  onClose: () => void
  onSelect: (folderName: string) => void
}

export default function FolderPickerModal({
  fileLabel, currentFolder, onClose, onSelect,
}: FolderPickerModalProps) {
  const [search, setSearch]         = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [breadcrumb, setBreadcrumb] = useState<FolderNode[]>([])

  const currentLevel = breadcrumb.length === 0
    ? ROOT
    : breadcrumb[breadcrumb.length - 1].children

  const filtered = useMemo(() => {
    if (!search.trim()) return currentLevel
    // flat search across all nodes when typing
    const q = search.toLowerCase()
    const flat: FolderNode[] = []
    const walk = (nodes: FolderNode[]) => nodes.forEach(n => {
      if (n.name.toLowerCase().includes(q)) flat.push(n)
      walk(n.children)
    })
    walk(ROOT)
    return flat
  }, [search, currentLevel])

  const navigateInto = (folder: FolderNode) => {
    if (folder.children.length === 0) return
    setBreadcrumb(prev => [...prev, folder])
    setSelectedId(null)
  }

  const navigateTo = (index: number) => {
    setBreadcrumb(prev => index < 0 ? [] : prev.slice(0, index + 1))
    setSelectedId(null)
  }

  const handleConfirm = () => {
    const target = findFolder(ROOT, selectedId ?? '')
    if (target) onSelect(target.name)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[520px] max-h-[560px] flex flex-col overflow-hidden">

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 flex-shrink-0">
          <div>
            <h2 className="text-sm font-semibold text-gray-800">Change destination</h2>
            <p className="text-xs font-medium text-gray-400 mt-0.5 truncate max-w-[360px]">{fileLabel}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4 -mt-1"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── Search ───────────────────────────────────────────────── */}
        <div className="px-6 pb-3 flex-shrink-0">
          <div className="flex items-center gap-3 h-10 px-3 bg-gray-100 rounded-xl">
            <IconSearch size={16} className="text-gray-400 flex-shrink-0" />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setBreadcrumb([]) }}
              placeholder="Search folders…"
              className="flex-1 bg-transparent text-sm font-medium text-gray-800 placeholder-gray-400 outline-none"
            />
          </div>
        </div>

        {/* ── Breadcrumb ───────────────────────────────────────────── */}
        {breadcrumb.length > 0 && !search && (
          <div className="flex items-center gap-1 px-6 pb-2 flex-wrap flex-shrink-0">
            <button
              onClick={() => navigateTo(-1)}
              className="text-xs font-semibold text-brand hover:underline"
            >
              My files
            </button>
            {breadcrumb.map((crumb, i) => (
              <span key={crumb.id} className="flex items-center gap-1">
                <IconChevronRight size={12} className="text-gray-400" />
                {i === breadcrumb.length - 1 ? (
                  <span className="text-xs font-semibold text-gray-800">{crumb.name}</span>
                ) : (
                  <button onClick={() => navigateTo(i)} className="text-xs font-semibold text-brand hover:underline">
                    {crumb.name}
                  </button>
                )}
              </span>
            ))}
          </div>
        )}

        {/* ── Folder list ──────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-4 pb-2">
          {filtered.length === 0 ? (
            <div className="flex items-center justify-center h-20 text-sm font-medium text-gray-400">
              No folders found
            </div>
          ) : (
            filtered.map(f => {
              const isSelected  = selectedId === f.id
              const hasChildren = f.children.length > 0
              return (
                <div
                  key={f.id}
                  onClick={() => setSelectedId(isSelected ? null : f.id)}
                  className={`
                    flex items-center gap-3 px-2 h-11 rounded-xl cursor-pointer select-none transition-colors
                    ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-50'}
                  `}
                >
                  {/* Radio */}
                  <div onClick={e => e.stopPropagation()}>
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

                  {/* Folder icon + name */}
                  <IconFolder size={18} className="flex-shrink-0 text-gray-500" />
                  <span className="text-sm font-semibold text-gray-800 flex-1 truncate">{f.name}</span>

                  {/* Navigate into */}
                  {hasChildren && !search && (
                    <div onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => navigateInto(f)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors"
                      >
                        <IconChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        {/* ── Footer ───────────────────────────────────────────────── */}
        <div className="flex items-center justify-end gap-3 px-6 py-5 flex-shrink-0 border-t border-gray-100">
          <button
            onClick={onClose}
            className="h-10 px-5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedId}
            className="h-10 px-5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors disabled:opacity-40 disabled:pointer-events-none"
          >
            Select folder
          </button>
        </div>

      </div>
    </div>
  )
}
