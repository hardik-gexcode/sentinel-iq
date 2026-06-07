import { useState } from 'react'
import { generateAlerts } from '@/services/mockData'
import AlertFeed from '@/components/AlertFeed'
import type { AlertSeverity } from '@/types'

const alerts = generateAlerts(18)

export default function AlertsPage() {
  const [filter, setFilter] = useState<AlertSeverity | 'all'>('all')

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter)

  const counts = {
    all:      alerts.length,
    critical: alerts.filter(a => a.severity === 'critical').length,
    high:     alerts.filter(a => a.severity === 'high').length,
    medium:   alerts.filter(a => a.severity === 'medium').length,
    low:      alerts.filter(a => a.severity === 'low').length,
  }

  const FILTERS: { key: AlertSeverity | 'all'; label: string; color: string }[] = [
    { key: 'all',      label: 'All',      color: '#1E4D8C' },
    { key: 'critical', label: 'Critical', color: '#7B1A28' },
    { key: 'high',     label: 'High',     color: '#B45309' },
    { key: 'medium',   label: 'Medium',   color: '#92600A' },
    { key: 'low',      label: 'Low',      color: '#5A6A7A' },
  ]

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-800 text-slate-900">Security Alert Feed</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Real-time events detected by the SENTINEL IQ risk engine
          </p>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {FILTERS.map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`text-xs font-600 px-3 py-1.5 rounded-lg border transition-all flex items-center gap-1.5
              ${filter === key ? 'text-white border-transparent' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
            style={filter === key ? { background: color, borderColor: color } : {}}
          >
            {label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-700
              ${filter === key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
              {counts[key]}
            </span>
          </button>
        ))}
      </div>

      <AlertFeed alerts={filtered} showAll />
    </div>
  )
}
