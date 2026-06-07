import type {
  Session, Alert, SystemMetrics, TimeSeriesPoint,
  IQScore, ZKProof, RiskTier, VerificationChannel, EventType, AlertSeverity, FrictionAction
} from '@/types'

// ─── Helpers ──────────────────────────────────────────────────────────────────

const NAMES = [
  'Priya Sharma','Rahul Mehta','Ananya Gupta','Vikram Singh','Neha Patel',
  'Arjun Nair','Sneha Joshi','Karan Malhotra','Divya Reddy','Amit Kumar',
  'Riya Agarwal','Suresh Pillai','Pooja Iyer','Naveen Rao','Meera Bose',
]

const LOCATIONS = [
  'Mumbai, MH','Delhi, DL','Bangalore, KA','Chennai, TN','Hyderabad, TS',
  'Pune, MH','Kolkata, WB','Ahmedabad, GJ','Jaipur, RJ','Lucknow, UP',
]

const DEVICES = [
  'iPhone 15 Pro','Samsung Galaxy S24','OnePlus 12','Pixel 8',
  'MacBook Pro','Windows 11 PC','iPad Pro','Unknown Device',
]

const CHANNELS: VerificationChannel[] = [
  'mobile','internet_banking','upi','enterprise','api',
]

let seed = 42
function rng(): number {
  seed = (seed * 9301 + 49297) % 233280
  return seed / 233280
}
function pick<T>(arr: T[]): T { return arr[Math.floor(rng() * arr.length)] }
function between(lo: number, hi: number): number { return Math.floor(lo + rng() * (hi - lo)) }

function iqToTier(v: number): RiskTier {
  if (v >= 750) return 'trusted'
  if (v >= 500) return 'normal'
  if (v >= 300) return 'elevated'
  if (v >= 100) return 'high'
  return 'critical'
}

function tierToAction(t: RiskTier): FrictionAction {
  const map: Record<RiskTier, FrictionAction> = {
    trusted:  'none',
    normal:   'silent_challenge',
    elevated: 'step_up_mfa',
    high:     'quarantine',
    critical: 'block',
  }
  return map[t]
}

function mkIQ(value: number): IQScore {
  const tier = iqToTier(value)
  return {
    value,
    tier,
    delta: between(-40, 40),
    timestamp: new Date().toISOString(),
    signals: {
      deviceTrust:          between(50, 100),
      behavioralBiometrics: between(40, 100),
      sessionTelemetry:     between(60, 100),
      transactionContext:   between(50, 100),
      consortiumIntel:      between(70, 100),
    },
  }
}

function timeAgo(minutes: number): string {
  const d = new Date(Date.now() - minutes * 60 * 1000)
  return d.toISOString()
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

export function generateSessions(count = 20): Session[] {
  seed = 100
  return Array.from({ length: count }, (_, i) => {
    const iqVal = i < 3 ? between(0, 200) : i < 6 ? between(200, 500) : between(500, 1000)
    const iq    = mkIQ(iqVal)
    const tier  = iq.tier
    const status =
      tier === 'critical' ? 'blocked' :
      tier === 'high'     ? 'quarantined' : 'active'

    return {
      id:             `SES-${String(1000 + i).padStart(5,'0')}`,
      userId:         `USR-${String(2000 + i).padStart(6,'0')}`,
      userName:       pick(NAMES),
      channel:        pick(CHANNELS),
      iqScore:        iq,
      deviceId:       `DEV-${between(10000,99999)}`,
      deviceType:     pick(DEVICES),
      location:       pick(LOCATIONS),
      startTime:      timeAgo(between(1, 120)),
      duration:       between(60, 3600),
      frictionApplied:tierToAction(tier),
      status,
    }
  })
}

// ─── Alerts ───────────────────────────────────────────────────────────────────

const ALERT_TEMPLATES: { type: EventType; severity: AlertSeverity; message: string; detail: string }[] = [
  { type:'behavioral_anomaly', severity:'high',   message:'Keystroke deviation detected', detail:'Typing cadence deviated >3σ from 30-day baseline' },
  { type:'device_change',      severity:'high',   message:'New device login attempt',     detail:'Unregistered device fingerprint; TPM attestation pending' },
  { type:'geo_anomaly',        severity:'critical',message:'Impossible travel detected',  detail:'Login from Mumbai, then London within 45 minutes' },
  { type:'transaction_spike',  severity:'medium', message:'Transaction volume spike',     detail:'7 transactions in 3 minutes, avg ₹82,000 each' },
  { type:'recovery_attempt',   severity:'critical',message:'Suspicious account recovery', detail:'Recovery attempted on dormant account (287 days), new device, new geo' },
  { type:'privileged_access',  severity:'high',   message:'PAM anomaly: off-hours access',detail:'Admin accessed 14 customer records outside business hours' },
  { type:'iq_drop',            severity:'medium', message:'IQ Score rapid decline',       detail:'Score dropped from 810 → 290 in 3 score cycles (90s)' },
  { type:'block',              severity:'critical',message:'Session hard-blocked',         detail:'IQ Score <100 triggered automatic session termination and SOC alert' },
]

export function generateAlerts(count = 18): Alert[] {
  seed = 200
  return Array.from({ length: count }, (_, i) => {
    const tpl = ALERT_TEMPLATES[i % ALERT_TEMPLATES.length]
    return {
      id:             `ALT-${String(3000 + i).padStart(5,'0')}`,
      type:           tpl.type,
      severity:       tpl.severity,
      userId:         `USR-${String(2000 + i).padStart(6,'0')}`,
      userName:       pick(NAMES),
      message:        tpl.message,
      detail:         tpl.detail,
      timestamp:      timeAgo(between(1, 480)),
      iqScore:        between(20, 450),
      channel:        pick(CHANNELS),
      resolved:       i > 10,
      frictionApplied: i < 3 ? 'block' : i < 8 ? 'zk_proof' : 'step_up_mfa',
    }
  })
}

// ─── Metrics ──────────────────────────────────────────────────────────────────

export function getSystemMetrics(): SystemMetrics {
  return {
    totalSessions:       284719,
    activeSessions:      1847,
    atoBlocked:          1293,
    frictionRate:        0.048,
    falsePositiveRate:   0.011,
    avgIQScore:          734,
    zkProofsIssued:      8412,
    avgScoringLatencyMs: 47,
  }
}

// ─── Time Series ──────────────────────────────────────────────────────────────

export function generateTimeSeries(points = 24): TimeSeriesPoint[] {
  seed = 300
  const now = Date.now()
  return Array.from({ length: points }, (_, i) => {
    const t = new Date(now - (points - i) * 60 * 60 * 1000)
    const hour = t.getHours()
    const isBusinessHour = hour >= 9 && hour <= 18
    return {
      time:           t.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      iqScore:        between(isBusinessHour ? 650 : 700, 900),
      sessions:       between(isBusinessHour ? 1200 : 200, isBusinessHour ? 2400 : 600),
      alerts:         between(isBusinessHour ? 3 : 0, isBusinessHour ? 18 : 5),
      frictionEvents: between(isBusinessHour ? 40 : 5, isBusinessHour ? 120 : 30),
    }
  })
}

// ─── ZK Proofs ────────────────────────────────────────────────────────────────

export function generateZKProofs(count = 10): ZKProof[] {
  seed = 400
  return Array.from({ length: count }, (_, i) => ({
    id:         `ZKP-${String(5000 + i).padStart(5,'0')}`,
    userId:     `USR-${String(2000 + i).padStart(6,'0')}`,
    proofHash:  Array.from({ length: 16 }, () => Math.floor(rng()*16).toString(16)).join(''),
    verifiedAt: timeAgo(between(1, 60)),
    latencyMs:  between(180, 390),
    protocol:   'groth16',
    outcome:    rng() > 0.05 ? 'verified' : 'rejected',
  }))
}

// ─── Live IQ simulation (call every 5s) ──────────────────────────────────────

export function simulateIQTick(current: number): number {
  const delta = (Math.random() - 0.48) * 30
  return Math.max(0, Math.min(1000, Math.round(current + delta)))
}
