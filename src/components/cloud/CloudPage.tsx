import { useState, useMemo, useCallback, useEffect, type MouseEvent } from 'react'
import SearchBar from '../ui/SearchBar'
import { ChoiceChip, FilterChip, ActionChip } from '../ui/Chip'
import { IconCloud, IconFolderAdd, IconUpload, IconX, IconBlossomAI } from '../ui/Icons'
import FileTable from './FileTable'
import Pagination from './Pagination'
import ActionsDropdown from './ActionsDropdown'
import MoveModal from './modals/MoveModal'
import ShareModal from './modals/ShareModal'
import AISummaryModal from './modals/AISummaryModal'
import RenameModal from './modals/RenameModal'
import FileActivityModal from './modals/FileActivityModal'
import FileActivityLogModal from './modals/FileActivityLogModal'
import ViewerGateModal from './modals/ViewerGateModal'
import SuggestionsBanner from './SuggestionsBanner'
import SuggestionsReviewModal from './modals/SuggestionsReviewModal'
import StorageBanner from './StorageBanner'
import BannerCarousel from './BannerCarousel'
import { ToastContainer, useToast } from './Toast'
import StoragePage from './StoragePage'
import OrganizePage from './OrganizePage'
import AISuggestionsDropdown, { type SuggestionItem } from './AISuggestionsDropdown'
import { mockFiles } from '../../data/mockData'
import type { CloudFile, SortField, SortDir, DropdownAction } from '../../types/cloud'

const TAB_CHIPS = [
  { id: 'all',      label: 'All'             },
  { id: 'my-files', label: 'My files'        },
  { id: 'shared',   label: 'Shared with me'  },
]

const PER_PAGE   = 10
const USED_GB    = 7.3
const TOTAL_GB   = 10
const LOW_THRESH = 0.7   // show banner when used > 70%

type DropdownState = { fileId: string; top: number; right: number } | null
type PageView = 'files' | 'storage' | 'organize'

/* ── AI query interpreter ─────────────────────────────────────────── */
type AIFilter = { label: string; fn: (f: import('../../types/cloud').CloudFile) => boolean }

function interpretAIQuery(q: string): AIFilter | null {
  const l = q.toLowerCase().trim()
  if (!l) return null

  // File types
  if (/\bpdf|document\b/.test(l))            return { label: 'PDF documents',    fn: f => f.type === 'pdf'    }
  if (/\bimage|photo|jpg|picture\b/.test(l)) return { label: 'Images',           fn: f => f.type === 'image'  }
  if (/\bfolder|directory\b/.test(l))        return { label: 'Folders',          fn: f => f.type === 'folder' }
  if (/\bzip|archive|compress\b/.test(l))    return { label: 'Archives',         fn: f => f.type === 'zip'    }

  // Ownership
  if (/\bmine|my files?\b/.test(l))          return { label: 'My files',         fn: f => f.owner === 'Me'            }

  // Sharing
  if (/\bshared|collaborat\b/.test(l))       return { label: 'Shared files',     fn: f => f.sharedWith.length > 0     }
  if (/\bprivate|not shared|unshared\b/.test(l)) return { label: 'Private files', fn: f => f.sharedWith.length === 0  }

  // AI summary
  if (/\bsummary|summariz\b/.test(l))        return { label: 'Files with AI summary', fn: f => !!f.aiSummaryAvailable }

  // AI tags
  const tagMap: [RegExp, string][] = [
    [/\bsecurity\b/,          'Security'   ],
    [/\bdesign\b/,            'Design'     ],
    [/\bmarketing|promo\b/,   'Marketing'  ],
    [/\bloan|lending\b/,      'Lending'    ],
    [/\bcompliance\b/,        'Compliance' ],
    [/\bpayment|transaction\b/, 'Payments' ],
    [/\bcard\b/,              'Cards'      ],
    [/\bautomation\b/,        'Automation' ],
    [/\breport\b/,            'Reporting'  ],
    [/\bhr|human resources?\b/, 'HR'       ],
    [/\boperation\b/,         'Operations' ],
  ]
  for (const [regex, tag] of tagMap) {
    if (regex.test(l)) return { label: tag, fn: f => f.aiTag === tag }
  }

  return null
}

function generateSuggestions(files: CloudFile[]): SuggestionItem[] {
  const candidates: SuggestionItem[] = [
    { label: 'PDF documents',       description: 'All PDF files in your drive',              filterLabel: 'PDF documents',       fn: f => f.type === 'pdf'                  },
    { label: 'Images',              description: 'Photos and image files',                   filterLabel: 'Images',              fn: f => f.type === 'image'                },
    { label: 'Folders',             description: 'All folder containers',                    filterLabel: 'Folders',             fn: f => f.type === 'folder'               },
    { label: 'Shared files',        description: 'Files shared with other people',           filterLabel: 'Shared files',        fn: f => f.sharedWith.length > 0           },
    { label: 'My files',            description: 'Files you own',                            filterLabel: 'My files',            fn: f => f.owner === 'Me'                  },
    { label: 'Lending & loans',     description: 'Loan agreements and rate documents',       filterLabel: 'Lending',             fn: f => f.aiTag === 'Lending'             },
    { label: 'Compliance',          description: 'Legal agreements and signed documents',    filterLabel: 'Compliance',          fn: f => f.aiTag === 'Compliance'          },
    { label: 'Files with AI summary', description: 'Files Blossom AI can summarize',        filterLabel: 'Files with AI summary', fn: f => !!f.aiSummaryAvailable          },
    { label: 'Security',            description: 'Security alerts and access reports',       filterLabel: 'Security',            fn: f => f.aiTag === 'Security'            },
    { label: 'Marketing',           description: 'Campaigns, offers and promotions',        filterLabel: 'Marketing',           fn: f => f.aiTag === 'Marketing'           },
  ]
  return candidates.filter(s => files.some(s.fn)).slice(0, 4)
}

interface CloudPageProps {
  openStoragePage?: boolean
  onStoragePageOpened?: () => void
}

export default function CloudPage({ openStoragePage, onStoragePageOpened }: CloudPageProps) {
  const [view, setView]           = useState<PageView>('files')
  const [search, setSearch]       = useState('')
  const [aiFilter, setAiFilter]   = useState<AIFilter | null>(null)
  const [aiSuggestions, setAiSuggestions] = useState<SuggestionItem[] | null>(null)
  const [aiQuery, setAiQuery]     = useState('')
  const [tab, setTab]           = useState('all')
  const [sort, setSort]         = useState<{ field: SortField; dir: SortDir }>({ field: 'dateModified', dir: 'desc' })
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [page, setPage]         = useState(1)
  const [dropdown, setDropdown] = useState<DropdownState>(null)
  const [moveFile, setMoveFile]           = useState<CloudFile | null>(null)
  const [moveAsSuggestion, setMoveAsSuggestion]   = useState(false)
  const [shareFile, setShareFile]         = useState<CloudFile | null>(null)
  const [shareAsSuggestion, setShareAsSuggestion] = useState(false)
  const [summaryFile, setSummaryFile]     = useState<CloudFile | null>(null)
  const [renameFile, setRenameFile]       = useState<CloudFile | null>(null)
  const [renameAsSuggestion, setRenameAsSuggestion] = useState(false)
  const [activityFile, setActivityFile]   = useState<CloudFile | null>(null)
  const [activityLogFile, setActivityLogFile] = useState<CloudFile | null>(null)

  /* Viewer gate */
  const [gateInfo, setGateInfo] = useState<{ file: CloudFile; action: 'rename' | 'move' | 'share' } | null>(null)

  /* Toast notifications */
  const { toasts, dismiss: dismissToast, success: toastSuccess, error: toastError } = useToast()

  /* Suggestions (owner view) */
  const PENDING_SUGGESTIONS = 2
  const [suggestionsBannerDismissed, setSuggestionsBannerDismissed] = useState(false)
  const [suggestionsReviewOpen, setSuggestionsReviewOpen] = useState(false)

  const [bannerDismissed, setBannerDismissed] = useState(false)
  const showBanner = USED_GB / TOTAL_GB > LOW_THRESH && !bannerDismissed

  /* Sync external storage page request */
  useEffect(() => {
    if (openStoragePage) {
      setView('storage')
      onStoragePageOpened?.()
    }
  }, [openStoragePage])

  /* ── Filtering & sorting ──────────────────────────────────────── */
  const filtered = useMemo(() => {
    let files = mockFiles
    if (aiFilter) {
      files = files.filter(aiFilter.fn)
    } else if (search.trim()) {
      const q = search.toLowerCase()
      files = files.filter(f => f.name.toLowerCase().includes(q))
    }
    if (tab === 'my-files') files = files.filter(f => f.owner === 'Me')
    if (tab === 'shared')   files = files.filter(f => f.sharedWith.length > 0)
    return [...files].sort((a, b) => {
      const { field, dir } = sort
      const av = a[field] ?? ''
      const bv = b[field] ?? ''
      const cmp = String(av).localeCompare(String(bv))
      return dir === 'asc' ? cmp : -cmp
    })
  }, [search, tab, sort, aiFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageFiles  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  /* ── Handlers ─────────────────────────────────────────────────── */
  const handleTabChange = (id: string) => { setTab(id); setPage(1); setSelected(new Set()) }
  const handleSearch = (v: string) => {
    setSearch(v)
    setPage(1)
    if (!v) { setAiFilter(null); setAiSuggestions(null) }
  }
  const handleAISearch = (q: string) => {
    if (!q.trim()) return
    const result = interpretAIQuery(q)
    if (result) {
      setAiFilter(result)
      setAiSuggestions(null)
      setPage(1)
    } else {
      setAiQuery(q)
      setAiSuggestions(generateSuggestions(mockFiles))
    }
  }
  const clearAIFilter = () => { setAiFilter(null); setAiSuggestions(null); setSearch(''); setPage(1) }

  const handleSort = (field: SortField) => {
    setSort(prev => ({
      field,
      dir: prev.field === field && prev.dir === 'asc' ? 'desc' : 'asc',
    }))
  }

  const handleSelectOne = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const handleSelectAll = () => {
    const allIds = pageFiles.map(f => f.id)
    const allSelected = allIds.every(id => selected.has(id))
    setSelected(allSelected ? new Set() : new Set(allIds))
  }

  const handleDotsClick = useCallback((fileId: string, e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setDropdown({ fileId, top: rect.bottom + 4, right: window.innerWidth - rect.right })
  }, [])

  const VIEWER_RESTRICTED: DropdownAction[] = ['rename', 'move', 'share']

  const openModal = (action: DropdownAction, file: CloudFile, asSuggestion = false) => {
    if (action === 'rename')   { setRenameFile(file); setRenameAsSuggestion(asSuggestion) }
    if (action === 'share')    { setShareFile(file);  setShareAsSuggestion(asSuggestion)  }
    if (action === 'move')     { setMoveFile(file);   setMoveAsSuggestion(asSuggestion)   }
    if (action === 'comments') setActivityFile(file)
    if (action === 'activity') setActivityLogFile(file)
  }

  const handleAction = (action: DropdownAction) => {
    const file = mockFiles.find(f => f.id === dropdown?.fileId)
    if (!file) return
    const isViewer = file.owner !== 'Me'
    if (isViewer && VIEWER_RESTRICTED.includes(action)) {
      setGateInfo({ file, action: action as 'rename' | 'move' | 'share' })
      return
    }

    /* Immediate actions — no modal, just toast */
    if (action === 'delete') {
      toastSuccess(`"${file.name}" was successfully deleted.`)
      return
    }
    if (action === 'download') {
      toastSuccess(`"${file.name}" download started.`)
      return
    }
    if (action === 'duplicate') {
      toastSuccess(`A copy of "${file.name}" was created successfully.`)
      return
    }
    if (action === 'copy-link') {
      toastSuccess(`Link to "${file.name}" copied to clipboard.`)
      return
    }

    openModal(action, file)
  }

  const handleGateProceed = () => {
    if (!gateInfo) return
    const { file, action } = gateInfo
    setGateInfo(null)
    openModal(action, file, true)
  }

  /* ── Storage view ─────────────────────────────────────────────── */
  if (view === 'storage') {
    return (
      <div className="flex-1 overflow-hidden flex flex-col bg-white">
        <StoragePage
          usedGB={USED_GB}
          totalGB={TOTAL_GB}
          onBack={() => setView('files')}
        />
      </div>
    )
  }

  /* ── Organize view ─────────────────────────────────────────────── */
  if (view === 'organize') {
    return (
      <div className="flex-1 overflow-hidden flex flex-col bg-white">
        <OrganizePage onBack={() => setView('files')} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-hidden flex flex-col bg-white">

      {/* ── Banners — horizontally scrollable when multiple active ── */}
      <BannerCarousel>
        {!suggestionsBannerDismissed && (
          <SuggestionsBanner
            count={PENDING_SUGGESTIONS}
            onReview={() => setSuggestionsReviewOpen(true)}
            onDismiss={() => setSuggestionsBannerDismissed(true)}
          />
        )}
        {showBanner && (
          <StorageBanner
            usedGB={USED_GB}
            totalGB={TOTAL_GB}
            onReview={() => setView('storage')}
            onDismiss={() => setBannerDismissed(true)}
          />
        )}
      </BannerCarousel>

      {/* ── Top controls — always visible, never scroll ───────────── */}
      <div className="flex-shrink-0 px-6 pt-7 pb-4 flex flex-col gap-4">
        {/* Row 1: choice chips + storage management + action chips */}
        <div className="flex items-center gap-2">
          {TAB_CHIPS.map(c => (
            <ChoiceChip
              key={c.id}
              label={c.label}
              active={tab === c.id}
              onClick={() => handleTabChange(c.id)}
            />
          ))}
          <div className="flex-1" />

          <ActionChip
            label="Organize with AI"
            icon={<IconBlossomAI size={16} className="text-gray-800" />}
            onClick={() => setView('organize')}
          />
          <ActionChip
            label="Upload file"
            icon={<IconUpload size={16} className="text-gray-800" />}
            onClick={() => {}}
          />
          <ActionChip
            label="Create folder"
            icon={<IconFolderAdd size={16} className="text-gray-800" />}
            onClick={() => {}}
          />
        </div>

        {/* Row 2: search + AI suggestions dropdown */}
        <div className="relative">
          <SearchBar
            value={search}
            onChange={handleSearch}
            onAISearch={handleAISearch}
            onClear={clearAIFilter}
            selected={!!aiFilter}
            className="w-full"
          />
          {aiSuggestions && (
            <AISuggestionsDropdown
              query={aiQuery}
              suggestions={aiSuggestions}
              onAccept={(item) => {
                setAiFilter({ label: item.filterLabel, fn: item.fn })
                setAiSuggestions(null)
                setPage(1)
              }}
              onClose={() => setAiSuggestions(null)}
            />
          )}
        </div>

        {/* Row 3: filter chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <FilterChip label="Type"        onClick={() => {}} />
          <FilterChip label="Owner"       onClick={() => {}} />
          <FilterChip label="Shared with" onClick={() => {}} />

          {/* AI active filter chip */}
          {aiFilter && (
            <div className="flex items-center gap-2 bg-gray-200 rounded-lg p-2">
              <IconBlossomAI size={13} className="text-gray-500 flex-shrink-0" />
              <span className="text-sm font-semibold text-gray-800 leading-none">{aiFilter.label}</span>
              <button
                onClick={clearAIFilter}
                className="w-5 h-5 flex items-center justify-center rounded-full text-gray-500 hover:text-gray-800 transition-colors flex-shrink-0"
              >
                <IconX size={12} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Table area — fills remaining height ───────────────────── */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0 px-6">
        {filtered.length > 0 ? (
          <div className="flex flex-col flex-1 min-h-0 w-full rounded-2xl overflow-hidden">
            <FileTable
              files={pageFiles}
              selected={selected}
              onSelectOne={handleSelectOne}
              onSelectAll={handleSelectAll}
              sort={sort}
              onSort={handleSort}
              onDotsClick={handleDotsClick}
              onAISummary={setSummaryFile}
              activeDropdownId={dropdown?.fileId ?? null}
            />
            <Pagination
              page={page}
              totalPages={totalPages}
              totalItems={filtered.length}
              perPage={PER_PAGE}
              onChange={p => { setPage(p); setSelected(new Set()) }}
            />
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center justify-center flex-1 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-200 flex items-center justify-center mb-4">
              <IconCloud size={28} className="text-gray-400" />
            </div>
            <p className="text-base font-semibold text-gray-800">No files found</p>
            <p className="text-sm font-medium text-gray-500 mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      {/* Floating dropdown */}
      {dropdown && (
        <ActionsDropdown
          top={dropdown.top}
          right={dropdown.right}
          onAction={handleAction}
          onClose={() => setDropdown(null)}
        />
      )}

      {/* Modals */}
      {moveFile && (
        <MoveModal
          file={moveFile}
          asSuggestion={moveAsSuggestion}
          onClose={() => { setMoveFile(null); setMoveAsSuggestion(false) }}
          onMove={(_id, label) => {
            setMoveFile(null); setMoveAsSuggestion(false)
            if (moveAsSuggestion) {
              toastSuccess(`Move suggestion sent to ${moveFile?.owner}.`)
            } else {
              toastSuccess(`"${moveFile?.name}" was successfully moved to ${label}.`)
            }
          }}
        />
      )}
      {shareFile && (
        <ShareModal
          file={shareFile}
          asSuggestion={shareAsSuggestion}
          onClose={() => { setShareFile(null); setShareAsSuggestion(false) }}
          onSave={() => {
            if (shareAsSuggestion) {
              toastSuccess(`Sharing suggestion sent to ${shareFile?.owner}.`)
            } else {
              toastSuccess(`Sharing options for "${shareFile?.name}" were updated successfully.`)
            }
          }}
        />
      )}
      {summaryFile && (
        <AISummaryModal
          file={summaryFile}
          onClose={() => setSummaryFile(null)}
        />
      )}
      {renameFile && (
        <RenameModal
          file={renameFile}
          asSuggestion={renameAsSuggestion}
          onClose={() => { setRenameFile(null); setRenameAsSuggestion(false) }}
          onRename={(_id, newName) => {
            setRenameFile(null); setRenameAsSuggestion(false)
            if (renameAsSuggestion) {
              toastSuccess(`Rename suggestion sent to ${renameFile?.owner}.`)
            } else {
              toastSuccess(`"${renameFile?.name}" was successfully renamed to "${newName}".`)
            }
          }}
        />
      )}

      {/* Viewer gate */}
      {gateInfo && (
        <ViewerGateModal
          file={gateInfo.file}
          action={gateInfo.action}
          onClose={() => setGateInfo(null)}
          onProceed={handleGateProceed}
        />
      )}

      {/* Suggestions review (owner) */}
      {suggestionsReviewOpen && (
        <SuggestionsReviewModal onClose={() => setSuggestionsReviewOpen(false)} />
      )}
      {activityFile && (
        <FileActivityModal
          file={activityFile}
          onClose={() => setActivityFile(null)}
        />
      )}
      {activityLogFile && (
        <FileActivityLogModal
          file={activityLogFile}
          onClose={() => setActivityLogFile(null)}
        />
      )}

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
