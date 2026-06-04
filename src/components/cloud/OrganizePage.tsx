import { useState, useEffect, useRef } from 'react'
import { useOutsideClick } from '../../hooks/useOutsideClick'
import {
  IconArrowLeft, IconFolder, IconFolderAdd,
  IconDocument, IconPhoto, IconZip, IconX, IconEdit, IconFolderMove,
} from '../ui/Icons'
import Checkbox from '../ui/Checkbox'
import MoveModal from './modals/MoveModal'
import RenameModal from './modals/RenameModal'
import StorageSuggestionModal, { type SuggestionKind } from './modals/StorageSuggestionModal'
import type { CloudFile } from '../../types/cloud'
import type { ReactNode } from 'react'

/* ── Types ───────────────────────────────────────────────────────── */
interface Suggestion {
  id: string
  fileName: string
  fileType: 'pdf' | 'image' | 'zip' | 'folder' | 'doc'
  location: string
  suggestedFolder: string
  isNewFolder: boolean
  reason: string
}

type ConflictReason = 'Large file' | 'Unused file' | 'Duplicate'

interface ConflictingFile {
  id: string
  fileName: string
  fileType: 'pdf' | 'image' | 'zip' | 'folder' | 'doc'
  size: string
  dateModified: string
  reason: ConflictReason
  reasonDetail: string
  resolveKind: SuggestionKind
}

/* ── Organize mock data ──────────────────────────────────────────── */
const EXISTING: Suggestion[] = [
  {
    id: 's1', fileName: 'Transaction card.jpg', fileType: 'image',
    location: 'My files', suggestedFolder: 'Credit Card', isNewFolder: false,
    reason: 'Groups payment visuals with your existing card portfolio documents.',
  },
  {
    id: 's2', fileName: 'Mastercard Signed Agreement.pdf', fileType: 'pdf',
    location: 'Shared with me', suggestedFolder: 'Credit Card', isNewFolder: false,
    reason: 'Consolidates card agreement with existing Credit Card folder contents.',
  },
]

const NEW_FOLDER: Suggestion[] = [
  {
    id: 's3', fileName: 'Multiple failed sign in attempts.pdf', fileType: 'pdf',
    location: 'My files', suggestedFolder: 'Security Reports', isNewFolder: true,
    reason: 'Groups security incident reports to centralize risk documentation.',
  },
  {
    id: 's4', fileName: 'Current Loan Rates.jpg', fileType: 'image',
    location: 'Shared with me', suggestedFolder: 'Lending & Rates', isNewFolder: true,
    reason: 'Organizes loan rate references with home equity lending materials.',
  },
  {
    id: 's5', fileName: 'Home Equity Loans.pdf', fileType: 'pdf',
    location: 'My files', suggestedFolder: 'Lending & Rates', isNewFolder: true,
    reason: 'Groups home equity documentation to centralize lending portfolio.',
  },
  {
    id: 's6', fileName: 'Employee handbook.pdf', fileType: 'pdf',
    location: 'My files', suggestedFolder: 'HR Documents', isNewFolder: true,
    reason: 'Centralizes employee policy documentation for easier HR management.',
  },
]

const ALL_SUGGESTIONS = [...EXISTING, ...NEW_FOLDER]

/* ── Conflicting files mock data ─────────────────────────────────── */
const CONFLICTING_FILES: ConflictingFile[] = [
  { id: 'c1', fileName: 'Current Loan Rates.jpg',   fileType: 'image',  size: '14 MB',    dateModified: '09/04/2022', reason: 'Large file',  reasonDetail: 'Large file',       resolveKind: 'large'      },
  { id: 'c2', fileName: 'Home Equity Loans.pdf',    fileType: 'pdf',    size: '14 MB',    dateModified: '09/04/2022', reason: 'Large file',  reasonDetail: 'Large file',       resolveKind: 'large'      },
  { id: 'c3', fileName: 'Employee handbook.pdf',    fileType: 'pdf',    size: '8.4 MB',   dateModified: '07/20/2022', reason: 'Large file',  reasonDetail: 'Large file',       resolveKind: 'large'      },
  { id: 'c4', fileName: 'Automation process.zip',   fileType: 'zip',    size: '240 KB',   dateModified: '09/06/2022', reason: 'Unused file', reasonDetail: 'Unused file',      resolveKind: 'unused'     },
  { id: 'c5', fileName: 'Q3 Reports',               fileType: 'folder', size: '—',        dateModified: '08/01/2022', reason: 'Unused file', reasonDetail: 'Unused file',      resolveKind: 'unused'     },
  { id: 'c6', fileName: 'Special Offer',            fileType: 'folder', size: '—',        dateModified: '09/04/2022', reason: 'Unused file', reasonDetail: 'Unused file',      resolveKind: 'unused'     },
  { id: 'c7', fileName: 'Transaction card.jpg',     fileType: 'image',  size: '5.34 MB',  dateModified: '09/06/2022', reason: 'Duplicate',   reasonDetail: 'Duplicated file',  resolveKind: 'duplicates' },
  { id: 'c8', fileName: 'Multiple failed sign in attempts.pdf', fileType: 'pdf', size: '3.53 MB', dateModified: '10/10/2023', reason: 'Duplicate', reasonDetail: 'Duplicated file', resolveKind: 'duplicates' },
]

const REASON_STYLE: Record<ConflictReason, string> = {
  'Large file':  'bg-orange-50 text-orange-600',
  'Unused file': 'bg-gray-100 text-gray-500',
  'Duplicate':   'bg-violet-50 text-violet-600',
}

const LOADING_STEPS = [
  'Analyzing semantic context of loose documents...',
  'Detecting naming patterns and content relationships...',
  'Grouping files by topic and usage...',
  'Finalizing organization suggestions...',
]

const FILE_ICON: Record<string, ReactNode> = {
  pdf:    <IconDocument size={20} className="text-gray-500" />,
  image:  <IconPhoto    size={20} className="text-gray-500" />,
  zip:    <IconZip      size={20} className="text-gray-500" />,
  folder: <IconFolder   size={20} className="text-gray-500" />,
  doc:    <IconDocument size={20} className="text-gray-500" />,
}

/* ── Grid layouts ────────────────────────────────────────────────── */
const GRID          = 'grid grid-cols-[28px_minmax(0,1fr)_148px_180px_minmax(0,1fr)_24px] items-center gap-0'
const CONFLICT_GRID = 'grid grid-cols-[28px_minmax(0,1fr)_88px_minmax(0,1fr)_112px] items-center gap-0'

/* ── Tab type ────────────────────────────────────────────────────── */
type Tab = 'organize' | 'conflicts'

/* ── Component ───────────────────────────────────────────────────── */
interface OrganizePageProps {
  onBack: () => void
}

export default function OrganizePage({ onBack }: OrganizePageProps) {
  const [activeTab, setActiveTab] = useState<Tab>('organize')

  /* Organize tab state */
  const [progress, setProgress]   = useState(0)
  const [msgIdx, setMsgIdx]       = useState(0)
  const [loading, setLoading]     = useState(true)
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())
  const [selected, setSelected]   = useState<Set<string>>(
    new Set(ALL_SUGGESTIONS.map(s => s.id))
  )
  const [folderOverrides, setFolderOverrides] = useState<Record<string, string>>({})
  const [moveTarget,   setMoveTarget]   = useState<{ file: CloudFile; suggestionId: string } | null>(null)
  const [renameTarget, setRenameTarget] = useState<{ file: CloudFile; suggestionId: string } | null>(null)

  /* Conflicts tab state */
  const [resolvedIds, setResolvedIds]   = useState<Set<string>>(new Set())
  const [conflictSelected, setConflictSelected] = useState<Set<string>>(new Set())
  const [activeResolveModal, setActiveResolveModal] = useState<SuggestionKind | null>(null)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 88) { clearInterval(intervalRef.current!); return 88 }
        return p + 2
      })
    }, 40)
    const msgTimer = setInterval(() => setMsgIdx(i => Math.min(i + 1, LOADING_STEPS.length - 1)), 600)
    const doneTimer = setTimeout(() => {
      clearInterval(intervalRef.current!)
      clearInterval(msgTimer)
      setProgress(100)
      setTimeout(() => setLoading(false), 350)
    }, 2400)
    return () => {
      clearInterval(intervalRef.current!)
      clearInterval(msgTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  /* Organize helpers */
  const visible     = (list: Suggestion[]) => list.filter(s => !dismissed.has(s.id))
  const allIds      = ALL_SUGGESTIONS.filter(s => !dismissed.has(s.id)).map(s => s.id)
  const allChecked  = allIds.length > 0 && allIds.every(id => selected.has(id))
  const someChecked = allIds.some(id => selected.has(id)) && !allChecked
  const toggleAll   = () => setSelected(allChecked ? new Set() : new Set(allIds))
  const toggleOne   = (id: string) =>
    setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  const dismiss     = (id: string) => {
    setDismissed(prev => new Set([...prev, id]))
    setSelected(prev => { const n = new Set(prev); n.delete(id); return n })
  }
  const openFolderPicker = (s: Suggestion) => {
    const file: CloudFile = { id: s.id, name: s.fileName, type: s.fileType === 'folder' ? 'folder' : s.fileType as CloudFile['type'], owner: 'Me', size: null, dateModified: '', sharedWith: [] }
    setMoveTarget({ file, suggestionId: s.id })
  }
  const openRename = (s: Suggestion) => {
    const folderName = folderOverrides[s.id] ?? s.suggestedFolder
    const file: CloudFile = { id: s.id, name: folderName, type: 'folder', owner: 'Me', size: null, dateModified: '', sharedWith: [] }
    setRenameTarget({ file, suggestionId: s.id })
  }
  const selectedCount = allIds.filter(id => selected.has(id)).length

  /* Conflicts helpers */
  const visibleConflicts     = CONFLICTING_FILES.filter(f => !resolvedIds.has(f.id))
  const conflictAllIds       = visibleConflicts.map(f => f.id)
  const conflictAllChecked   = conflictAllIds.length > 0 && conflictAllIds.every(id => conflictSelected.has(id))
  const conflictSomeChecked  = conflictAllIds.some(id => conflictSelected.has(id)) && !conflictAllChecked
  const toggleConflictAll    = () => setConflictSelected(conflictAllChecked ? new Set() : new Set(conflictAllIds))
  const toggleConflictOne    = (id: string) =>
    setConflictSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  const resolveConflict      = (f: ConflictingFile) => setActiveResolveModal(f.resolveKind)

  /* ── Skeleton ─────────────────────────────────────────────────── */
  const SkeletonRow = ({ variant = 0 }: { variant?: number }) => {
    const nameW   = ['w-48', 'w-64', 'w-56', 'w-52', 'w-60', 'w-44']
    const reasonW = ['w-40', 'w-56', 'w-48', 'w-36', 'w-52', 'w-44']
    return (
      <div className={`${GRID} h-14 border-b border-gray-100`}>
        <div className="flex justify-center"><div className="w-4 h-4 rounded-lg bg-gray-100 animate-pulse" /></div>
        <div className="flex items-center gap-3 px-3">
          <div className="w-5 h-5 rounded-lg bg-gray-100 animate-pulse flex-shrink-0" />
          <div className={`h-3.5 rounded-lg bg-gray-100 animate-pulse ${nameW[variant % nameW.length]}`} />
        </div>
        <div className="px-3"><div className="h-3.5 rounded-lg bg-gray-100 animate-pulse w-14" /></div>
        <div className="px-3"><div className="h-7 rounded-full bg-gray-100 animate-pulse w-28" /></div>
        <div className="px-3"><div className={`h-3.5 rounded-lg bg-gray-100 animate-pulse ${reasonW[variant % reasonW.length]}`} /></div>
        <div />
      </div>
    )
  }

  return (
    <>
    <div className="flex-1 overflow-hidden flex flex-col bg-white">

      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex-shrink-0 px-6 pt-5 pb-0 flex flex-col gap-3">
        {/* Row 1 — always h-10 so tabs never shift */}
        <div className="flex items-center justify-between h-10">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-800 hover:opacity-75 transition-opacity"
          >
            <IconArrowLeft size={20} className="flex-shrink-0" />
            <span className="text-sm font-semibold leading-[18px]">Organize with AI</span>
          </button>

          <button
            disabled={selectedCount === 0}
            className={`h-10 px-5 rounded-xl bg-brand text-white text-sm font-semibold transition-all
              ${activeTab === 'organize' && !loading && selectedCount > 0
                ? 'opacity-100 hover:bg-brand-hover'
                : 'opacity-0 pointer-events-none'}`}
          >
            Move {selectedCount} {selectedCount === 1 ? 'file' : 'files'}
          </button>
        </div>

        {/* Loading bar — always in DOM, invisible when not needed */}
        <div className={`flex flex-col gap-1.5 ${!(activeTab === 'organize' && loading) ? 'invisible h-0 overflow-hidden' : ''}`}>
          <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-brand rounded-full transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-brand shadow-sm transition-all duration-100 ease-linear"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </div>
          <p className="text-sm font-medium text-gray-500">{LOADING_STEPS[msgIdx]}</p>
        </div>

        {/* ── Tabs ───────────────────────────────────────────────── */}
        <div className="flex items-center gap-2 py-3">
          {([
            { id: 'organize',  label: 'Organize files'    },
            { id: 'conflicts', label: 'Conflicting files' },
          ] as { id: Tab; label: string }[]).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-1.5 h-8 px-3 rounded-2xl text-sm font-semibold whitespace-nowrap transition-colors
                ${activeTab === tab.id
                  ? 'bg-[#001d3d] text-white'
                  : 'bg-[#f3f6f9] text-gray-800 hover:bg-gray-200'}
              `}
            >
              {tab.label}
              {tab.id === 'conflicts' && visibleConflicts.length > 0 && (
                <span className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-semibold
                  ${activeTab === 'conflicts' ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                  {visibleConflicts.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab: Organize files ────────────────────────────────────── */}
      <div className={`flex-1 overflow-y-auto px-6 ${activeTab !== 'organize' ? 'hidden' : ''}`}>
          {!loading && (
            <div className={`${GRID} h-14 sticky top-0 bg-white z-10`}>
              <div className="flex items-center justify-center pl-3">
                <Checkbox checked={allChecked} indeterminate={someChecked} onChange={toggleAll} />
              </div>
              <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Name</span></div>
              <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Location</span></div>
              <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Suggested</span></div>
              <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Reason suggested</span></div>
              <div />
            </div>
          )}

          {loading ? (
            <div>
              <div className="py-3"><div className="h-3 w-44 rounded-lg bg-gray-100 animate-pulse" /></div>
              <SkeletonRow variant={0} /><SkeletonRow variant={1} />
              <div className="py-3"><div className="h-3 w-36 rounded-lg bg-gray-100 animate-pulse" /></div>
              <SkeletonRow variant={2} /><SkeletonRow variant={3} />
              <SkeletonRow variant={4} /><SkeletonRow variant={5} />
            </div>
          ) : (
            <div className="flex flex-col gap-4 pb-6">
              {visible(EXISTING).length > 0 && (
                <div>
                  <p className="py-3 text-2xs font-semibold text-gray-400 uppercase tracking-[0.5px]">Move into an existing folder</p>
                  <div className="rounded-xl overflow-hidden">
                    {visible(EXISTING).map((s, i, arr) => (
                      <ExistingRow key={s.id} s={s} checked={selected.has(s.id)} isFirst={i === 0} isLast={i === arr.length - 1}
                        onToggle={() => toggleOne(s.id)} onDismiss={() => dismiss(s.id)}
                        displayFolder={folderOverrides[s.id]} onChangeLocation={() => openFolderPicker(s)} />
                    ))}
                  </div>
                </div>
              )}
              {visible(NEW_FOLDER).length > 0 && (
                <div>
                  <p className="py-3 text-2xs font-semibold text-gray-400 uppercase tracking-[0.5px]">Move into a new folder</p>
                  <div className="rounded-xl overflow-hidden">
                    {visible(NEW_FOLDER).map((s, i, arr) => (
                      <NewFolderRow key={s.id} s={s} checked={selected.has(s.id)} isFirst={i === 0} isLast={i === arr.length - 1}
                        onToggle={() => toggleOne(s.id)} onDismiss={() => dismiss(s.id)}
                        displayFolder={folderOverrides[s.id]} onRename={() => openRename(s)} onChangeLocation={() => openFolderPicker(s)} />
                    ))}
                  </div>
                </div>
              )}
              {visible(ALL_SUGGESTIONS).length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <p className="text-base font-semibold text-gray-800">All suggestions dismissed</p>
                  <p className="text-sm font-medium text-gray-400 mt-1">No more organization suggestions available.</p>
                </div>
              )}
            </div>
          )}
        </div>

      {/* ── Tab: Conflicting files ─────────────────────────────────── */}
      <div className={`flex-1 overflow-y-auto px-6 ${activeTab !== 'conflicts' ? 'hidden' : ''}`}>

          {/* Column header */}
          <div className={`${CONFLICT_GRID} h-14 sticky top-0 bg-white z-10`}>
            <div className="flex items-center justify-center pl-3">
              <Checkbox checked={conflictAllChecked} indeterminate={conflictSomeChecked} onChange={toggleConflictAll} />
            </div>
            <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Name</span></div>
            <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Size</span></div>
            <div className="px-3"><span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">Reason</span></div>
            <div />
          </div>

          {visibleConflicts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <p className="text-base font-semibold text-gray-800">No conflicting files</p>
              <p className="text-sm font-medium text-gray-400 mt-1">All issues have been resolved.</p>
            </div>
          ) : (
            <div className="rounded-xl overflow-hidden mt-2 mb-6">
              {visibleConflicts.map(f => (
                <div key={f.id} className={`${CONFLICT_GRID} min-h-[56px] transition-colors ${conflictSelected.has(f.id) ? 'bg-[#f3f6f9]' : 'bg-white'}`}>
                  {/* Checkbox */}
                  <div className="flex items-center justify-center pl-3 self-stretch">
                    <Checkbox checked={conflictSelected.has(f.id)} onChange={() => toggleConflictOne(f.id)} />
                  </div>
                  {/* Name */}
                  <div className="flex items-center gap-2 px-3 py-3 min-w-0">
                    <span className="flex-shrink-0">{FILE_ICON[f.fileType] ?? FILE_ICON.doc}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#001d3d] truncate">{f.fileName}</p>
                      <p className="text-xs font-medium text-gray-400">{f.dateModified}</p>
                    </div>
                  </div>
                  {/* Size */}
                  <div className="px-3 py-3">
                    <span className="text-sm font-semibold text-[#475569]">{f.size}</span>
                  </div>
                  {/* Reason */}
                  <div className="px-3 py-3 min-w-0">
                    <p className="text-sm font-semibold text-[#475569] truncate">{f.reasonDetail}</p>
                  </div>
                  {/* Resolve */}
                  <div className="px-3 py-3 flex items-center justify-end">
                    <button
                      onClick={() => resolveConflict(f)}
                      className="h-8 px-3 rounded-xl border border-gray-300 text-sm font-semibold text-[#001d3d] hover:bg-white transition-colors whitespace-nowrap"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
    </div>

    {/* Modals */}
    {moveTarget && (
      <MoveModal file={moveTarget.file} onClose={() => setMoveTarget(null)}
        onMove={(_fileId, folderName) => {
          setFolderOverrides(prev => ({ ...prev, [moveTarget.suggestionId]: folderName }))
          setMoveTarget(null)
        }} />
    )}
    {renameTarget && (
      <RenameModal file={renameTarget.file} onClose={() => setRenameTarget(null)}
        onRename={(_id, newName) => {
          setFolderOverrides(prev => ({ ...prev, [renameTarget.suggestionId]: newName }))
          setRenameTarget(null)
        }} />
    )}
    {activeResolveModal && (
      <StorageSuggestionModal kind={activeResolveModal} onClose={() => setActiveResolveModal(null)} />
    )}
    </>
  )
}

/* ── Shared chip ─────────────────────────────────────────────────── */
function FolderChip({ name, isNew, onClick }: { name: string; isNew: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={e => { e.stopPropagation(); onClick?.() }}
      className="inline-flex items-center gap-1 h-7 px-2 rounded-full bg-gray-100 border-2 border-white
                 text-sm font-semibold text-[#001d3d] hover:bg-gray-200 transition-colors flex-shrink-0"
    >
      {isNew
        ? <IconFolderAdd size={16} className="flex-shrink-0 text-gray-500" />
        : <IconFolder    size={16} className="flex-shrink-0 text-gray-500" />
      }
      <span className="truncate max-w-[120px]">{name}</span>
    </button>
  )
}

/* ── Base row wrapper ────────────────────────────────────────────── */
function RowBase({
  s, checked, isFirst, isLast, onToggle, onDismiss, displayFolder, children,
}: {
  s: Suggestion; checked: boolean; isFirst: boolean; isLast: boolean
  onToggle: () => void; onDismiss: () => void; displayFolder?: string; children: ReactNode
}) {
  return (
    <div className={`${GRID} min-h-[56px] transition-colors ${checked ? 'bg-[#f3f6f9]' : 'bg-white'}`}>
      <div className="flex items-center justify-center pl-3 self-stretch">
        <Checkbox checked={checked} onChange={onToggle} />
      </div>
      <div className="flex items-center gap-2 px-3 py-3 min-w-0">
        <span className="flex-shrink-0">{FILE_ICON[s.fileType] ?? FILE_ICON.doc}</span>
        <span className="text-sm font-semibold text-[#001d3d] truncate">{s.fileName}</span>
      </div>
      <div className="px-3 py-3">
        <span className="text-sm font-semibold text-[#475569] truncate block">{s.location}</span>
      </div>
      <div className="px-3 py-3 flex items-center">{children}</div>
      <div className="px-3 py-3 min-w-0">
        <span className="text-sm font-semibold text-[#475569] line-clamp-2">{s.reason}</span>
      </div>
      <div className="flex items-center justify-center pr-1 self-stretch">
        <button
          onClick={e => { e.stopPropagation(); onDismiss() }}
          className="w-6 h-6 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-white transition-colors"
        >
          <IconX size={16} />
        </button>
      </div>
    </div>
  )
}

/* ── Existing folder row ─────────────────────────────────────────── */
function ExistingRow({ s, checked, isFirst, isLast, onToggle, onDismiss, displayFolder, onChangeLocation }: {
  s: Suggestion; checked: boolean; isFirst: boolean; isLast: boolean
  onToggle: () => void; onDismiss: () => void; displayFolder?: string; onChangeLocation?: () => void
}) {
  const folderName = displayFolder ?? s.suggestedFolder
  return (
    <RowBase {...{ s, checked, isFirst, isLast, onToggle, onDismiss, displayFolder }}>
      <FolderChip name={folderName} isNew={false} onClick={onChangeLocation} />
    </RowBase>
  )
}

/* ── New folder row ──────────────────────────────────────────────── */
function NewFolderRow({ s, checked, isFirst, isLast, onToggle, onDismiss, displayFolder, onRename, onChangeLocation }: {
  s: Suggestion; checked: boolean; isFirst: boolean; isLast: boolean
  onToggle: () => void; onDismiss: () => void; displayFolder?: string
  onRename?: () => void; onChangeLocation?: () => void
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const folderName = displayFolder ?? s.suggestedFolder
  useOutsideClick(ref, () => setOpen(false), open)

  return (
    <RowBase {...{ s, checked, isFirst, isLast, onToggle, onDismiss, displayFolder }}>
      <div ref={ref} className="relative">
        <FolderChip name={folderName} isNew={true} onClick={() => setOpen(o => !o)} />
        {open && (
          <div className="absolute top-full left-0 mt-1.5 z-50 w-[240px] bg-white rounded-[12px]
                          border border-gray-200 shadow-[0px_4px_18px_0px_rgba(0,29,61,0.05)] p-2">
            <button
              onMouseDown={e => { e.preventDefault(); setOpen(false); onRename?.() }}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-[#001d3d] hover:bg-gray-50 transition-colors"
            >
              <IconEdit size={18} className="text-gray-500 flex-shrink-0" />
              Rename
            </button>
            <button
              onMouseDown={e => { e.preventDefault(); setOpen(false); onChangeLocation?.() }}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-[#001d3d] hover:bg-gray-50 transition-colors"
            >
              <IconFolderMove size={18} className="text-gray-500 flex-shrink-0" />
              Change location
            </button>
          </div>
        )}
      </div>
    </RowBase>
  )
}
