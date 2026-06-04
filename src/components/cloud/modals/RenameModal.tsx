import { useState, useEffect, useRef } from 'react'
import { IconX, IconBlossomAI } from '../../ui/Icons'
import type { CloudFile } from '../../../types/cloud'

/* ── Mock AI suggestions per folder id ─────────────────────────── */
const AI_SUGGESTIONS: Record<string, string[]> = {
  '2':  ['Operations Archive', 'Workflow Assets', 'Q4 Transactions'],
  '3':  ['Brand Assets 2023', 'Design Concepts', 'Visual Library'],
  '7':  ['Card Products', 'Credit Portfolio', 'Payment Files'],
  '8':  ['Promotions 2022', 'Member Offers', 'Campaign Assets'],
  '11': ['Q3 Financial Summary', 'Quarterly Reports', 'Performance Data'],
}

const FOLDER_CONTENTS: Record<string, string[]> = {
  '2':  ['Transaction card.jpg', 'Automation process.zip'],
  '3':  ['Creative brief.pdf', 'Mockup v2.fig', 'Brand guidelines.pdf'],
  '7':  ['Credit Card Agreement.pdf', 'Card Rates Q2.pdf', 'Chargeback Policy.docx'],
  '8':  ['Special Offer Nov.jpg', 'Promo Terms.pdf', 'Campaign Report.xlsx'],
  '11': ['Q3 Revenue.xlsx', 'Q3 Loans Report.pdf', 'Q3 Audit.pdf'],
}

interface RenameModalProps {
  file: CloudFile
  onClose: () => void
  onRename: (id: string, newName: string) => void
  asSuggestion?: boolean
}

export default function RenameModal({ file, onClose, onRename, asSuggestion }: RenameModalProps) {
  const [name, setName]           = useState(file.name)
  const [loading, setLoading]     = useState(true)
  const [suggestions, setSugs]    = useState<string[]>([])
  const inputRef                  = useRef<HTMLInputElement>(null)

  /* Auto-focus & select */
  useEffect(() => {
    inputRef.current?.focus()
    inputRef.current?.select()
  }, [])

  /* Simulate AI analysing folder contents */
  useEffect(() => {
    const timer = setTimeout(() => {
      setSugs(AI_SUGGESTIONS[file.id] ?? [])
      setLoading(false)
    }, 900)
    return () => clearTimeout(timer)
  }, [file.id])

  const contents = FOLDER_CONTENTS[file.id] ?? []
  const canSave  = name.trim().length > 0 && name.trim() !== file.name

  const handleSave = () => {
    if (!canSave) return
    onRename(file.id, name.trim())
    onClose()
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[500px] flex flex-col overflow-hidden">

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-5 py-5">
          <p className="text-sm font-semibold text-gray-800">
            {asSuggestion ? 'Suggest a rename' : 'Rename folder'}
          </p>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── Body ───────────────────────────────────────────────── */}
        <div className="px-5 pb-2 flex flex-col gap-4">

          {/* Input */}
          <div className="bg-gray-100 rounded-xl px-3 py-2 flex flex-col gap-0.5 focus-within:ring-2 focus-within:ring-brand/30 transition">
            <label className="text-[10px] font-semibold text-gray-500 leading-none">Name</label>
            <input
              ref={inputRef}
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={handleKey}
              className="bg-transparent text-sm font-medium text-gray-800 outline-none w-full"
            />
          </div>

          {/* ── AI Suggestions ──────────────────────────────────── */}
          <div className="flex flex-col gap-3">

            {/* Label */}
            <div className="flex items-center gap-1.5">
              <IconBlossomAI size={13} className="text-gray-400 flex-shrink-0" />
              <span className="text-xs font-semibold text-gray-400">Blossom AI suggests</span>
            </div>

            {/* Suggestion chips / loading */}
            {loading ? (
              <div className="flex items-center gap-2">
                {[80, 110, 96].map(w => (
                  <div
                    key={w}
                    className="h-[34px] rounded-2xl bg-gray-100 animate-pulse"
                    style={{ width: w }}
                  />
                ))}
              </div>
            ) : suggestions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => setName(s)}
                    className={`
                      px-3 py-2 rounded-2xl text-sm font-semibold transition-colors whitespace-nowrap
                      ${name === s
                        ? 'bg-gray-800 text-white'
                        : 'bg-[#f3f6f9] text-[#001d3d] hover:bg-gray-200'}
                    `}
                  >
                    {s}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs font-medium text-gray-400">
                Not enough content to generate suggestions.
              </p>
            )}
          </div>
        </div>

        {/* ── Footer buttons ─────────────────────────────────────── */}
        <div className="flex items-center justify-end gap-2 px-5 py-5">
          <button
            onClick={onClose}
            className="h-12 px-6 rounded-xl border border-gray-800 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`
              h-12 px-6 rounded-xl text-sm font-semibold transition-colors
              ${canSave
                ? 'bg-brand text-white hover:bg-brand-hover'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'}
            `}
          >
            {asSuggestion ? 'Send suggestion' : 'Save'}
          </button>
        </div>

      </div>
    </div>
  )
}
