import { useState, useRef, useEffect } from 'react'
import { IconX, IconSend } from '../../ui/Icons'
import type { CloudFile } from '../../../types/cloud'

/* ── Mentionable users ──────────────────────────────────────────── */
const MENTION_USERS = [
  { id: 'madi',     name: 'Madison Johnson', initials: 'MJ', avatarColor: '#2563EB', handle: '@madi'     },
  { id: 'jenny',    name: 'Jenny Jordan',    initials: 'JJ', avatarColor: '#7C3AED', handle: '@jenny'    },
  { id: 'juan',     name: 'Juan Arenas',     initials: 'JA', avatarColor: '#16A34A', handle: '@juan'     },
  { id: 'jane',     name: 'Jane Selman',     initials: 'JS', avatarColor: '#DB2777', handle: '@Selmanjane'},
  { id: 'courtney', name: 'Courtney Henry',  initials: 'CH', avatarColor: '#EA580C', handle: '@courtney' },
  { id: 'lindsay',  name: 'Lindsay K.',      initials: 'LK', avatarColor: '#0891B2', handle: '@lindsay'  },
]

/* ── Types ──────────────────────────────────────────────────────── */
interface Reply {
  id: string
  author: string
  initials: string
  avatarColor: string
  text: string
  timestamp: string
}

interface Comment {
  id: string
  author: string
  initials: string
  avatarColor: string
  text: string
  timestamp: string
  replies: Reply[]
}

/* ── Per-file seed comments ─────────────────────────────────────── */
const SEED_COMMENTS: Record<string, Comment[]> = {
  '1': [
    {
      id: 'c1-1',
      author: 'Me',
      initials: 'ME',
      avatarColor: '#2563EB',
      text: 'This report shows 14 failed attempts in a 3-hour window. We need to escalate to the security team ASAP.',
      timestamp: 'May 22, 2025',
      replies: [
        {
          id: 'c1-1-r1',
          author: 'Juan A.',
          initials: 'JA',
          avatarColor: '#16A34A',
          text: 'Already flagged it with IT. They are investigating the IP source.',
          timestamp: 'May 22, 2025',
        },
        {
          id: 'c1-1-r2',
          author: 'Me',
          initials: 'ME',
          avatarColor: '#2563EB',
          text: 'Good. Keep me posted on their findings before end of day.',
          timestamp: 'May 22, 2025',
        },
      ],
    },
    {
      id: 'c1-2',
      author: 'Lindsay K.',
      initials: 'LK',
      avatarColor: '#DB2777',
      text: 'Added this to the Q2 security incident log. Sharing with compliance next week.',
      timestamp: 'May 22, 2025',
      replies: [],
    },
  ],
  '6': [
    {
      id: 'c6-1',
      author: 'Me',
      initials: 'ME',
      avatarColor: '#2563EB',
      text: 'Rates were updated as of September 2022. Make sure the public-facing page is also updated with this version.',
      timestamp: 'Sep 05, 2022',
      replies: [
        {
          id: 'c6-1-r1',
          author: 'Juan A.',
          initials: 'JA',
          avatarColor: '#16A34A',
          text: "I'll handle the website update today.",
          timestamp: 'Sep 05, 2022',
        },
      ],
    },
  ],
  '10': [
    {
      id: 'c10-1',
      author: 'Jenny J.',
      initials: 'JJ',
      avatarColor: '#7C3AED',
      text: 'Signed copy received and archived. Legal has approved the final terms.',
      timestamp: 'Aug 16, 2022',
      replies: [],
    },
    {
      id: 'c10-2',
      author: 'Me',
      initials: 'ME',
      avatarColor: '#2563EB',
      text: 'Do we need to send a copy to the client portal as well?',
      timestamp: 'Aug 16, 2022',
      replies: [
        {
          id: 'c10-2-r1',
          author: 'Jenny J.',
          initials: 'JJ',
          avatarColor: '#7C3AED',
          text: 'Yes, uploading now to their shared folder.',
          timestamp: 'Aug 16, 2022',
        },
      ],
    },
  ],
  '9': [
    {
      id: 'c9-1',
      author: 'Juan A.',
      initials: 'JA',
      avatarColor: '#16A34A',
      text: 'Section 4 has outdated interest figures. We should revise before presenting to clients.',
      timestamp: 'Sep 03, 2022',
      replies: [
        {
          id: 'c9-1-r1',
          author: 'Me',
          initials: 'ME',
          avatarColor: '#2563EB',
          text: 'Noted. I will update and re-upload by Thursday.',
          timestamp: 'Sep 03, 2022',
        },
      ],
    },
  ],
  '12': [
    {
      id: 'c12-1',
      author: 'Jenny J.',
      initials: 'JJ',
      avatarColor: '#7C3AED',
      text: 'Annual review done. No major changes needed — just updated the PTO policy in section 7.',
      timestamp: 'Jul 21, 2022',
      replies: [],
    },
  ],
}

/* ── Avatar ─────────────────────────────────────────────────────── */
function Avatar({ initials, color, size }: { initials: string; color: string; size: number }) {
  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold"
      style={{ width: size, height: size, backgroundColor: color, fontSize: Math.round(size * 0.36) }}
    >
      {initials}
    </div>
  )
}

/* ── Empty state icon ───────────────────────────────────────────── */
function EmptyIcon() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M40 9.625L20 9.625C14.27 9.625 9.625 14.27 9.625 20V40C9.625 45.73 14.27 50.375 20 50.375H30C31.1736 50.375 32.125 51.3264 32.125 52.5C32.125 53.6736 31.1736 54.625 30 54.625H20C11.9228 54.625 5.375 48.0772 5.375 40V20C5.375 11.9228 11.9228 5.375 20 5.375L40 5.375C48.0772 5.375 54.625 11.9228 54.625 20V30C54.625 31.1736 53.6736 32.125 52.5 32.125C51.3264 32.125 50.375 31.1736 50.375 30V20C50.375 14.27 45.73 9.625 40 9.625Z" fill="#6366F1"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M15.375 40C15.375 38.8264 16.3264 37.875 17.5 37.875H30C31.1736 37.875 32.125 38.8264 32.125 40C32.125 41.1736 31.1736 42.125 30 42.125H17.5C16.3264 42.125 15.375 41.1736 15.375 40Z" fill="#6366F1"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M15.375 30C15.375 28.8264 16.3264 27.875 17.5 27.875H42.5C43.6736 27.875 44.625 28.8264 44.625 30C44.625 31.1736 43.6736 32.125 42.5 32.125H17.5C16.3264 32.125 15.375 31.1736 15.375 30Z" fill="#6366F1"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M15.375 20C15.375 18.8264 16.3264 17.875 17.5 17.875H42.5C43.6736 17.875 44.625 18.8264 44.625 20C44.625 21.1736 43.6736 22.125 42.5 22.125H17.5C16.3264 22.125 15.375 21.1736 15.375 20Z" fill="#6366F1"/>
      <path d="M49.6249 42.5C49.6249 41.3264 48.6735 40.375 47.4999 40.375C46.3263 40.375 45.3749 41.3264 45.3749 42.5V45.375H42.4999C41.3263 45.375 40.3749 46.3264 40.3749 47.5C40.3749 48.6736 41.3263 49.625 42.4999 49.625H45.3749V52.5C45.3749 53.6736 46.3263 54.625 47.4999 54.625C48.6735 54.625 49.6249 53.6736 49.6249 52.5V49.625H52.4999C53.6735 49.625 54.6249 48.6736 54.6249 47.5C54.6249 46.3264 53.6735 45.375 52.4999 45.375H49.6249V42.5Z" fill="#6366F1"/>
    </svg>
  )
}

/* ── Comment text with @mention links ──────────────────────────── */
function CommentText({ text }: { text: string }) {
  // Token-based split that handles "First Last" names
  const tokens: { type: 'text' | 'mention'; value: string }[] = []
  const mentionRegex = /@([\w][\w .'-]*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = mentionRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) })
    }
    tokens.push({ type: 'mention', value: match[0] })
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) })
  }

  return (
    <p className="text-sm font-medium text-gray-600 leading-relaxed">
      {tokens.map((token, i) =>
        token.type === 'mention' ? (
          <button
            key={i}
            onClick={() => {}}
            className="inline font-semibold text-brand hover:underline hover:text-brand-hover transition-colors cursor-pointer"
          >
            {token.value}
          </button>
        ) : (
          <span key={i}>{token.value}</span>
        )
      )}
    </p>
  )
}

/* ── Inline reply input ─────────────────────────────────────────── */
function ReplyInput({ onSubmit, onCancel }: { onSubmit: (text: string) => void; onCancel: () => void }) {
  const [value, setValue] = useState('')

  const submit = () => {
    if (!value.trim()) return
    onSubmit(value.trim())
    setValue('')
  }

  return (
    <div className="mt-3 border border-gray-200 rounded-xl overflow-hidden">
      <textarea
        autoFocus
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
          if (e.key === 'Escape') onCancel()
        }}
        placeholder="Write a reply…"
        rows={2}
        className="w-full px-4 pt-3 pb-1 text-sm font-medium text-gray-800 placeholder-gray-400 outline-none resize-none"
      />
      <div className="flex items-center justify-end gap-2 px-3 pb-3">
        <button
          onClick={onCancel}
          className="h-8 px-3 rounded-lg text-xs font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={submit}
          disabled={!value.trim()}
          className={`flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-semibold transition-colors
            ${value.trim() ? 'bg-brand text-white hover:bg-brand-hover' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        >
          <IconSend size={13} />
          Publish
        </button>
      </div>
    </div>
  )
}

/* ── Comment thread ─────────────────────────────────────────────── */
function CommentThread({
  comment,
  onAddReply,
}: {
  comment: Comment
  onAddReply: (commentId: string, text: string) => void
}) {
  const [replying, setReplying] = useState(false)

  return (
    <div className="py-5">
      {/* Root comment */}
      <div className="flex gap-3">
        <Avatar initials={comment.initials} color={comment.avatarColor} size={36} />
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-800">{comment.author}</span>
            <span className="text-xs font-medium text-gray-400 flex-shrink-0">{comment.timestamp}</span>
          </div>
          <CommentText text={comment.text} />
          <button
            onClick={() => setReplying(v => !v)}
            className="mt-2 text-xs font-semibold text-gray-400 hover:text-brand transition-colors"
          >
            Reply
          </button>
        </div>
      </div>

      {/* Replies */}
      {(comment.replies.length > 0 || replying) && (
        <div className="ml-[18px] mt-3 pl-4 border-l-2 border-gray-100 flex flex-col gap-4">
          {comment.replies.map(reply => (
            <div key={reply.id} className="flex gap-3">
              <Avatar initials={reply.initials} color={reply.avatarColor} size={32} />
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="text-sm font-semibold text-gray-800">{reply.author}</span>
                  <span className="text-xs font-medium text-gray-400 flex-shrink-0">{reply.timestamp}</span>
                </div>
                <CommentText text={reply.text} />
              </div>
            </div>
          ))}

          {replying && (
            <ReplyInput
              onSubmit={text => { onAddReply(comment.id, text); setReplying(false) }}
              onCancel={() => setReplying(false)}
            />
          )}
        </div>
      )}
    </div>
  )
}

/* ── Main modal ─────────────────────────────────────────────────── */
interface FileActivityModalProps {
  file: CloudFile
  onClose: () => void
}

export default function FileActivityModal({ file, onClose }: FileActivityModalProps) {
  const [comments, setComments]           = useState<Comment[]>(() => SEED_COMMENTS[file.id] ?? [])
  const [newComment, setNewComment]       = useState('')
  const [mentionQuery, setMentionQuery]   = useState<string | null>(null)
  const [mentionStart, setMentionStart]   = useState(-1)
  const [mentionIndex, setMentionIndex]   = useState(0)
  const textareaRef                       = useRef<HTMLTextAreaElement>(null)

  /* ── Filtered mention suggestions ──────────────────────────────── */
  const mentionSuggestions = mentionQuery !== null
    ? MENTION_USERS.filter(u =>
        u.name.toLowerCase().includes(mentionQuery.toLowerCase()) ||
        u.handle.toLowerCase().includes(mentionQuery.toLowerCase())
      )
    : []

  /* Reset highlight index when suggestions change */
  useEffect(() => { setMentionIndex(0) }, [mentionQuery])

  /* ── Detect @mention while typing ──────────────────────────────── */
  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val    = e.target.value
    const cursor = e.target.selectionStart ?? val.length
    setNewComment(val)

    const textBeforeCursor = val.slice(0, cursor)
    const match            = textBeforeCursor.match(/@([^\s@]*)$/)
    if (match) {
      setMentionQuery(match[1])
      setMentionStart(cursor - match[0].length)
    } else {
      setMentionQuery(null)
      setMentionStart(-1)
    }
  }

  /* ── Insert selected mention ────────────────────────────────────── */
  const handleSelectMention = (user: typeof MENTION_USERS[0]) => {
    const before  = newComment.slice(0, mentionStart)
    const after   = newComment.slice(mentionStart + 1 + (mentionQuery?.length ?? 0))
    const next    = `${before}@${user.name} ${after}`
    setNewComment(next)
    setMentionQuery(null)
    setMentionStart(-1)
    setTimeout(() => {
      textareaRef.current?.focus()
      const pos = (before + '@' + user.name + ' ').length
      textareaRef.current?.setSelectionRange(pos, pos)
    }, 0)
  }

  /* ── Keyboard navigation for mention dropdown ───────────────────── */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (mentionQuery !== null && mentionSuggestions.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setMentionIndex(i => (i + 1) % mentionSuggestions.length)
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setMentionIndex(i => (i - 1 + mentionSuggestions.length) % mentionSuggestions.length)
        return
      }
      if (e.key === 'Enter') {
        e.preventDefault()
        handleSelectMention(mentionSuggestions[mentionIndex])
        return
      }
      if (e.key === 'Escape') {
        setMentionQuery(null)
        return
      }
    }
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleAddComment()
  }

  const handleAddReply = (commentId: string, text: string) => {
    setComments(prev => prev.map(c =>
      c.id !== commentId ? c : {
        ...c,
        replies: [...c.replies, {
          id: `${c.id}-r${c.replies.length + 1}`,
          author: 'Me',
          initials: 'ME',
          avatarColor: '#2563EB',
          text,
          timestamp: 'Just now',
        }],
      }
    ))
  }

  const handleAddComment = () => {
    if (!newComment.trim()) return
    setComments(prev => [
      {
        id: `new-${Date.now()}`,
        author: 'Me',
        initials: 'ME',
        avatarColor: '#2563EB',
        text: newComment.trim(),
        timestamp: 'Just now',
        replies: [],
      },
      ...prev,
    ])
    setNewComment('')
    setMentionQuery(null)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[500px] h-[624px] flex flex-col overflow-hidden">

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="flex items-start justify-between px-5 pt-5 pb-4 flex-shrink-0">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-gray-800">Comments</h2>
            <p className="text-sm font-medium text-gray-400 truncate mt-0.5">{file.name}</p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4 -mt-1"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── Comment list ─────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-5 min-h-0">
          {comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <EmptyIcon />
              <p className="font-semibold text-gray-800" style={{ fontSize: 24, lineHeight: '30px' }}>No comments yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {comments.map(c => (
                <CommentThread key={c.id} comment={c} onAddReply={handleAddReply} />
              ))}
            </div>
          )}
        </div>

        {/* ── Textarea + @mention dropdown ─────────────────────────── */}
        <div className="flex-shrink-0 px-5 pb-5 pt-2 relative">

          {/* @mention dropdown — floats above the textarea */}
          {mentionQuery !== null && mentionSuggestions.length > 0 && (
            <div className="absolute bottom-full left-5 right-5 mb-2 bg-white border border-gray-200 rounded-2xl shadow-modal overflow-hidden z-10">
              {/* Header label */}
              <div className="px-4 pt-3 pb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.5px] text-gray-400">
                  Team members
                </span>
              </div>
              {/* Suggestions */}
              {mentionSuggestions.map((user, i) => (
                <button
                  key={user.id}
                  onMouseDown={e => { e.preventDefault(); handleSelectMention(user) }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors
                    ${i === mentionIndex ? 'bg-brand/5' : 'hover:bg-gray-50'}`}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-semibold"
                    style={{ backgroundColor: user.avatarColor }}
                  >
                    {user.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 leading-tight">{user.name}</p>
                    <p className="text-xs font-medium text-gray-400">{user.handle}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="h-[114px] border border-[#bcccde] rounded-2xl p-4 shadow-sm flex flex-col justify-between focus-within:border-brand transition-colors overflow-hidden">
            <textarea
              ref={textareaRef}
              value={newComment}
              onChange={handleCommentChange}
              onKeyDown={handleKeyDown}
              placeholder="Type a comment..."
              className="flex-1 w-full text-sm font-medium text-gray-800 placeholder-gray-400 outline-none resize-none"
            />
            <div className="flex items-center justify-end">
              <button
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className={`flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-semibold transition-colors
                  ${newComment.trim()
                    ? 'bg-brand text-white hover:bg-brand-hover'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              >
                <IconSend size={16} />
                Publish
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
