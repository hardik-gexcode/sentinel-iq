import { Shield, Activity, Bell, Lock, BarChart3, FileText } from 'lucide-react'
import { HACKATHON_META } from '@/utils/constants'

interface NavbarProps {
  activePage: string
  onNavigate: (page: string) => void
  alertCount: number
}

const NAV_ITEMS = [
  { id: 'dashboard',  label: 'Dashboard',   icon: BarChart3 },
  { id: 'sessions',   label: 'Sessions',    icon: Activity  },
  { id: 'alerts',     label: 'Alerts',      icon: Bell      },
  { id: 'zk-proofs',  label: 'ZK Proofs',   icon: Lock      },
  { id: 'report',     label: 'Architecture',icon: FileText  },
]

export default function Navbar({ activePage, onNavigate, alertCount }: NavbarProps) {
  return (
    <nav className="bg-[#0D2137] border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="flex items-center h-14 gap-8">

          {/* Logo */}
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#D4880E] flex items-center justify-center">
              <Shield className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-white font-800 text-base tracking-wide">SENTINEL IQ</span>
              <span className="hidden lg:block text-[10px] text-slate-400 -mt-0.5 leading-none">
                Identity Trust Framework
              </span>
            </div>
          </button>

          {/* Nav links */}
          <div className="flex items-center gap-1 flex-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex items-center gap-1.5 text-sm font-500 px-3 py-1.5 rounded-md transition-all duration-150
                  ${activePage === id
                    ? 'text-white bg-white/15'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
                {id === 'alerts' && alertCount > 0 && (
                  <span className="ml-0.5 bg-red-500 text-white text-[10px] font-700 px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {alertCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Right: live indicator + meta */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden xl:flex flex-col items-end text-right">
              <span className="text-[10px] text-slate-500">{HACKATHON_META.event}</span>
              <span className="text-[10px] text-slate-500">
                {HACKATHON_META.host} × {HACKATHON_META.academic}
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-600 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </div>
          </div>

        </div>
      </div>
    </nav>
  )
}
