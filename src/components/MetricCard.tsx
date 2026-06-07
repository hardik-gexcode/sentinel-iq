import type { LucideIcon } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  sub?: string
  icon: LucideIcon
  iconColor?: string
  iconBg?: string
  trend?: 'up' | 'down' | 'neutral'
  trendLabel?: string
  highlight?: boolean
}

export default function MetricCard({
  label, value, sub, icon: Icon,
  iconColor = '#1E4D8C', iconBg = '#EAF2FC',
  trend, trendLabel, highlight = false,
}: MetricCardProps) {
  const trendColor =
    trend === 'up'   ? 'text-emerald-600' :
    trend === 'down' ? 'text-red-600'     : 'text-slate-400'
  const trendChar = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'

  return (
    <div className={`bg-white rounded-xl border p-5 transition-all duration-200
      hover:shadow-md hover:-translate-y-0.5 animate-slide-up
      ${highlight ? 'border-amber-200 ring-1 ring-amber-100' : 'border-slate-100'}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{ background: iconBg }}>
          <Icon className="w-4.5 h-4.5" style={{ color: iconColor }} strokeWidth={2} />
        </div>
        {trend && trendLabel && (
          <span className={`text-xs font-600 ${trendColor}`}>
            {trendChar} {trendLabel}
          </span>
        )}
      </div>
      <p className="text-2xl font-800 text-slate-900 leading-none mb-1">{value}</p>
      <p className="text-xs font-600 text-slate-500">{label}</p>
      {sub && <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>}
    </div>
  )
}
