import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { generateSessions } from '@/services/mockData'
import { CHANNEL_LABELS, TIER_CONFIG } from '@/utils/constants'
import {
  iqBgClass, frictionLabel, frictionClass,
  formatDuration, timeAgoLabel,
} from '@/utils/helpers'
import type { RiskTier } from '@/types'

const sessions = generateSessions(25)

export default function SessionsPage() {
  const [search,     setSearch]     = useState('')
  const [tierFilter, setTierFilter] = useState<RiskTier | 'all'>('all')

  const filtered = sessions.filter(s => {
    const matchTier   = tierFilter === 'all' || s.iqScore.tier === tierFilter
    const matchSearch = !search ||
      s.userName.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase()) ||
      s.location.toLowerCase().includes(search.toLowerCase())
    return matchTier && matchSearch
  })

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-800 text-slate-900">Active Sessions</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time identity sessions across all banking channels
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">{filtered.length} sessions</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white
                       focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300
                       placeholder:text-slate-400 w-64"
            placeholder="Search name, ID, location…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          {(['all', ...TIER_CONFIG.map(t => t.tier)] as const).map(tier => (
            <button
              key={tier}
              onClick={() => setTierFilter(tier as RiskTier | 'all')}
              className={`text-xs font-600 px-3 py-1.5 rounded-lg border transition-all
                ${tierFilter === tier
                  ? 'bg-[#0D2137] text-white border-[#0D2137]'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
            >
              {tier === 'all' ? 'All Tiers' : TIER_CONFIG.find(t => t.tier === tier)?.label ?? tier}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-slide-up">
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr className="bg-slate-50/80">
                <th>Session ID</th>
                <th>User</th>
                <th>Channel</th>
                <th>IQ Score</th>
                <th>Device</th>
                <th>Location</th>
                <th>Friction Applied</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Started</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                  <td>
                    <span className="mono text-slate-600">{s.id}</span>
                  </td>
                  <td>
                    <div>
                      <p className="text-sm font-600 text-slate-800">{s.userName}</p>
                      <p className="text-[10px] text-slate-400">{s.userId}</p>
                    </div>
                  </td>
                  <td>
                    <span className="text-xs text-slate-600">{CHANNEL_LABELS[s.channel]}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center text-xs font-700 px-2 py-0.5 rounded-full border ${iqBgClass(s.iqScore.tier)}`}>
                        {s.iqScore.value}
                      </span>
                      <span className={`text-[10px] font-600 px-1.5 py-0.5 rounded ${iqBgClass(s.iqScore.tier)}`}>
                        {TIER_CONFIG.find(t => t.tier === s.iqScore.tier)?.label}
                      </span>
                    </div>
                  </td>
                  <td>
                    <p className="text-xs text-slate-600 truncate max-w-[120px]">{s.deviceType}</p>
                  </td>
                  <td>
                    <span className="text-xs text-slate-600">{s.location}</span>
                  </td>
                  <td>
                    <span className={`text-xs font-600 px-2 py-0.5 rounded ${frictionClass(s.frictionApplied)}`}>
                      {frictionLabel(s.frictionApplied)}
                    </span>
                  </td>
                  <td>
                    <span className="text-xs text-slate-600">{formatDuration(s.duration)}</span>
                  </td>
                  <td>
                    <span className={`text-xs font-600 px-2 py-0.5 rounded-full
                      ${s.status === 'active'      ? 'bg-emerald-50 text-emerald-700' :
                        s.status === 'quarantined' ? 'bg-orange-50  text-orange-700'  :
                        s.status === 'blocked'     ? 'bg-red-50     text-red-700'      :
                                                     'bg-slate-100  text-slate-600'    }`}>
                      {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <span className="text-xs text-slate-400">{timeAgoLabel(s.startTime)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
