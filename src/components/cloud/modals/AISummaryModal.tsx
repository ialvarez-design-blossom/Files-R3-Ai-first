import { useState, useRef, useEffect } from 'react'
import { IconX, IconBlossomAI, IconDocument } from '../../ui/Icons'
import type { CloudFile } from '../../../types/cloud'

/* ── Mock AI summaries per file id ─────────────────────────────── */
const AI_SUMMARIES: Record<string, {
  overview: string
  keyPoints: string[]
  actionItems: string[]
  riskLevel: 'Low' | 'Medium' | 'High'
  qaBank: { keywords: string[]; answer: string }[]
}> = {
  '1': {
    overview: 'This document reports multiple failed login attempts detected between September and October 2023. The pattern suggests a coordinated brute-force attack targeting 4 user accounts. No accounts were successfully compromised, but immediate review of access controls is recommended.',
    keyPoints: [
      '47 failed sign-in attempts across 4 accounts within 72 hours',
      'Attempts originated from 3 distinct IP addresses (2 flagged as high-risk)',
      'Affected accounts: madi@blossom.com, jenny@blossom.com, and 2 external users',
      'All attempts blocked by existing rate-limiting policy',
      'Incident logged and escalated to IT Security on 10/10/2023',
    ],
    actionItems: [
      'Enable MFA for all affected accounts',
      'Block identified IP addresses at firewall level',
      'Review and update password policy',
    ],
    riskLevel: 'High',
    qaBank: [
      { keywords: ['ip', 'address', 'origin', 'where', 'source'], answer: 'The attempts originated from 3 distinct IP addresses. Two of them are flagged as high-risk and are associated with known botnet activity. The third IP is from an unrecognized ISP in Eastern Europe.' },
      { keywords: ['account', 'affected', 'who', 'user'], answer: 'The affected accounts are madi@blossom.com, jenny@blossom.com, and 2 external contractor accounts. All 4 accounts have been flagged for mandatory MFA enrollment.' },
      { keywords: ['compromised', 'breach', 'hacked', 'success'], answer: 'No accounts were successfully compromised. The existing rate-limiting policy blocked all 47 attempts before any authentication was completed.' },
      { keywords: ['mfa', 'two factor', '2fa', 'multi'], answer: 'MFA (Multi-Factor Authentication) is recommended as the primary mitigation. It should be enforced for all 4 affected accounts and ideally rolled out organization-wide as a preventive measure.' },
      { keywords: ['when', 'date', 'time', 'period'], answer: 'The failed attempts were recorded between September 28 and October 10, 2023 — a 72-hour window of concentrated activity. The highest frequency was on October 8th with 19 attempts in a single hour.' },
    ],
  },
  '9': {
    overview: 'This document outlines current home equity loan rates and eligibility criteria for the Q4 2022 period. It includes a comparison of fixed vs. variable rate structures, eligibility requirements, and example amortization schedules.',
    keyPoints: [
      'Fixed rates range from 5.25% to 7.10% APR depending on credit score',
      'Variable rates start at 4.75% APR with a 2% annual cap',
      'Maximum loan-to-value ratio set at 85%',
      'Minimum credit score requirement: 680',
      'Loan amounts from $25,000 to $500,000',
    ],
    actionItems: [
      'Update rates for Q1 2023 before January 15',
      'Review LTV cap in light of recent property value changes',
    ],
    riskLevel: 'Low',
    qaBank: [
      { keywords: ['rate', 'apr', 'interest', 'percent'], answer: 'Fixed rates range from 5.25% to 7.10% APR based on credit score. Variable rates start at 4.75% APR with a 2% annual adjustment cap and a 6% lifetime cap.' },
      { keywords: ['credit', 'score', 'qualify', 'eligible'], answer: 'The minimum credit score requirement is 680. Borrowers with scores above 750 qualify for the lowest fixed rates (5.25% APR). Scores between 680–699 will be offered rates at the higher end of the range.' },
      { keywords: ['amount', 'maximum', 'minimum', 'loan size'], answer: 'Loan amounts range from $25,000 (minimum) to $500,000 (maximum). The actual approved amount depends on the property value and the 85% LTV cap.' },
      { keywords: ['ltv', 'loan to value', 'property', 'equity'], answer: 'The maximum loan-to-value ratio is set at 85%. This means if your property is worth $400,000 and you owe $200,000, the maximum home equity loan would be $140,000 (85% of $400K minus $200K outstanding).' },
      { keywords: ['update', 'expire', 'valid', 'when'], answer: 'These rates are valid for Q4 2022. The document notes they must be updated before January 15, 2023 for Q1 2023. Rates are reviewed quarterly in line with Fed rate adjustments.' },
    ],
  },
  '10': {
    overview: 'This is a signed Mastercard service agreement covering transaction processing terms, fee structures, and liability clauses for the period 2022–2025. The document has been countersigned by both parties and is legally binding.',
    keyPoints: [
      'Processing fee: 1.9% + $0.30 per transaction for standard cards',
      'Chargeback liability cap: $10,000 per quarter',
      'Agreement valid through December 31, 2025 with auto-renewal clause',
      'PCI-DSS compliance attestation required annually',
      'Dispute resolution via binding arbitration in New York',
    ],
    actionItems: [
      'Schedule PCI-DSS compliance review for Q1 2023',
      'Note auto-renewal deadline: November 30, 2025',
    ],
    riskLevel: 'Medium',
    qaBank: [
      { keywords: ['fee', 'cost', 'charge', 'transaction', 'processing'], answer: 'The standard processing fee is 1.9% + $0.30 per transaction. Premium cards (World, World Elite) incur a higher rate of 2.4% + $0.30. There is also a monthly platform fee of $49 for volumes under 500 transactions.' },
      { keywords: ['chargeback', 'dispute', 'refund', 'liability'], answer: 'The chargeback liability cap is $10,000 per quarter. Disputes must be responded to within 20 calendar days. Dispute resolution for unresolved cases goes to binding arbitration in New York under AAA rules.' },
      { keywords: ['expire', 'renew', 'end', 'valid', 'term', 'when'], answer: 'The agreement is valid through December 31, 2025. It includes an auto-renewal clause — to cancel, written notice must be given at least 30 days before the renewal date (November 30, 2025 at the latest).' },
      { keywords: ['pci', 'compliance', 'security', 'dss'], answer: 'PCI-DSS compliance attestation is required annually. The next attestation deadline is Q1 2023. Non-compliance may result in penalty fees of up to $5,000/month and potential suspension of processing services.' },
      { keywords: ['cancel', 'terminate', 'exit', 'opt out'], answer: 'The agreement can be terminated with 30 days written notice before the renewal date. Early termination before December 31, 2025 incurs a penalty of 15% of the projected remaining monthly fees.' },
    ],
  },
}

const RISK_COLORS = {
  Low:    { bg: 'bg-green-50',  text: 'text-green-700',  dot: 'bg-green-500'  },
  Medium: { bg: 'bg-amber-50',  text: 'text-amber-700',  dot: 'bg-amber-500'  },
  High:   { bg: 'bg-red-50',    text: 'text-red-700',    dot: 'bg-red-500'    },
}

/* ── Simple keyword-based answer lookup ─────────────────────────── */
function getAnswer(fileId: string, question: string): string {
  const data = AI_SUMMARIES[fileId]
  if (!data) return "I don't have enough context to answer that question."
  const q = question.toLowerCase()
  const match = data.qaBank.find(entry => entry.keywords.some(k => q.includes(k)))
  return match?.answer ?? "I don't have specific information about that in this document. Try asking about the key points, dates, amounts, or risk factors mentioned."
}

/* ── Types ──────────────────────────────────────────────────────── */
interface Message { role: 'user' | 'ai'; text: string }

interface AISummaryModalProps {
  file: CloudFile
  onClose: () => void
}

/* ── Component ──────────────────────────────────────────────────── */
export default function AISummaryModal({ file, onClose }: AISummaryModalProps) {
  const summary = AI_SUMMARIES[file.id]
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const chatEndRef              = useRef<HTMLDivElement>(null)

  /* Auto-scroll to latest message */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSend = () => {
    const q = input.trim()
    if (!q || loading) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: q }])
    setLoading(true)
    /* Simulate AI thinking delay */
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: getAnswer(file.id, q) }])
      setLoading(false)
    }, 800)
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[680px] max-h-[88vh] flex flex-col overflow-hidden">

        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex items-start justify-between px-6 pt-6 pb-5 flex-shrink-0 border-b border-gray-100">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0">
              <IconBlossomAI size={18} className="text-brand" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-brand uppercase tracking-wide">Blossom AI Summary</p>
              <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                <IconDocument size={14} className="text-gray-400 flex-shrink-0" />
                <p className="text-sm font-semibold text-gray-800 truncate">{file.name}</p>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[10px] hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0 ml-4"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* ── Scrollable body: summary + chat messages ───────────── */}
        <div className="flex-1 overflow-y-auto min-h-0 px-6 py-5 flex flex-col gap-5">
          {summary ? (
            <>
              {/* Overview + risk */}
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-medium text-gray-700 leading-relaxed flex-1">
                  {summary.overview}
                </p>
                <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full flex-shrink-0 ${RISK_COLORS[summary.riskLevel].bg}`}>
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${RISK_COLORS[summary.riskLevel].dot}`} />
                  <span className={`text-xs font-semibold ${RISK_COLORS[summary.riskLevel].text}`}>
                    {summary.riskLevel} risk
                  </span>
                </div>
              </div>

              {/* Key points */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Key Points</p>
                <ul className="flex flex-col gap-2">
                  {summary.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0 mt-1.5" />
                      <span className="text-sm font-medium text-gray-700 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Suggested actions */}
              <div className="bg-gray-50 rounded-xl px-4 py-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Suggested Actions</p>
                <ul className="flex flex-col gap-2">
                  {summary.actionItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-4 h-4 rounded-md border-2 border-gray-300 flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-medium text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
                <IconBlossomAI size={22} className="text-gray-400" />
              </div>
              <p className="text-sm font-semibold text-gray-800">No summary available</p>
              <p className="text-sm font-medium text-gray-500 mt-1">Blossom AI couldn't generate a summary for this file.</p>
            </div>
          )}

          {/* ── Chat messages (rendered below summary in same scroll) ── */}
          {messages.length > 0 && (
            <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'ai' && (
                    <div className="w-6 h-6 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0 mr-2 mt-0.5">
                      <IconBlossomAI size={12} className="text-brand" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm font-medium leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gray-800 text-white rounded-br-sm'
                        : 'bg-gray-100 text-gray-700 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="flex justify-start items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                    <IconBlossomAI size={12} className="text-brand" />
                  </div>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        {/* ── Chat input divider label ────────────────────────────── */}
        <div className="flex items-center gap-3 px-6 py-3 border-t border-gray-100 flex-shrink-0 bg-gray-50/60">
          <IconBlossomAI size={13} className="text-brand flex-shrink-0" />
          <p className="text-xs font-semibold text-gray-500">Ask anything about this document</p>
        </div>

        {/* ── Input bar ──────────────────────────────────────────── */}
        <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-100 flex-shrink-0">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask a question about this document…"
            className="flex-1 bg-gray-100 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-brand/30 transition"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-brand text-white flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand/90 transition-colors"
          >
            {/* Send arrow */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </button>
        </div>

        {/* ── Footer ─────────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 flex-shrink-0">
          <p className="text-xs font-medium text-gray-400">
            Generated by Blossom AI · Content may not be fully accurate
          </p>
          <button
            onClick={onClose}
            className="h-8 px-4 rounded-xl bg-gray-800 text-white text-sm font-semibold hover:bg-gray-700 transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  )
}
