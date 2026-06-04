import { IconX, IconClock } from '../../ui/Icons'
import type { CloudFile } from '../../../types/cloud'

/* ── Types ──────────────────────────────────────────────────────── */
type ActivityKind = 'upload' | 'rename' | 'move' | 'share' | 'download' | 'comment' | 'delete'

interface ActivityEvent {
  id: string
  kind: ActivityKind
  actor: string
  initials: string
  avatarColor: string
  description: string
  timestamp: string
}

/* ── Per-file seed events ───────────────────────────────────────── */
const SEED_ACTIVITY: Record<string, ActivityEvent[]> = {
  '1': [
    { id: 'a1-1', kind: 'comment',  actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Added a comment',                             timestamp: 'May 22, 2025 · 3:05 PM'  },
    { id: 'a1-2', kind: 'comment',  actor: 'Juan A.',  initials: 'JA', avatarColor: '#16A34A', description: 'Replied to a comment',                        timestamp: 'May 22, 2025 · 11:32 AM' },
    { id: 'a1-3', kind: 'comment',  actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Added a comment',                             timestamp: 'May 22, 2025 · 10:14 AM' },
    { id: 'a1-4', kind: 'share',    actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Shared with Courtney Henry (Viewer restricted)', timestamp: 'May 21, 2025 · 9:00 AM'  },
    { id: 'a1-5', kind: 'move',     actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Moved to Security / Incidents',               timestamp: 'May 20, 2025 · 2:18 PM'  },
    { id: 'a1-6', kind: 'download', actor: 'Juan A.',  initials: 'JA', avatarColor: '#16A34A', description: 'Downloaded',                                  timestamp: 'May 19, 2025 · 4:00 PM'  },
    { id: 'a1-7', kind: 'upload',   actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Uploaded file',                               timestamp: 'May 16, 2025 · 10:02 AM' },
  ],
  '6': [
    { id: 'a6-1', kind: 'comment',  actor: 'Juan A.', initials: 'JA', avatarColor: '#16A34A', description: 'Replied to a comment',                        timestamp: 'Sep 05, 2022 · 9:22 AM' },
    { id: 'a6-2', kind: 'comment',  actor: 'Me',      initials: 'ME', avatarColor: '#2563EB', description: 'Added a comment',                             timestamp: 'Sep 05, 2022 · 9:00 AM' },
    { id: 'a6-3', kind: 'share',    actor: 'Me',      initials: 'ME', avatarColor: '#2563EB', description: 'Shared with Madison Johnson (Editor)',         timestamp: 'Sep 04, 2022 · 3:10 PM' },
    { id: 'a6-4', kind: 'rename',   actor: 'Me',      initials: 'ME', avatarColor: '#2563EB', description: 'Renamed from "Loan_Rates_Sep.jpg"',            timestamp: 'Sep 04, 2022 · 2:50 PM' },
    { id: 'a6-5', kind: 'upload',   actor: 'Me',      initials: 'ME', avatarColor: '#2563EB', description: 'Uploaded file',                               timestamp: 'Sep 04, 2022 · 2:45 PM' },
  ],
  '10': [
    { id: 'a10-1', kind: 'comment',  actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Replied to a comment',                      timestamp: 'Aug 16, 2022 · 3:01 PM'  },
    { id: 'a10-2', kind: 'comment',  actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Added a comment',                           timestamp: 'Aug 16, 2022 · 2:45 PM'  },
    { id: 'a10-3', kind: 'comment',  actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Added a comment',                           timestamp: 'Aug 16, 2022 · 2:10 PM'  },
    { id: 'a10-4', kind: 'share',    actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Shared with Jenny J. (Editor)',              timestamp: 'Aug 15, 2022 · 5:00 PM'  },
    { id: 'a10-5', kind: 'download', actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Downloaded',                                timestamp: 'Aug 15, 2022 · 4:30 PM'  },
    { id: 'a10-6', kind: 'upload',   actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Uploaded file',                             timestamp: 'Aug 15, 2022 · 10:00 AM' },
  ],
  '9': [
    { id: 'a9-1', kind: 'comment',  actor: 'Me',       initials: 'ME', avatarColor: '#2563EB', description: 'Replied to a comment',            timestamp: 'Sep 03, 2022 · 12:00 PM' },
    { id: 'a9-2', kind: 'comment',  actor: 'Juan A.',  initials: 'JA', avatarColor: '#16A34A', description: 'Added a comment',                 timestamp: 'Sep 03, 2022 · 11:15 AM' },
    { id: 'a9-3', kind: 'share',    actor: 'Jane C.',  initials: 'JC', avatarColor: '#D97706', description: 'Shared with Madison Johnson',      timestamp: 'Sep 02, 2022 · 3:00 PM'  },
    { id: 'a9-4', kind: 'upload',   actor: 'Jane C.',  initials: 'JC', avatarColor: '#D97706', description: 'Uploaded file',                   timestamp: 'Sep 01, 2022 · 9:30 AM'  },
  ],
  '12': [
    { id: 'a12-1', kind: 'comment',  actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Added a comment',              timestamp: 'Jul 21, 2022 · 10:00 AM' },
    { id: 'a12-2', kind: 'share',    actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Shared with Courtney Henry (Viewer restricted)', timestamp: 'Jul 20, 2022 · 4:00 PM' },
    { id: 'a12-3', kind: 'rename',   actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Renamed from "Handbook_v3.pdf"', timestamp: 'Jul 20, 2022 · 3:45 PM' },
    { id: 'a12-4', kind: 'upload',   actor: 'Jenny J.', initials: 'JJ', avatarColor: '#7C3AED', description: 'Uploaded file',                timestamp: 'Jul 20, 2022 · 3:40 PM' },
  ],
}

const FALLBACK_ACTIVITY: ActivityEvent[] = [
  { id: 'fb-1', kind: 'upload', actor: 'Me', initials: 'ME', avatarColor: '#2563EB', description: 'Uploaded file', timestamp: 'Recently' },
]

/* ── Kind badges ────────────────────────────────────────────────── */
const KIND_COLOR: Record<ActivityKind, string> = {
  upload:   'bg-brand/10 text-brand',
  rename:   'bg-amber-100 text-amber-600',
  move:     'bg-blue-100 text-blue-600',
  share:    'bg-purple-100 text-purple-600',
  download: 'bg-gray-100 text-gray-500',
  comment:  'bg-green-100 text-green-600',
  delete:   'bg-red-100 text-red-600',
}

const KIND_LABEL: Record<ActivityKind, string> = {
  upload:   'Uploaded',
  rename:   'Renamed',
  move:     'Moved',
  share:    'Shared',
  download: 'Downloaded',
  comment:  'Comment',
  delete:   'Deleted',
}

/* ── Avatar ─────────────────────────────────────────────────────── */
function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <div
      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-[10px]"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  )
}

/* ── Component ──────────────────────────────────────────────────── */
interface FileActivityLogModalProps {
  file: CloudFile
  onClose: () => void
}

export default function FileActivityLogModal({ file, onClose }: FileActivityLogModalProps) {
  const events = SEED_ACTIVITY[file.id] ?? FALLBACK_ACTIVITY

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[540px] h-[560px] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 flex-shrink-0 border-b border-gray-100">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <IconClock size={16} className="text-gray-500 flex-shrink-0" />
              <h2 className="text-sm font-semibold text-gray-800">Activity</h2>
            </div>
            <p className="text-xs font-medium text-gray-400 truncate max-w-[380px]">{file.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4 -mt-1"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* Timeline */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex flex-col">
            {events.map((ev, i) => (
              <div key={ev.id} className="flex gap-3 relative pb-1">
                {/* Vertical connector */}
                {i < events.length - 1 && (
                  <span className="absolute left-[13px] top-9 bottom-0 w-[2px] bg-gray-100" />
                )}

                <Avatar initials={ev.initials} color={ev.avatarColor} />

                <div className="flex-1 min-w-0 pb-4">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="text-sm font-semibold text-gray-800">{ev.actor}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${KIND_COLOR[ev.kind]}`}>
                      {KIND_LABEL[ev.kind]}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-500 leading-snug">{ev.description}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <IconClock size={11} className="text-gray-300 flex-shrink-0" />
                    <span className="text-xs font-medium text-gray-400">{ev.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
