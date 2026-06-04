import { useState } from 'react'
import { IconX, IconEdit, IconFolderMove, IconShare } from '../../ui/Icons'

/* ── Types ──────────────────────────────────────────────────────── */
type SuggestionAction = 'rename' | 'move' | 'share'

interface Suggestion {
  id: string
  from: string
  initials: string
  avatarColor: string
  file: string
  action: SuggestionAction
  detail: string        // e.g. new name, destination folder, new person
  timestamp: string
}

/* ── Mock data ──────────────────────────────────────────────────── */
const INITIAL_SUGGESTIONS: Suggestion[] = [
  {
    id: 'sg-1',
    from: 'Jenny J.',
    initials: 'JJ',
    avatarColor: '#7C3AED',
    file: 'Transaction card.jpg',
    action: 'rename',
    detail: 'Card Payment Visual.jpg',
    timestamp: 'May 22, 2025',
  },
  {
    id: 'sg-2',
    from: 'Juan A.',
    initials: 'JA',
    avatarColor: '#16A34A',
    file: 'Special Offer',
    action: 'move',
    detail: 'Marketing / Campaigns',
    timestamp: 'May 21, 2025',
  },
]

/* ── Helpers ────────────────────────────────────────────────────── */
function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-xs"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  )
}

const ACTION_ICON: Record<SuggestionAction, React.ReactNode> = {
  rename: <IconEdit size={14} />,
  move:   <IconFolderMove size={14} />,
  share:  <IconShare size={14} />,
}

const ACTION_COLOR: Record<SuggestionAction, string> = {
  rename: 'bg-amber-100 text-amber-700',
  move:   'bg-blue-100 text-blue-700',
  share:  'bg-purple-100 text-purple-700',
}

const ACTION_LABEL: Record<SuggestionAction, string> = {
  rename: 'Rename',
  move:   'Move',
  share:  'Share',
}

function describeAction(s: Suggestion) {
  if (s.action === 'rename') return <>Rename <b>"{s.file}"</b> to <b>"{s.detail}"</b></>
  if (s.action === 'move')   return <>Move <b>"{s.file}"</b> to <b>{s.detail}</b></>
  return <>Share <b>"{s.file}"</b> with <b>{s.detail}</b></>
}

/* ── Component ──────────────────────────────────────────────────── */
interface SuggestionsReviewModalProps {
  onClose: () => void
}

export default function SuggestionsReviewModal({ onClose }: SuggestionsReviewModalProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>(INITIAL_SUGGESTIONS)
  const [resolved, setResolved]       = useState<Record<string, 'approved' | 'dismissed'>>({})

  const resolve = (id: string, outcome: 'approved' | 'dismissed') => {
    setResolved(prev => ({ ...prev, [id]: outcome }))
    // remove after brief delay for UX
    setTimeout(() => setSuggestions(prev => prev.filter(s => s.id !== id)), 400)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[540px] h-[624px] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 flex-shrink-0 border-b border-gray-100">
          <div>
            <h2 className="text-sm font-semibold text-gray-800">
              File suggestions
              {suggestions.length > 0 && (
                <span className="ml-2 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-amber-100 text-[10px] font-semibold text-amber-700">
                  {suggestions.length}
                </span>
              )}
            </h2>
            <p className="text-xs font-medium text-gray-400 mt-0.5">
              Pending changes suggested by your team
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {suggestions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                <IconX size={20} className="text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-500">All caught up!</p>
              <p className="text-xs font-medium text-gray-400 mt-1">No pending suggestions.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {suggestions.map(s => {
                const isResolving = !!resolved[s.id]
                return (
                  <div
                    key={s.id}
                    className={`
                      flex items-start gap-4 p-4 rounded-2xl border border-gray-100 transition-opacity
                      ${isResolving ? 'opacity-40 pointer-events-none' : ''}
                    `}
                  >
                    {/* Avatar */}
                    <Avatar initials={s.initials} color={s.avatarColor} />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-sm font-semibold text-gray-800">{s.from}</span>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${ACTION_COLOR[s.action]}`}>
                          {ACTION_ICON[s.action]}
                          {ACTION_LABEL[s.action]}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-gray-600 leading-snug">
                        {describeAction(s)}
                      </p>
                      <p className="text-xs font-medium text-gray-400 mt-1">{s.timestamp}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
                      <button
                        onClick={() => resolve(s.id, 'dismissed')}
                        className="h-8 px-3 rounded-lg border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        Dismiss
                      </button>
                      <button
                        onClick={() => resolve(s.id, 'approved')}
                        className="h-8 px-3 rounded-lg bg-brand text-white text-xs font-semibold hover:bg-brand-hover transition-colors"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
