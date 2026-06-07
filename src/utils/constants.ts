import type { TierConfig, VerificationChannel, EventType } from '@/types'

// ─── IQ Tier Definitions ─────────────────────────────────────────────────────

export const TIER_CONFIG: TierConfig[] = [
  {
    tier: 'trusted',
    label: 'Trusted',
    range: [750, 1000],
    action: 'none',
    actionLabel: 'Seamless Access',
    color: '#1E4D8C',
    bgColor: '#EAF2FC',
    borderColor: '#BFDBFE',
    description: 'No friction — invisible to the user',
  },
  {
    tier: 'normal',
    label: 'Normal',
    range: [500, 749],
    action: 'silent_challenge',
    actionLabel: 'Silent Challenge',
    color: '#0B5E52',
    bgColor: '#E8F5F2',
    borderColor: '#A7F3D0',
    description: 'Passive biometric re-authentication signal',
  },
  {
    tier: 'elevated',
    label: 'Elevated',
    range: [300, 499],
    action: 'step_up_mfa',
    actionLabel: 'Step-up MFA / ZK',
    color: '#92600A',
    bgColor: '#FEF8EC',
    borderColor: '#FCD34D',
    description: 'Biometric · OTP · ZK-SNARK proof',
  },
  {
    tier: 'high',
    label: 'High Risk',
    range: [100, 299],
    action: 'quarantine',
    actionLabel: 'Session Quarantine',
    color: '#B45309',
    bgColor: '#FFF7ED',
    borderColor: '#FDBA74',
    description: 'Restrict session to read-only mode',
  },
  {
    tier: 'critical',
    label: 'Critical',
    range: [0, 99],
    action: 'block',
    actionLabel: 'Hard Block + SOC',
    color: '#7B1A28',
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
    description: 'Terminate session · Forensic log · SOC alert',
  },
]

// ─── Channel Labels ───────────────────────────────────────────────────────────

export const CHANNEL_LABELS: Record<VerificationChannel, string> = {
  mobile:           'Mobile App',
  internet_banking: 'Internet Banking',
  upi:              'UPI / BBPS',
  enterprise:       'Enterprise Portal',
  api:              'API Banking',
}

export const CHANNEL_COLORS: Record<VerificationChannel, string> = {
  mobile:           '#1E4D8C',
  internet_banking: '#0B5E52',
  upi:              '#92600A',
  enterprise:       '#3D2B8C',
  api:              '#7B1A28',
}

// ─── Event Type Labels ────────────────────────────────────────────────────────

export const EVENT_LABELS: Record<EventType, string> = {
  session_start:     'Session Started',
  behavioral_anomaly:'Behavioral Anomaly',
  device_change:     'New Device Detected',
  geo_anomaly:       'Geo-velocity Anomaly',
  transaction_spike: 'Transaction Spike',
  recovery_attempt:  'Account Recovery Attempt',
  privileged_access: 'Privileged Access',
  iq_drop:           'IQ Score Drop',
  zk_verification:   'ZK Proof Verified',
  block:             'Session Blocked',
}

// ─── Signal categories ────────────────────────────────────────────────────────

export const SIGNAL_LABELS = {
  deviceTrust:           'Device Trust',
  behavioralBiometrics:  'Behavioral Biometrics',
  sessionTelemetry:      'Session Telemetry',
  transactionContext:    'Transaction Context',
  consortiumIntel:       'Consortium Intel',
}

// ─── System info ──────────────────────────────────────────────────────────────

export const HACKATHON_META = {
  title:          'SENTINEL IQ',
  tagline:        'Self-Evolving Neural Trust Engine with Layered Identity Quotient',
  event:          'PSB Hackathon Series 2026',
  host:           'Bank of Baroda',
  academic:       'IIT Gandhinagar',
  domain:         'Cybersecurity & Fraud',
  theme:          'Identity Trust, Protection & Safety',
  team:           'AgniBytes',
  lead:           'Hardik Gupta',
  institution:    'JECRC Foundation, Jaipur',
  email:          'guptahardik014@gmail.com',
}
