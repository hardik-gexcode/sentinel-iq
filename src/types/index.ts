// ─── Core Identity Types ──────────────────────────────────────────────────────

export type RiskTier = 'trusted' | 'normal' | 'elevated' | 'high' | 'critical'
export type VerificationChannel = 'mobile' | 'internet_banking' | 'upi' | 'enterprise' | 'api'
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'
export type EventType =
  | 'session_start'
  | 'behavioral_anomaly'
  | 'device_change'
  | 'geo_anomaly'
  | 'transaction_spike'
  | 'recovery_attempt'
  | 'privileged_access'
  | 'iq_drop'
  | 'zk_verification'
  | 'block'

// ─── IQ Score ─────────────────────────────────────────────────────────────────

export interface IQScore {
  value: number          // 0–1000
  tier: RiskTier
  delta: number          // change from previous reading
  timestamp: string
  signals: SignalBreakdown
}

export interface SignalBreakdown {
  deviceTrust: number       // 0–100
  behavioralBiometrics: number
  sessionTelemetry: number
  transactionContext: number
  consortiumIntel: number
}

// ─── Session ──────────────────────────────────────────────────────────────────

export interface Session {
  id: string
  userId: string
  userName: string
  channel: VerificationChannel
  iqScore: IQScore
  deviceId: string
  deviceType: string
  location: string
  startTime: string
  duration: number        // seconds
  frictionApplied: FrictionAction
  status: 'active' | 'quarantined' | 'blocked' | 'ended'
}

export type FrictionAction =
  | 'none'
  | 'silent_challenge'
  | 'step_up_mfa'
  | 'zk_proof'
  | 'quarantine'
  | 'block'

// ─── Alerts ───────────────────────────────────────────────────────────────────

export interface Alert {
  id: string
  type: EventType
  severity: AlertSeverity
  userId: string
  userName: string
  message: string
  detail: string
  timestamp: string
  iqScore: number
  channel: VerificationChannel
  resolved: boolean
  frictionApplied: FrictionAction
}

// ─── Metrics ──────────────────────────────────────────────────────────────────

export interface SystemMetrics {
  totalSessions: number
  activeSessions: number
  atoBlocked: number
  frictionRate: number        // 0–1
  falsePositiveRate: number   // 0–1
  avgIQScore: number
  zkProofsIssued: number
  avgScoringLatencyMs: number
}

export interface TimeSeriesPoint {
  time: string
  iqScore: number
  sessions: number
  alerts: number
  frictionEvents: number
}

// ─── ZK Proof ─────────────────────────────────────────────────────────────────

export interface ZKProof {
  id: string
  userId: string
  proofHash: string
  verifiedAt: string
  latencyMs: number
  protocol: 'groth16'
  outcome: 'verified' | 'rejected'
}

// ─── Tier config (static) ────────────────────────────────────────────────────

export interface TierConfig {
  tier: RiskTier
  label: string
  range: [number, number]
  action: FrictionAction
  actionLabel: string
  color: string
  bgColor: string
  borderColor: string
  description: string
}
