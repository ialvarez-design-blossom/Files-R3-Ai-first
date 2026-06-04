import type { ReactNode } from 'react'

/* ── Icon assets (SVG inline, matching Figma outline style) ──── */
interface Ic { size?: number; className?: string }
const Ic = (size = 24) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

const ICube       = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M21 7.5l-9-4.5L3 7.5M21 7.5l-9 4.5m9-4.5v9l-9 4.5M3 7.5l9 4.5m0 0v9"/></svg>
const IUsers      = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
const IAdmins     = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
const ICloud      = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M3 15a5 5 0 014.9-5.98A7 7 0 0119 12.1 4 4 0 0118 20H7a5 5 0 01-4-8z"/></svg>
const IFolder     = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>
const IEye        = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
const IChat       = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
const IGlobe      = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 010 20M2 12h20"/></svg>
const ISpeaker    = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M11 5.882V19.24a1 1 0 01-1.607.8L5 16H3a1 1 0 01-1-1v-6a1 1 0 011-1h2l4.393-3.04A1 1 0 0111 5.882z"/><path d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"/></svg>
const IApps       = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
const IProducts   = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 01-8 0"/></svg>
const ITransact   = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M8 7h12m0 0l-4-4m4 4l-4 4M4 17h12m0 0l-4-4m4 4l-4 4"/></svg>
const ITicket     = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 000-4V7a2 2 0 012-2z"/></svg>
const IDots       = (p: Ic) => <svg {...Ic(p.size)} className={p.className}><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/></svg>

interface NavItem { icon: ReactNode; label: string; id: string }

const navItems: NavItem[] = [
  { id: 'core',         icon: <ICube size={20} />,     label: 'Core'            },
  { id: 'members',      icon: <IUsers size={20} />,    label: 'Members'         },
  { id: 'employees',    icon: <IAdmins size={20} />,   label: 'Employees'       },
  { id: 'cloud',        icon: <IFolder size={20} />,   label: 'Files'           },
  { id: 'activity',     icon: <IEye size={20} />,      label: 'Activity reports'},
  { id: 'messages',     icon: <IChat size={20} />,     label: 'Messages'        },
  { id: 'web-editor',   icon: <IGlobe size={20} />,    label: 'Web editor'      },
  { id: 'comms',        icon: <ISpeaker size={20} />,  label: 'Communications'  },
  { id: 'apps',         icon: <IApps size={20} />,     label: 'Applications'    },
  { id: 'products',     icon: <IProducts size={20} />, label: 'Products'        },
  { id: 'transactions', icon: <ITransact size={20} />, label: 'Transactions'    },
  { id: 'tickets',      icon: <ITicket size={20} />,   label: 'Tickets'         },
]

interface SidebarProps { active?: string }

export default function Sidebar({ active = 'cloud' }: SidebarProps) {
  return (
    <aside className="w-[200px] h-full bg-gray-50 flex flex-col flex-shrink-0 select-none">

      {/* User row */}
      <div className="px-3 py-2 flex-shrink-0">
        <div className="flex items-center gap-3 px-[10px] py-2 rounded-[26px]">
          <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-base font-semibold text-gray-600 flex-shrink-0">
            M
          </div>
          <span className="text-sm font-semibold text-gray-500 truncate">Madison Johnson</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 flex flex-col gap-1 pb-2">
        {navItems.map(item => {
          const isActive = item.id === active
          return (
            <button
              key={item.id}
              className={`
                w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-left transition-colors
                ${isActive
                  ? 'bg-gray-100 text-gray-800 rounded-xl'
                  : 'text-gray-500 rounded-md hover:bg-gray-100 hover:text-gray-800'}
              `}
            >
              <span className={isActive ? 'text-gray-800' : 'text-gray-500'}>{item.icon}</span>
              {item.label}
            </button>
          )
        })}

        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-gray-500 rounded-md hover:bg-gray-100 hover:text-gray-800 transition-colors">
          <IDots size={20} className="text-gray-500" />
          More
        </button>
      </nav>

      {/* Logo */}
      <div className="p-5 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand flex items-center justify-center flex-shrink-0">
            <img src="/blossom-ai-icon.svg" alt="" width="16" height="16" style={{ filter: 'brightness(0) invert(1)' }} />
          </div>
          <div className="leading-none">
            <p className="text-[11px] font-semibold text-gray-800">Beautiful</p>
            <p className="text-[11px] font-semibold text-gray-800">Credit Union</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
