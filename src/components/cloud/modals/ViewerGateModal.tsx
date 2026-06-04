import { IconChatAlt } from '../../ui/Icons'
import type { CloudFile } from '../../../types/cloud'

const ACTION_VERB: Record<'rename' | 'move' | 'share', string> = {
  rename: 'rename',
  move:   'move',
  share:  'change sharing options for',
}

interface ViewerGateModalProps {
  file: CloudFile
  action: 'rename' | 'move' | 'share'
  onClose: () => void
  onProceed: () => void
}

export default function ViewerGateModal({ file, action, onClose, onProceed }: ViewerGateModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/40 backdrop-blur-[2px]">
      <div className="bg-white rounded-2xl shadow-modal w-[512px] flex flex-col gap-6 items-center p-5 overflow-hidden">

        {/* ── Top content ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center gap-5 w-full text-center">

          {/* Icon */}
          <IconChatAlt size={48} className="text-brand" />

          {/* Heading + body */}
          <div className="flex flex-col gap-2 items-center w-full">
            <p className="text-lg font-semibold text-[#001d3d] leading-6">
              You are going to send a suggestion
            </p>
            <div className="text-sm font-medium text-[#64748b] leading-[18px]">
              <p>
                As a Viewer, you can't {ACTION_VERB[action]}{' '}
                <span className="text-[#001d3d] font-semibold">"{file.name}"</span>
                {' '}directly.
              </p>
              <p className="mt-1">
                You can send a suggestion to{' '}
                <span className="text-[#001d3d] font-semibold">{file.owner}</span>
                {' '}and they'll receive a notification and can approve or dismiss it.
              </p>
            </div>
          </div>
        </div>

        {/* ── Buttons ─────────────────────────────────────────────── */}
        <div className="flex items-center gap-3 w-full">
          <button
            onClick={onClose}
            className="flex-1 h-10 rounded-xl border border-gray-800 text-sm font-semibold text-[#001d3d] hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onProceed}
            className="flex-1 h-10 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-hover transition-colors"
          >
            Continue
          </button>
        </div>

      </div>
    </div>
  )
}
