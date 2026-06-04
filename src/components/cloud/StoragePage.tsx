import { useState } from 'react'
import { IconArrowLeft, IconBlossomAI, IconDocument, IconCopy, IconTrash, IconFolderAdd, IconShare } from '../ui/Icons'
import StorageSuggestionModal, { type SuggestionKind } from './modals/StorageSuggestionModal'
import StoragePlansModal from './modals/StoragePlansModal'

/* ── Storage breakdown data ─────────────────────────────────────── */
const SEGMENTS = [
  { label: 'Online banking files', pct: 0.61, color: '#DC2626' },
  { label: 'E-statements',         pct: 0.15, color: '#D97706' },
  { label: 'Website files',        pct: 0.12, color: '#7C3AED' },
  { label: 'Files',                pct: 0.07, color: '#16A34A' },
]

/* ── AI Suggestions ─────────────────────────────────────────────── */
interface Suggestion {
  icon: React.ReactNode
  title: string
  subtitle: string
  action: string
  kind?: SuggestionKind
}

const SUGGESTIONS: Suggestion[] = [
  {
    icon: <IconDocument size={20} className="text-gray-800" />,
    title: 'Files larger than 1 GB',
    subtitle: 'Transaction card.jpg · Multiple failed sign in.pdf · Loan_Q1.pdf',
    action: 'Review & remove',
    kind: 'large',
  },
  {
    icon: <IconCopy size={20} className="text-gray-800" />,
    title: '3 Duplicate files detected',
    subtitle: 'Transaction card.jpg · Multiple failed sign in.pdf · Loan_Q1.pdf',
    action: 'Review & remove',
    kind: 'duplicates',
  },
  {
    icon: <IconTrash size={20} className="text-gray-800" />,
    title: '8 files unused for 12+ months',
    subtitle: 'Last access before May 2025 · ~1.8 GB total',
    action: 'Archive or delete',
    kind: 'unused',
  },
  {
    icon: <IconFolderAdd size={20} className="text-gray-800" />,
    title: '5 loan-related files could be grouped',
    subtitle: 'AI detected naming pattern: Loan_2023, Loan_2024...',
    action: 'Create folder',
  },
  {
    icon: <IconShare size={20} className="text-gray-800" />,
    title: '2 externally shared files may contain sensitive data',
    subtitle: 'Current Loan Rates.jpg · Automation process.zip',
    action: 'Review sharing',
    kind: 'shared',
  },
]

/* ── Component ──────────────────────────────────────────────────── */
interface StoragePageProps {
  usedGB: number
  totalGB: number
  onBack: () => void
}

export default function StoragePage({ usedGB, totalGB, onBack }: StoragePageProps) {
  const availableGB = (totalGB - usedGB).toFixed(1)
  const usedPct = usedGB / totalGB
  const [activeModal, setActiveModal]   = useState<SuggestionKind | null>(null)
  const [plansOpen, setPlansOpen]       = useState(false)

  return (
    <>
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="px-6 py-7 w-full">

        {/* ── Back + Title ──────────────────────────────────────── */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-800 mb-5 hover:opacity-75 transition-opacity"
        >
          <IconArrowLeft size={20} className="flex-shrink-0" />
          <span className="text-sm font-semibold leading-[18px]">Storage</span>
        </button>

        {/* ── Usage headline ────────────────────────────────────── */}
        <div className="flex items-end justify-between mb-3">
          <p>
            <span className="text-4xl font-semibold text-red-600">{usedGB} GB</span>
            <span className="text-xl font-semibold text-gray-500 ml-2">of {totalGB} GB used</span>
          </p>
          <div className="flex items-center gap-3 pb-1">
            <p className="text-sm font-medium text-gray-500">{availableGB} GB Available</p>
            <button
              onClick={() => setPlansOpen(true)}
              className="h-9 px-4 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
            >
              Get more storage
            </button>
          </div>
        </div>

        {/* ── Segmented bar ─────────────────────────────────────── */}
        <div className="flex h-4 rounded-full overflow-hidden gap-0.5 mb-3">
          {SEGMENTS.map(seg => (
            <div
              key={seg.label}
              style={{ width: `${seg.pct * 100}%`, backgroundColor: seg.color }}
            />
          ))}
          {/* remaining empty space */}
          <div className="flex-1 bg-gray-200 rounded-r-full" />
        </div>

        {/* ── Legend ───────────────────────────────────────────── */}
        <div className="flex items-center gap-5 mb-10 flex-wrap">
          {SEGMENTS.map(seg => (
            <div key={seg.label} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-xs font-medium text-gray-600">{seg.label}</span>
            </div>
          ))}
        </div>

        {/* ── AI Suggestions header ─────────────────────────────── */}
        <div className="flex items-center gap-2 mb-4">
          <IconBlossomAI size={16} className="text-gray-500 flex-shrink-0" />
          <span className="text-sm font-semibold text-gray-500">Blossom AI suggestions</span>
        </div>

        {/* ── Suggestion cards ─────────────────────────────────── */}
        <div className="flex flex-col gap-3">
          {SUGGESTIONS.map(s => (
            <div
              key={s.title}
              className="flex items-center justify-between px-5 py-4 border border-gray-200 rounded-2xl"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex-shrink-0">{s.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{s.title}</p>
                  <p className="text-sm font-medium text-gray-500 mt-0.5 truncate">{s.subtitle}</p>
                </div>
              </div>
              <button
                onClick={() => s.kind && setActiveModal(s.kind)}
                className="flex-shrink-0 ml-6 px-4 h-9 rounded-xl border border-gray-200 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors whitespace-nowrap"
              >
                {s.action}
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>

    {/* ── Suggestion modal ──────────────────────────────────────────── */}
    {activeModal && (
      <StorageSuggestionModal
        kind={activeModal}
        onClose={() => setActiveModal(null)}
      />
    )}

    {/* ── Storage plans modal ───────────────────────────────────────── */}
    {plansOpen && (
      <StoragePlansModal onClose={() => setPlansOpen(false)} />
    )}
    </>
  )
}
