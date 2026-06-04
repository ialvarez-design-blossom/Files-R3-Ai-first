import { useState, type ReactNode } from 'react'
import { IconX, IconDocument, IconPhoto, IconZip, IconBlossomAI } from '../../ui/Icons'
import Checkbox from '../../ui/Checkbox'

/* ── File item ───────────────────────────────────────────────────── */
export interface ReviewFile {
  id: string
  name: string
  type: 'pdf' | 'image' | 'zip' | 'doc'
  size: string
  date: string
  detail?: string   // e.g. "2 copies", "Last accessed: Jan 2024"
}

/* ── Suggestion types ────────────────────────────────────────────── */
export type SuggestionKind = 'large' | 'duplicates' | 'unused' | 'shared'

interface SuggestionConfig {
  title: string
  aiNote: string
  savings: string
  primaryAction: string
  primaryDanger: boolean
  secondaryAction?: string
  files: ReviewFile[]
}

const CONFIGS: Record<SuggestionKind, SuggestionConfig> = {
  large: {
    title: 'Files larger than 1 GB',
    aiNote: 'These files take up a large portion of your storage. Removing them could free up significant space.',
    savings: '4.1 GB',
    primaryAction: 'Delete',
    primaryDanger: true,
    files: [
      { id: 'l1', name: 'Transaction card.jpg',          type: 'image', size: '1.8 GB', date: '09/06/2022' },
      { id: 'l2', name: 'Multiple failed sign in.pdf',   type: 'pdf',   size: '1.2 GB', date: '10/10/2023' },
      { id: 'l3', name: 'Loan_Q1.pdf',                   type: 'pdf',   size: '1.1 GB', date: '08/04/2022' },
    ],
  },
  duplicates: {
    title: '3 Duplicate files detected',
    aiNote: 'Blossom AI found files with identical content under different names or locations.',
    savings: '2.4 GB',
    primaryAction: 'Remove duplicates',
    primaryDanger: true,
    files: [
      { id: 'd1', name: 'Transaction card.jpg',          type: 'image', size: '890 MB', date: '09/06/2022', detail: '2 copies' },
      { id: 'd2', name: 'Multiple failed sign in.pdf',   type: 'pdf',   size: '780 MB', date: '10/10/2023', detail: '2 copies' },
      { id: 'd3', name: 'Loan_Q1.pdf',                   type: 'pdf',   size: '730 MB', date: '08/04/2022', detail: '2 copies' },
    ],
  },
  unused: {
    title: '8 files unused for 12+ months',
    aiNote: "These files haven't been opened or modified in over a year. Archiving or deleting them can free up space.",
    savings: '1.8 GB',
    primaryAction: 'Delete',
    primaryDanger: true,
    secondaryAction: 'Archive',
    files: [
      { id: 'u1', name: 'Enrollment.zip',                type: 'zip',   size: '380 MB', date: '08/02/2022', detail: 'Last opened: Jan 2024' },
      { id: 'u2', name: 'Student Loans.zip',             type: 'zip',   size: '320 MB', date: '08/04/2022', detail: 'Last opened: Feb 2024' },
      { id: 'u3', name: 'Home Equity Loans.pdf',         type: 'pdf',   size: '240 MB', date: '09/04/2022', detail: 'Last opened: Mar 2024' },
      { id: 'u4', name: 'Current Loan Rates.jpg',        type: 'image', size: '220 MB', date: '09/04/2022', detail: 'Last opened: Mar 2024' },
      { id: 'u5', name: 'Automation process.zip',        type: 'zip',   size: '200 MB', date: '09/06/2022', detail: 'Last opened: Apr 2024' },
      { id: 'u6', name: 'Credit Card.jpg',               type: 'image', size: '180 MB', date: '09/04/2022', detail: 'Last opened: Apr 2024' },
      { id: 'u7', name: 'Mastercard Signed Agreement.pdf', type: 'pdf', size: '140 MB', date: '09/04/2022', detail: 'Last opened: May 2024' },
      { id: 'u8', name: 'Employee handbook.pdf',         type: 'pdf',   size: '120 MB', date: '09/04/2022', detail: 'Last opened: May 2024' },
    ],
  },
  shared: {
    title: '2 externally shared files may contain sensitive data',
    aiNote: 'These files are shared with external parties and may contain sensitive financial or personal information.',
    savings: '',
    primaryAction: 'Revoke access',
    primaryDanger: true,
    files: [
      { id: 's1', name: 'Current Loan Rates.jpg',        type: 'image', size: '14 MB',  date: '09/04/2022', detail: 'Shared with 3 people' },
      { id: 's2', name: 'Automation process.zip',        type: 'zip',   size: '240 KB', date: '09/06/2022', detail: 'Shared with 1 person' },
    ],
  },
}

const FILE_ICON: Record<string, ReactNode> = {
  pdf:   <IconDocument size={18} className="text-gray-600" />,
  image: <IconPhoto    size={18} className="text-gray-600" />,
  zip:   <IconZip      size={18} className="text-gray-600" />,
  doc:   <IconDocument size={18} className="text-gray-600" />,
}

/* ── Component ───────────────────────────────────────────────────── */
interface StorageSuggestionModalProps {
  kind: SuggestionKind
  onClose: () => void
}

export default function StorageSuggestionModal({ kind, onClose }: StorageSuggestionModalProps) {
  const cfg = CONFIGS[kind]
  const [selected, setSelected] = useState<Set<string>>(new Set(cfg.files.map(f => f.id)))

  const allChecked  = cfg.files.length > 0 && cfg.files.every(f => selected.has(f.id))
  const someChecked = cfg.files.some(f => selected.has(f.id)) && !allChecked

  const toggleAll = () =>
    setSelected(allChecked ? new Set() : new Set(cfg.files.map(f => f.id)))

  const toggleOne = (id: string) =>
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const selectedCount = selected.size

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[640px] max-h-[680px] flex flex-col overflow-hidden">

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 flex-shrink-0">
          <h2 className="text-sm font-semibold text-gray-800">{cfg.title}</h2>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── AI context banner ────────────────────────────────────── */}
        <div className="mx-6 mb-4 flex items-start gap-3 px-4 py-3 bg-gray-50 rounded-xl flex-shrink-0">
          <IconBlossomAI size={16} className="text-gray-400 flex-shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-500 leading-[18px]">{cfg.aiNote}</p>
          </div>
          {cfg.savings && (
            <div className="flex-shrink-0 text-right">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-[0.5px] whitespace-nowrap">Frees up</p>
              <p className="text-sm font-semibold text-gray-800 whitespace-nowrap">{cfg.savings}</p>
            </div>
          )}
        </div>

        {/* ── Table header ─────────────────────────────────────────── */}
        <div className="flex-shrink-0 grid grid-cols-[28px_minmax(0,1fr)_80px_120px] items-center gap-3 px-6 h-9">
          <Checkbox checked={allChecked} indeterminate={someChecked} onChange={toggleAll} />
          <span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-400">Name</span>
          <span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-400 text-right">Size</span>
          <span className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-400">{cfg.files[0]?.detail ? 'Detail' : 'Date modified'}</span>
        </div>

        {/* ── File list ────────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-4 pb-2">
          {cfg.files.map(file => {
            const checked = selected.has(file.id)
            return (
              <div
                key={file.id}
                onClick={() => toggleOne(file.id)}
                className={`
                  grid grid-cols-[28px_minmax(0,1fr)_80px_120px] items-center gap-3
                  px-2 h-[52px] rounded-xl cursor-pointer select-none transition-colors
                  ${checked ? 'bg-gray-100' : 'hover:bg-gray-50'}
                `}
              >
                {/* Checkbox */}
                <div onClick={e => e.stopPropagation()}>
                  <Checkbox checked={checked} onChange={() => toggleOne(file.id)} />
                </div>

                {/* Name */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                    {FILE_ICON[file.type] ?? FILE_ICON.doc}
                  </span>
                  <span className="text-sm font-semibold text-gray-800 truncate">{file.name}</span>
                </div>

                {/* Size */}
                <span className="text-sm font-medium text-gray-500 text-right tabular-nums">{file.size}</span>

                {/* Detail / date */}
                <span className="text-sm font-medium text-gray-400 truncate">
                  {file.detail ?? file.date}
                </span>
              </div>
            )
          })}
        </div>

        {/* ── Footer ───────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 py-5 flex-shrink-0 border-t border-gray-100">
          {/* Left: selected count */}
          <span className="text-sm font-medium text-gray-400">
            {selectedCount > 0
              ? `${selectedCount} file${selectedCount === 1 ? '' : 's'} selected`
              : 'No files selected'}
          </span>

          {/* Right: actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="h-10 px-5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>

            {cfg.secondaryAction && (
              <button
                disabled={selectedCount === 0}
                className="h-10 px-5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                {cfg.secondaryAction} {selectedCount > 0 ? `${selectedCount}` : ''}
              </button>
            )}

            <button
              disabled={selectedCount === 0}
              className={`
                h-10 px-5 rounded-xl text-sm font-semibold text-white transition-colors
                disabled:opacity-40 disabled:pointer-events-none
                ${cfg.primaryDanger
                  ? 'bg-red-500 hover:bg-red-600'
                  : 'bg-brand hover:bg-brand-hover'}
              `}
            >
              {cfg.primaryAction}{selectedCount > 0 ? ` ${selectedCount} file${selectedCount === 1 ? '' : 's'}` : ''}
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
