import type { RiskTier, AlertSeverity, FrictionAction } from '@/types'

// ─── IQ Score helpers ─────────────────────────────────────────────────────────

export function iqColor(tier: RiskTier): string {
  const map: Record<RiskTier, string> = {
    trusted:  '#1E4D8C',
    normal:   '#0B5E52',
    elevated: '#92600A',
    high:     '#B45309',
    critical: '#7B1A28',
  }
  return map[tier]
}

export function iqBgClass(tier: RiskTier): string {
  const map: Record<RiskTier, string> = {
    trusted:  'bg-blue-50 text-blue-800 border-blue-200',
    normal:   'bg-emerald-50 text-emerald-800 border-emerald-200',
    elevated: 'bg-amber-50 text-amber-800 border-amber-200',
    high:     'bg-orange-50 text-orange-800 border-orange-200',
    critical: 'bg-red-50 text-red-800 border-red-200',
  }
  return map[tier]
}

export function severityClass(s: AlertSeverity): string {
  const map: Record<AlertSeverity, string> = {
    low:      'bg-slate-100 text-slate-700',
    medium:   'bg-amber-100 text-amber-800',
    high:     'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  }
  return map[s]
}

export function frictionLabel(action: FrictionAction): string {
  const map: Record<FrictionAction, string> = {
    none:            'Seamless',
    silent_challenge:'Silent Challenge',
    step_up_mfa:    'Step-up MFA',
    zk_proof:       'ZK Proof',
    quarantine:     'Quarantined',
    block:          'Blocked',
  }
  return map[action]
}

export function frictionClass(action: FrictionAction): string {
  const map: Record<FrictionAction, string> = {
    none:            'bg-blue-50 text-blue-700',
    silent_challenge:'bg-emerald-50 text-emerald-700',
    step_up_mfa:    'bg-amber-50 text-amber-700',
    zk_proof:       'bg-purple-50 text-purple-700',
    quarantine:     'bg-orange-50 text-orange-700',
    block:          'bg-red-50 text-red-700',
  }
  return map[action]
}

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

export function formatPct(n: number, decimals = 1): string {
  return `${(n * 100).toFixed(decimals)}%`
}

export function formatDuration(seconds: number): string {
  if (seconds < 60)   return `${seconds}s`
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
  return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`
}

export function timeAgoLabel(iso: string): string {
  const diffMs  = Date.now() - new Date(iso).getTime()
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1)  return 'just now'
  if (diffMin < 60) return `${diffMin}m ago`
  const diffH = Math.floor(diffMin / 60)
  if (diffH < 24)   return `${diffH}h ago`
  return `${Math.floor(diffH / 24)}d ago`
}

export function clsx(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}
