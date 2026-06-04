import { IconX } from '../../ui/Icons'

interface Plan {
  id: string
  name: string
  storage: string
  price: string
  period: string
  features: string[]
  cta: string
  current?: boolean
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    storage: '10 GB',
    price: 'Basic',
    period: '',
    features: [
      'Up to 10 GB of storage',
      'File sharing with your team',
      'Basic access controls',
      'Standard support',
    ],
    cta: 'Current plan',
    current: true,
  },
  {
    id: 'pro',
    name: 'Professional',
    storage: '100 GB',
    price: '$2.99',
    period: '/ month',
    features: [
      'Up to 100 GB of storage',
      'Advanced file sharing',
      'Granular permissions',
      'Priority support',
      'File version history',
    ],
    cta: 'Upgrade to Pro',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    storage: '1 TB',
    price: '$9.99',
    period: '/ month',
    features: [
      'Up to 1 TB of storage',
      'Unlimited sharing',
      'Admin controls & audit logs',
      'Dedicated support',
      'Custom retention policies',
      'SSO & advanced security',
    ],
    cta: 'Upgrade to Enterprise',
  },
]

interface StoragePlansModalProps {
  onClose: () => void
}

export default function StoragePlansModal({ onClose }: StoragePlansModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-gray-800/40">
      <div className="bg-white rounded-2xl shadow-modal w-[760px] flex flex-col overflow-hidden max-h-[90vh]">

        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-5 flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-[#001d3d]">Storage plans</h2>
            <p className="text-sm font-medium text-gray-500 mt-0.5">
              Choose the plan that fits your team's needs
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0"
          >
            <IconX size={20} />
          </button>
        </div>

        {/* Plans grid */}
        <div className="px-6 pb-6 pt-4 grid grid-cols-3 gap-4 overflow-y-auto">
          {PLANS.map(plan => (
            <div
              key={plan.id}
              className={`
                relative flex flex-col rounded-2xl border p-5 gap-4
                ${plan.highlighted
                  ? 'border-brand bg-[#f5f7ff] shadow-[0px_4px_18px_0px_rgba(57,86,232,0.12)]'
                  : 'border-gray-200 bg-white'}
              `}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-brand text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    Most popular
                  </span>
                </div>
              )}

              {/* Plan name + storage */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.5px] text-gray-400 mb-1">
                  {plan.name}
                </p>
                <p className="text-3xl font-semibold text-[#001d3d] leading-none">
                  {plan.storage}
                </p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1">
                <span className={`text-xl font-semibold ${plan.current ? 'text-gray-500' : 'text-[#001d3d]'}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm font-medium text-gray-400 pb-0.5">{plan.period}</span>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200" />

              {/* Features */}
              <ul className="flex flex-col gap-2 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2">
                    <svg
                      width="16" height="16" viewBox="0 0 24 24" fill="none"
                      className={`flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-brand' : 'text-gray-400'}`}
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={onClose}
                disabled={plan.current}
                className={`
                  w-full h-10 rounded-xl text-sm font-semibold transition-colors
                  ${plan.current
                    ? 'bg-gray-100 text-gray-400 cursor-default'
                    : plan.highlighted
                      ? 'bg-brand text-white hover:bg-brand-hover'
                      : 'border border-gray-800 text-[#001d3d] hover:bg-gray-50'}
                `}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
