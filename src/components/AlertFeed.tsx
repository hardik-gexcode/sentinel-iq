import { AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import type { Alert } from '@/types'
import { CHANNEL_LABELS } from '@/utils/constants'
import { severityClass, frictionLabel, frictionClass, timeAgoLabel } from '@/utils/helpers'

interface AlertFeedProps {
  alerts: Alert[]
  limit?: number
  showAll?: boolean
}

const SEVERITY_ICON_COLOR: Record<string, string> = {
  critical: '#7B1A28',
  high:     '#B45309',
  medium:   '#92600A',
  low:      '#5A6A7A',
}

export default function AlertFeed({ alerts, limit = 8, showAll = false }: AlertFeedProps) {
  const displayed = showAll ? alerts : alerts.slice(0, limit)
  const unresolved = alerts.filter(a => !a.resolved).length

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-50">
        <div>
          <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">Security Events</p>
          <p className="text-sm font-700 text-slate-800">Real-Time Alert Feed</p>
        </div>
        <div className="flex items-center gap-2">
          {unresolved > 0 && (
            <span className="bg-red-50 text-red-700 border border-red-200 text-xs font-700
                           px-2.5 py-1 rounded-full">
              {unresolved} active
            </span>
          )}
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-slate-50">
        {displayed.map(alert => (
          <div key={alert.id}
            className={`flex gap-3 px-6 py-3.5 transition-colors hover:bg-slate-50/60
              ${alert.severity === 'critical' && !alert.resolved ? 'bg-red-50/30' : ''}`}
          >
            {/* Icon */}
            <div className="shrink-0 mt-0.5">
              {alert.resolved
                ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                : <AlertTriangle className="w-4 h-4" style={{ color: SEVERITY_ICON_COLOR[alert.severity] }} />
              }
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <span className="text-sm font-600 text-slate-800">{alert.message}</span>
                <span className={`text-[10px] font-700 px-1.5 py-0.5 rounded ${severityClass(alert.severity)}`}>
                  {alert.severity.toUpperCase()}
                </span>
                <span className={`text-[10px] font-600 px-1.5 py-0.5 rounded ${frictionClass(alert.frictionApplied)}`}>
                  {frictionLabel(alert.frictionApplied)}
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-1">{alert.detail}</p>
              <div className="flex items-center gap-3 text-[10px] text-slate-400">
                <span>{alert.userName}</span>
                <span>·</span>
                <span>{CHANNEL_LABELS[alert.channel]}</span>
                <span>·</span>
                <span>IQ {alert.iqScore}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" />
                  {timeAgoLabel(alert.timestamp)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
