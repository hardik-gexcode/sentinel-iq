import { TrendingUp, TrendingDown, Minus, Pause, Play } from 'lucide-react'
import type { IQScore } from '@/types'
import { TIER_CONFIG } from '@/utils/constants'
import { iqColor } from '@/utils/helpers'

interface IQGaugeProps {
  iqScore: IQScore
  history: number[]
  isSimulating: boolean
  onToggle: () => void
}

export default function IQGauge({ iqScore, history, isSimulating, onToggle }: IQGaugeProps) {
  const { value, tier, delta } = iqScore
  const pct = value / 1000
  const tierCfg = TIER_CONFIG.find(t => t.tier === tier)!
  const accentColor = iqColor(tier)

  // SVG arc math
  const R = 72; const CX = 88; const CY = 88
  const startAngle = -210; const sweepMax = 240
  const toRad = (d: number) => (d * Math.PI) / 180
  const arcPt = (angle: number) => ({
    x: CX + R * Math.cos(toRad(angle)),
    y: CY + R * Math.sin(toRad(angle)),
  })
  const endAngle = startAngle + sweepMax * pct
  const s = arcPt(startAngle)
  const e = arcPt(endAngle)
  const largeArc = sweepMax * pct > 180 ? 1 : 0
  const trackS = arcPt(startAngle)
  const trackE = arcPt(startAngle + sweepMax)

  const DeltaIcon = delta > 0 ? TrendingUp : delta < 0 ? TrendingDown : Minus

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col items-center gap-4 animate-slide-up">

      {/* Header */}
      <div className="w-full flex items-center justify-between">
        <div>
          <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">Identity Quotient</p>
          <p className="text-sm font-700 text-slate-800">Live IQ Score</p>
        </div>
        <button
          onClick={onToggle}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800
                     border border-slate-200 px-2.5 py-1 rounded-lg transition-colors"
        >
          {isSimulating ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          {isSimulating ? 'Pause' : 'Resume'}
        </button>
      </div>

      {/* Gauge SVG */}
      <div className="relative w-44 h-36">
        <svg viewBox="0 0 176 140" className="w-full h-full overflow-visible">
          {/* Track */}
          <path
            d={`M ${trackS.x} ${trackS.y} A ${R} ${R} 0 1 1 ${trackE.x} ${trackE.y}`}
            fill="none" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round"
          />
          {/* Active arc */}
          {pct > 0.005 && (
            <path
              d={`M ${s.x} ${s.y} A ${R} ${R} 0 ${largeArc} 1 ${e.x} ${e.y}`}
              fill="none" stroke={accentColor} strokeWidth="10" strokeLinecap="round"
              style={{ transition: 'all 0.5s ease' }}
            />
          )}
          {/* Tier markers */}
          {[0.3, 0.5, 0.75].map((frac, i) => {
            const angle = startAngle + sweepMax * frac
            const inner = { x: CX + (R-14)*Math.cos(toRad(angle)), y: CY + (R-14)*Math.sin(toRad(angle)) }
            const outer = { x: CX + (R+1 )*Math.cos(toRad(angle)), y: CY + (R+1 )*Math.sin(toRad(angle)) }
            return <line key={i} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#CBD5E1" strokeWidth="1.5" />
          })}
          {/* Centre value */}
          <text x={CX} y={CY-4} textAnchor="middle" fontSize="28" fontWeight="800"
            fill={accentColor} style={{ transition: 'fill 0.5s ease' }}>
            {value}
          </text>
          <text x={CX} y={CY+14} textAnchor="middle" fontSize="9" fill="#94A3B8">
            out of 1000
          </text>
          {/* Tier label */}
          <text x={CX} y={CY+26} textAnchor="middle" fontSize="8" fontWeight="700"
            fill={accentColor} style={{ transition: 'fill 0.5s ease' }}>
            {tierCfg.label.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Delta + action */}
      <div className="w-full flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          <DeltaIcon
            className="w-4 h-4"
            style={{ color: delta > 5 ? '#0B5E52' : delta < -5 ? '#7B1A28' : '#94A3B8' }}
          />
          <span className="text-sm font-600" style={{ color: delta > 5 ? '#0B5E52' : delta < -5 ? '#7B1A28' : '#94A3B8' }}>
            {delta > 0 ? '+' : ''}{delta} pts
          </span>
          <span className="text-xs text-slate-400">vs last cycle</span>
        </div>
        <span className="text-xs font-600 px-2.5 py-1 rounded-full border"
          style={{ color: accentColor, background: tierCfg.bgColor, borderColor: tierCfg.borderColor }}>
          {tierCfg.actionLabel}
        </span>
      </div>

      {/* Mini sparkline */}
      <div className="w-full">
        <p className="text-[10px] text-slate-400 mb-1">60-cycle history</p>
        <div className="relative h-10 w-full">
          <svg viewBox={`0 0 ${history.length} 100`} preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accentColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
              </linearGradient>
            </defs>
            {history.length > 1 && (
              <>
                <polyline
                  points={history.map((v, i) => `${i},${100 - v/10}`).join(' ')}
                  fill="none" stroke={accentColor} strokeWidth="1.5"
                  style={{ transition: 'all 0.3s' }}
                />
                <polygon
                  points={`0,100 ${history.map((v,i) => `${i},${100 - v/10}`).join(' ')} ${history.length-1},100`}
                  fill="url(#sparkGrad)"
                />
              </>
            )}
          </svg>
        </div>
      </div>

      {/* Signal breakdown */}
      <div className="w-full space-y-1.5 border-t border-slate-50 pt-4">
        <p className="text-[10px] font-600 text-slate-400 uppercase tracking-wider mb-2">Signal Breakdown</p>
        {Object.entries(iqScore.signals).map(([key, val]) => {
          const labels: Record<string, string> = {
            deviceTrust: 'Device Trust', behavioralBiometrics: 'Behavioral Bio',
            sessionTelemetry: 'Session Telemetry', transactionContext: 'Transaction Ctx',
            consortiumIntel: 'Consortium Intel',
          }
          return (
            <div key={key} className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 w-28 shrink-0">{labels[key]}</span>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${val}%`, background: accentColor }}
                />
              </div>
              <span className="text-[10px] font-600 text-slate-600 w-6 text-right">{val}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
