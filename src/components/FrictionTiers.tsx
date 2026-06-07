import { TIER_CONFIG } from '@/utils/constants'
import type { RiskTier } from '@/types'

interface FrictionTiersProps { activeTier?: RiskTier }

export default function FrictionTiers({ activeTier }: FrictionTiersProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 animate-slide-up">
      <div className="mb-4">
        <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">Adaptive Friction Engine</p>
        <p className="text-sm font-700 text-slate-800">5-Tier Response Policy</p>
      </div>

      <div className="space-y-2">
        {TIER_CONFIG.map(cfg => {
          const isActive = cfg.tier === activeTier
          return (
            <div
              key={cfg.tier}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 border transition-all duration-300
                ${isActive ? 'border-current shadow-sm scale-[1.01]' : 'border-transparent'}`}
              style={{
                background:   isActive ? cfg.bgColor : '#F8FAFC',
                borderColor:  isActive ? cfg.borderColor : 'transparent',
              }}
            >
              {/* IQ range pill */}
              <div
                className="shrink-0 text-center px-2 py-1 rounded-md min-w-[84px]"
                style={{ background: cfg.color }}
              >
                <p className="text-white text-xs font-800 leading-none">
                  {cfg.range[0]}–{cfg.range[1] === 1000 ? '1000' : cfg.range[1]}
                </p>
                <p className="text-white/70 text-[9px] mt-0.5">IQ Score</p>
              </div>

              {/* Action */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-700 truncate" style={{ color: cfg.color }}>
                  {cfg.actionLabel}
                </p>
                <p className="text-[11px] text-slate-400 truncate">{cfg.description}</p>
              </div>

              {/* Active dot */}
              {isActive && (
                <div className="shrink-0 w-2 h-2 rounded-full animate-pulse"
                  style={{ background: cfg.color }} />
              )}
            </div>
          )
        })}
      </div>

      {/* ZK note */}
      <div className="mt-4 rounded-lg bg-[#0D2137] p-3">
        <p className="text-[10px] font-700 text-[#D4880E] mb-0.5">ZK-SNARK IDENTITY PROOF</p>
        <p className="text-[10px] text-slate-400 leading-relaxed">
          Step-up verification uses Groth16 zero-knowledge proofs — customers prove
          identity cryptographically without revealing any PII.
          Kyber-1024 post-quantum key exchange.
        </p>
      </div>
    </div>
  )
}
