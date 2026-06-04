import { useState } from 'react'
import {
  IconX, IconSearch, IconLink, IconChevronDown, IconLock,
  IconXCircle, IconEye, IconEdit, IconDownload, IconPlus,
} from '../../ui/Icons'
import Avatar from '../../ui/Avatar'
import { ActionChip } from '../../ui/Chip'
import type { CloudFile, SharedUser, Permission } from '../../../types/cloud'
import { shareModalUsers } from '../../../data/mockData'

type GeneralAccess = 'Restricted' | 'Anyone with the link'

/* ── AI suggestion groups ───────────────────────────────────────────── */
interface SuggestionGroup {
  id: string
  name: string
  handle: string
  initials: string
  reason: string
}

const SUGGESTIONS_BY_TAG: Record<string, SuggestionGroup[]> = {
  Automation:  [
    { id: 'sg-eng',     name: 'Engineering team',  handle: 'engineering@blossom.net', initials: 'E', reason: 'Manages automation workflows'    },
    { id: 'sg-devops',  name: 'DevOps team',        handle: 'devops@blossom.net',      initials: 'D', reason: 'Handles process automation'      },
  ],
  Cards:       [
    { id: 'sg-cards',    name: 'Cards team',     handle: 'cards@blossom.net',    initials: 'C', reason: 'Oversees card operations'   },
    { id: 'sg-payments', name: 'Payments team',  handle: 'payments@blossom.net', initials: 'P', reason: 'Manages payment processing' },
  ],
  Reporting:   [
    { id: 'sg-analytics', name: 'Analytics team', handle: 'analytics@blossom.net', initials: 'A', reason: 'Handles reporting & data'   },
    { id: 'sg-finance',   name: 'Finance team',   handle: 'finance@blossom.net',   initials: 'F', reason: 'Reviews financial reports'  },
  ],
  Security:    [
    { id: 'sg-sec',  name: 'Security team',    handle: 'security@blossom.net', initials: 'S', reason: 'Handles access & security'    },
    { id: 'sg-it',   name: 'IT department',     handle: 'it@blossom.net',       initials: 'I', reason: 'Manages IT infrastructure'    },
  ],
  HR:          [
    { id: 'sg-hr',   name: 'HR department',    handle: 'hr@blossom.net',     initials: 'H', reason: 'Manages people processes'   },
    { id: 'sg-peo',  name: 'People & culture', handle: 'people@blossom.net', initials: 'P', reason: 'Oversees culture & benefits' },
  ],
  Lending:     [
    { id: 'sg-lend',  name: 'Lending team',  handle: 'lending@blossom.net', initials: 'L', reason: 'Manages loan products'    },
    { id: 'sg-fin2',  name: 'Finance team',  handle: 'finance@blossom.net', initials: 'F', reason: 'Reviews financial docs'   },
  ],
  Compliance:  [
    { id: 'sg-legal', name: 'Legal & compliance', handle: 'legal@blossom.net', initials: 'L', reason: 'Oversees compliance'         },
    { id: 'sg-risk',  name: 'Risk management',    handle: 'risk@blossom.net',  initials: 'R', reason: 'Manages risk assessments'   },
  ],
  Design:      [
    { id: 'sg-design',  name: 'Design team',   handle: 'design@blossom.net',  initials: 'D', reason: 'Works on design assets'    },
    { id: 'sg-product', name: 'Product team',  handle: 'product@blossom.net', initials: 'P', reason: 'Defines product direction'  },
  ],
  Marketing:   [
    { id: 'sg-mkt',   name: 'Marketing team', handle: 'marketing@blossom.net', initials: 'M', reason: 'Runs marketing campaigns'  },
    { id: 'sg-brand', name: 'Brand team',     handle: 'brand@blossom.net',     initials: 'B', reason: 'Manages brand guidelines'  },
  ],
  Payments:    [
    { id: 'sg-pay',  name: 'Payments team', handle: 'payments@blossom.net', initials: 'P', reason: 'Manages payment flows'   },
    { id: 'sg-fin3', name: 'Finance team',  handle: 'finance@blossom.net',  initials: 'F', reason: 'Reviews payment reports'  },
  ],
  Operations:  [
    { id: 'sg-ops',   name: 'Operations team', handle: 'ops@blossom.net',   initials: 'O', reason: 'Manages daily operations'   },
    { id: 'sg-admin', name: 'Admin team',      handle: 'admin@blossom.net', initials: 'A', reason: 'Handles admin workflows'    },
  ],
}

const DEFAULT_SUGGESTIONS: SuggestionGroup[] = [
  { id: 'sg-all',  name: 'All departments',  handle: 'all@blossom.net',  initials: 'A', reason: 'Org-wide access'           },
  { id: 'sg-mgmt', name: 'Management team',  handle: 'mgmt@blossom.net', initials: 'M', reason: 'Senior leadership access'  },
]

function getAISuggestions(aiTag?: string): SuggestionGroup[] {
  if (!aiTag) return DEFAULT_SUGGESTIONS
  return SUGGESTIONS_BY_TAG[aiTag] ?? DEFAULT_SUGGESTIONS
}

/* ── Permission sets ────────────────────────────────────────────────── */
type PermOption = { perm: Permission; label: string; icon: React.ReactNode }

const REGULAR_PERMS: PermOption[] = [
  { perm: 'Viewer', label: 'Viewer', icon: <IconEye  size={20} className="text-[#001d3d] flex-shrink-0" /> },
  { perm: 'Editor', label: 'Editor', icon: <IconEdit size={20} className="text-[#001d3d] flex-shrink-0" /> },
]

const EXTERNAL_PERMS: PermOption[] = [
  { perm: 'View only',         label: 'View only',         icon: <IconEye      size={20} className="text-[#001d3d] flex-shrink-0" /> },
  { perm: 'View and download', label: 'View and download', icon: <IconDownload size={20} className="text-[#001d3d] flex-shrink-0" /> },
]

/* ── Radio dot ──────────────────────────────────────────────────────── */
function RadioDot() {
  return <div className="w-4 h-4 rounded-full border-[5px] border-[#001d3d] flex-shrink-0" />
}

/* ── Per-user permission dropdown ───────────────────────────────────── */
interface PermDropdownProps {
  user: SharedUser
  onPermChange: (userId: string, perm: Permission) => void
  onRemove: (userId: string) => void
}

function PermDropdown({ user, onPermChange, onRemove }: PermDropdownProps) {
  const options = user.external ? EXTERNAL_PERMS : REGULAR_PERMS
  return (
    <div className="w-52 bg-white rounded-[12px] border border-[#e0e6ed] shadow-[0px_4px_18px_0px_rgba(0,29,61,0.05)] overflow-hidden">
      <div className="pt-2 px-2">
        <button
          onClick={() => onRemove(user.id)}
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors"
        >
          <IconXCircle size={20} className="text-[#dc2626] flex-shrink-0" />
          <span className="text-sm font-semibold text-[#dc2626]">Remove access</span>
        </button>
      </div>
      <div className="pb-2 px-2">
        <div className="px-3 py-4">
          <p className="text-sm font-medium text-[#64748b]">Permissions</p>
        </div>
        {options.map(({ perm, label, icon }) => (
          <button
            key={perm}
            onClick={() => onPermChange(user.id, perm)}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#f3f6f9] transition-colors"
          >
            {icon}
            <span className="flex-1 text-left text-sm font-semibold text-[#001d3d]">{label}</span>
            {user.permission === perm && <RadioDot />}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ── Build owner SharedUser from file ───────────────────────────────── */
function buildOwnerUser(file: CloudFile): SharedUser {
  if (file.owner === 'Me') {
    return { id: 'owner', name: 'Madison Johnson', handle: '@madi', initials: 'M', permission: 'Owner' }
  }
  const name = file.owner
  return {
    id: 'owner',
    name,
    handle: `@${name.toLowerCase().replace(/\s+/g, '').replace(/\./g, '')}`,
    initials: name[0].toUpperCase(),
    permission: 'Owner',
  }
}

/* ── ShareModal ─────────────────────────────────────────────────────── */
interface ShareModalProps {
  file: CloudFile
  onClose: () => void
  onSave?: () => void
  asSuggestion?: boolean
}

export default function ShareModal({ file, onClose, onSave, asSuggestion }: ShareModalProps) {
  const isEmpty = file.sharedWith.length === 0

  const [search, setSearch]               = useState('')
  const [users, setUsers]                 = useState<SharedUser[]>(
    isEmpty ? [buildOwnerUser(file)] : shareModalUsers
  )
  const [openMenuId, setOpenMenuId]       = useState<string | null>(null)
  const [generalAccess, setGeneralAccess] = useState<GeneralAccess>('Restricted')
  const [accessMenuOpen, setAccessMenuOpen] = useState(false)
  const [addedIds, setAddedIds]           = useState<Set<string>>(new Set())

  const suggestions = getAISuggestions(file.aiTag).filter(s => !addedIds.has(s.id))

  const handlePermChange = (userId: string, perm: Permission) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, permission: perm } : u))
    setOpenMenuId(null)
  }

  const handleRemove = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId))
    setOpenMenuId(null)
  }

  const handleAddSuggestion = (s: SuggestionGroup) => {
    const newUser: SharedUser = {
      id: s.id,
      name: s.name,
      handle: s.handle,
      initials: s.initials,
      role: 'Group',
      permission: 'Viewer',
    }
    setUsers(prev => [...prev, newUser])
    setAddedIds(prev => new Set([...prev, s.id]))
  }

  const handleClose = () => {
    onSave?.()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[500px] h-[624px] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-4 flex-shrink-0">
          <div className="min-w-0 pr-4">
            <h2 className="text-base font-semibold text-gray-800">
              {asSuggestion ? 'Suggest sharing options' : 'Sharing options'}
            </h2>
            <p className="text-sm font-medium text-gray-500 mt-0.5 truncate">{file.name}</p>
          </div>
          <button
            onClick={handleClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="px-6 pb-4 flex-shrink-0">
          <div className="flex items-center gap-3 h-11 px-3 bg-gray-100 rounded-xl">
            <IconSearch size={18} className="text-gray-500 flex-shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Add people"
              className="flex-1 bg-transparent text-sm font-medium text-gray-800 placeholder-gray-500 outline-none"
            />
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 pb-2">

          {/* Users list */}
          {users.map(user => (
            <div key={user.id} className="flex items-center gap-3 py-3 min-h-[56px] relative">
              <Avatar user={user} size="md" showBadge dimmed={user.pending} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${user.pending ? 'text-gray-400' : 'text-gray-800'}`}>
                  {user.name}
                </p>
                <p className="text-xs font-medium text-gray-500 truncate">{user.handle}</p>
              </div>
              <div className="relative flex-shrink-0">
                {user.permission === 'Owner' ? (
                  <span className="text-sm font-semibold text-gray-500">Owner</span>
                ) : (
                  <>
                    <button
                      onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
                      className={`
                        flex items-center gap-1 h-8 px-2 rounded-full border-2 border-white bg-gray-100
                        text-sm font-semibold text-gray-800 hover:bg-gray-200 transition-colors
                        ${user.pending ? 'opacity-60' : ''}
                      `}
                    >
                      {user.permission}
                      <IconChevronDown size={14} className="text-gray-500" />
                    </button>
                    {openMenuId === user.id && (
                      <div className="absolute right-0 top-full mt-1 z-10">
                        <PermDropdown user={user} onPermChange={handlePermChange} onRemove={handleRemove} />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}

          {/* ── AI suggestions (empty state only) ─────────────────── */}
          {isEmpty && suggestions.length > 0 && (
            <div className="mt-2">
              {/* Section header */}
              <div className="flex items-center gap-2 mb-1 py-2">
                <p className="text-2xs font-semibold uppercase tracking-[0.5px] text-gray-500">
                  Suggested by Blossom AI
                </p>
              </div>

              {/* Suggestion rows */}
              {suggestions.map(s => {
                const suggUser: SharedUser = {
                  id: s.id, name: s.name, handle: s.handle,
                  initials: s.initials, role: 'Group', permission: 'Viewer',
                }
                return (
                  <div key={s.id} className="flex items-center gap-3 py-3 min-h-[56px]">
                    <Avatar user={suggUser} size="md" showBadge />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{s.name}</p>
                      <p className="text-xs font-medium text-gray-400 truncate">{s.reason}</p>
                    </div>
                    <button
                      onClick={() => handleAddSuggestion(s)}
                      className="flex items-center gap-1 h-8 px-2 rounded-full border-2 border-white bg-gray-100 text-sm font-semibold text-gray-800 hover:bg-gray-200 transition-colors flex-shrink-0"
                    >
                      <IconPlus size={13} className="text-gray-500" />
                      Add
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 flex-shrink-0 flex items-center justify-between">
          <div className="relative">
            <button
              onClick={() => setAccessMenuOpen(v => !v)}
              className="flex items-center gap-2 h-8 px-2 rounded-full border-2 border-white bg-gray-100 text-sm font-semibold text-gray-800 hover:bg-gray-200 transition-colors"
            >
              <IconLock size={15} className="text-gray-500" />
              {generalAccess === 'Restricted' ? 'Restricted access' : 'Anyone with the link'}
              <IconChevronDown size={14} className="text-gray-500" />
            </button>
            {accessMenuOpen && (
              <div className="absolute left-0 bottom-full mb-1 z-10 w-56 bg-white rounded-xl shadow-modal border border-gray-100 py-1">
                {(['Restricted', 'Anyone with the link'] as GeneralAccess[]).map(opt => (
                  <button
                    key={opt}
                    onClick={() => { setGeneralAccess(opt); setAccessMenuOpen(false) }}
                    className={`w-full text-left px-3 py-2 text-sm font-semibold transition-colors hover:bg-gray-100 ${generalAccess === opt ? 'text-brand' : 'text-gray-800'}`}
                  >
                    {opt === 'Restricted' ? 'Restricted access' : 'Anyone with the link'}
                  </button>
                ))}
              </div>
            )}
          </div>
          <ActionChip
            label="Copy link"
            icon={<IconLink size={16} className="text-gray-500" />}
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  )
}
