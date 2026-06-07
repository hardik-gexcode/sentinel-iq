import {
  Shield, Activity, Lock,
  Users, TrendingDown, Zap, Clock, AlertTriangle,
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import type { IQScore } from '@/types'
import { getSystemMetrics, generateTimeSeries, generateAlerts } from '@/services/mockData'
import { TIER_CONFIG, CHANNEL_LABELS } from '@/utils/constants'
import { formatNumber, formatPct } from '@/utils/helpers'
import IQGauge from '@/components/IQGauge'
import FrictionTiers from '@/components/FrictionTiers'
import AlertFeed from '@/components/AlertFeed'

interface DashboardProps {
  iqScore: IQScore
  history: number[]
  isSimulating: boolean
  onToggleSimulation: () => void
}

const metrics    = getSystemMetrics()
const timeSeries = generateTimeSeries(24)
const alerts     = generateAlerts(12)

const PIE_DATA = TIER_CONFIG.map(t => ({
  name:  t.label,
  value: t.tier === 'trusted' ? 68 : t.tier === 'normal' ? 22 :
         t.tier === 'elevated' ? 6  : t.tier === 'high'  ? 3  : 1,
  color: t.color,
}))

const CHANNEL_DATA = Object.entries(CHANNEL_LABELS).map(([, label], i) => ({
  channel:  label.replace(' Banking','').replace(' Portal',''),
  sessions: [820,640,510,380,190][i] ?? 200,
  alerts:   [18, 12, 9, 6, 3][i] ?? 5,
}))

// ── compact stat strip ───────────────────────────────────────────────────────
interface StatItem {
  label: string; value: string; sub: string
  trend?: string; trendUp?: boolean; icon: React.ReactNode; accent: string
}

function StatStrip({ items }: { items: StatItem[] }) {
  return (
    <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
      {items.map((s, i) => (
        <div key={i}
          className="bg-white rounded-xl border border-slate-100 px-4 py-3
                     hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 col-span-1">
          <div className="flex items-center justify-between mb-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: s.accent + '18' }}>
              {s.icon}
            </div>
            {s.trend && (
              <span className={`text-[10px] font-700 ${s.trendUp ? 'text-emerald-600' : 'text-red-500'}`}>
                {s.trend}
              </span>
            )}
          </div>
          <p className="text-lg font-800 text-slate-900 leading-none">{s.value}</p>
          <p className="text-[11px] font-600 text-slate-500 mt-0.5">{s.label}</p>
          <p className="text-[10px] text-slate-400">{s.sub}</p>
        </div>
      ))}
    </div>
  )
}

// ── hero banner ──────────────────────────────────────────────────────────────
function HeroBanner({ iqScore }: { iqScore: IQScore }) {
  const tier    = TIER_CONFIG.find(t => t.tier === iqScore.tier)!
  const pct     = iqScore.value / 10
  const unresolved = alerts.filter(a => !a.resolved).length

  // mini channel pills
  const channels = [
    { label: 'Mobile',      count: 820, color: '#1E4D8C' },
    { label: 'Net Banking', count: 640, color: '#0B5E52' },
    { label: 'UPI',         count: 510, color: '#92600A' },
    { label: 'Enterprise',  count: 380, color: '#3D2B8C' },
    { label: 'API',         count: 190, color: '#7B1A28' },
  ]

  return (
    <div className="relative rounded-2xl overflow-hidden bg-[#0D2137] mb-5 animate-fade-in">
      {/* subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* gold top rule */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D4880E] via-[#F0A830] to-[#D4880E]" />

      <div className="relative z-10 px-8 py-6 flex flex-col lg:flex-row gap-8 items-center lg:items-stretch">

        {/* LEFT — headline */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-700 text-[#D4880E] uppercase tracking-widest">
                PSB Hackathon 2026 · Bank of Baroda × IIT Gandhinagar
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-800 text-white leading-tight mb-1">
              SENTINEL <span className="text-[#D4880E]">IQ</span>
            </h1>
            <p className="text-slate-400 text-sm mb-5 max-w-sm">
              Self-Evolving Neural Trust Engine — privacy-first, risk-based identity
              validation across all digital banking channels.
            </p>

            {/* channel pills */}
            <div className="flex flex-wrap gap-2 mb-5">
              {channels.map(ch => (
                <div key={ch.label}
                  className="flex items-center gap-2 bg-white/8 border border-white/10
                             rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: ch.color }} />
                  <span className="text-xs text-slate-300 font-500">{ch.label}</span>
                  <span className="text-xs font-700 text-white">{ch.count}</span>
                </div>
              ))}
            </div>

            {/* live alerts badge */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-red-500/15 border border-red-500/30
                              text-red-400 text-xs font-700 px-3 py-1.5 rounded-full">
                <AlertTriangle className="w-3 h-3" />
                {unresolved} Active Alerts
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30
                              text-emerald-400 text-xs font-700 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Engine Live · 30s cycles
              </div>
            </div>
          </div>

          {/* bottom: key stats row */}
          <div className="hidden lg:grid grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
            {[
              { v: '≥ 85%',   l: 'ATO Reduction' },
              { v: '< 5%',    l: 'Friction Rate'  },
              { v: '< 60 ms', l: 'Score Latency'  },
              { v: '100%',    l: 'DPDP Compliant'  },
            ].map(({ v, l }) => (
              <div key={l} className="text-center">
                <p className="text-xl font-800 text-[#D4880E]">{v}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CENTRE — big IQ ring */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <p className="text-[10px] font-700 text-slate-500 uppercase tracking-widest mb-3">
            Network Identity Quotient
          </p>

          {/* big ring */}
          <div className="relative w-48 h-48">
            <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
              {/* track */}
              <circle cx="80" cy="80" r="64" fill="none"
                stroke="#1E3A5C" strokeWidth="12" />
              {/* progress */}
              <circle cx="80" cy="80" r="64" fill="none"
                stroke={tier.color} strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 64}`}
                strokeDashoffset={`${2 * Math.PI * 64 * (1 - pct / 100)}`}
                style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.4s ease' }}
              />
              {/* tier markers at 30%, 50%, 75% */}
              {[0.3, 0.5, 0.75].map((f, i) => {
                const angle = 2 * Math.PI * f
                const x1 = 80 + 58 * Math.cos(angle)
                const y1 = 80 + 58 * Math.sin(angle)
                const x2 = 80 + 70 * Math.cos(angle)
                const y2 = 80 + 70 * Math.sin(angle)
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A4A6A" strokeWidth="1.5" />
              })}
            </svg>
            {/* centre text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-4xl font-800 leading-none"
                style={{ color: tier.color, transition: 'color 0.4s' }}>
                {iqScore.value}
              </p>
              <p className="text-xs text-slate-400 mt-1">/ 1000</p>
              <p className="text-[11px] font-700 mt-1.5 px-2.5 py-0.5 rounded-full"
                style={{ color: tier.color, background: tier.color + '20' }}>
                {tier.label.toUpperCase()}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-3">{tier.actionLabel}</p>
        </div>

        {/* RIGHT — 6-layer status stack */}
        <div className="hidden xl:flex flex-col justify-center shrink-0 w-56">
          <p className="text-[10px] font-700 text-slate-500 uppercase tracking-widest mb-3">
            System Layers
          </p>
          {[
            { n:'01', label:'Signal Collection',   st:'ACTIVE',   c:'#1E4D8C' },
            { n:'02', label:'IQ Score Engine',      st:'SCORING',  c:'#2563A8' },
            { n:'03', label:'Onboarding Guard',     st:'ACTIVE',   c:'#92600A' },
            { n:'04', label:'Friction + ZK Layer',  st:'ARMED',    c:'#3D2B8C' },
            { n:'05', label:'PAM-Sentinel',         st:'WATCHING', c:'#7B1A28' },
            { n:'06', label:'Audit & Compliance',   st:'LOGGING',  c:'#0B5E52' },
          ].map(({ n, label, st, c }) => (
            <div key={n}
              className="flex items-center gap-2.5 py-2 border-b border-white/6 last:border-0">
              <span className="text-[10px] font-700 text-slate-600 w-5">{n}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-300 font-500 truncate">{label}</p>
              </div>
              <span className="text-[9px] font-800 px-1.5 py-0.5 rounded"
                style={{ color: c, background: c + '25' }}>
                {st}
              </span>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: c }} />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

// ── main dashboard ───────────────────────────────────────────────────────────
export default function Dashboard({
  iqScore, history, isSimulating, onToggleSimulation,
}: DashboardProps) {

  const statItems: StatItem[] = [
    {
      label:'Active Sessions', value: formatNumber(metrics.activeSessions),
      sub:'across 5 channels', trend:'+12% today', trendUp:true,
      icon:<Activity className="w-3.5 h-3.5" style={{ color:'#1E4D8C' }} />,
      accent:'#1E4D8C',
    },
    {
      label:'ATO Blocked', value: formatNumber(metrics.atoBlocked),
      sub:'last 30 days', trend:'threats ↓18%', trendUp:false,
      icon:<Shield className="w-3.5 h-3.5" style={{ color:'#7B1A28' }} />,
      accent:'#7B1A28',
    },
    {
      label:'Friction Rate', value: formatPct(metrics.frictionRate),
      sub:'target < 5%', trend:'↓0.3% week', trendUp:false,
      icon:<Zap className="w-3.5 h-3.5" style={{ color:'#0B5E52' }} />,
      accent:'#0B5E52',
    },
    {
      label:'Score Latency', value:`${metrics.avgScoringLatencyMs}ms`,
      sub:'P99 target < 60ms',
      icon:<Clock className="w-3.5 h-3.5" style={{ color:'#3D2B8C' }} />,
      accent:'#3D2B8C',
    },
    {
      label:'ZK Proofs', value: formatNumber(metrics.zkProofsIssued),
      sub:'Groth16 · Kyber-1024',
      icon:<Lock className="w-3.5 h-3.5" style={{ color:'#92600A' }} />,
      accent:'#92600A',
    },
    {
      label:'False Positive', value: formatPct(metrics.falsePositiveRate),
      sub:'target < 1.2%', trend:'below target', trendUp:true,
      icon:<TrendingDown className="w-3.5 h-3.5" style={{ color:'#1A5C2A' }} />,
      accent:'#1A5C2A',
    },
    {
      label:'Total Sessions', value: formatNumber(metrics.totalSessions),
      sub:'all time',
      icon:<Users className="w-3.5 h-3.5" style={{ color:'#1E4D8C' }} />,
      accent:'#1E4D8C',
    },
    {
      label:'Avg IQ Score', value: metrics.avgIQScore.toString(),
      sub:'network average', trend:'+14 pts', trendUp:true,
      icon:<Activity className="w-3.5 h-3.5" style={{ color:'#0B5E52' }} />,
      accent:'#0B5E52',
    },
  ]

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-5 space-y-5">

      {/* Hero banner */}
      <HeroBanner iqScore={iqScore} />

      {/* KPI strip */}
      <StatStrip items={statItems} />

      {/* Main content grid */}
      <div className="grid grid-cols-12 gap-5">

        {/* IQ Gauge */}
        <div className="col-span-12 lg:col-span-3">
          <IQGauge
            iqScore={iqScore}
            history={history}
            isSimulating={isSimulating}
            onToggle={onToggleSimulation}
          />
        </div>

        {/* Time series */}
        <div className="col-span-12 lg:col-span-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="mb-5">
            <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">24-Hour Trend</p>
            <p className="text-sm font-700 text-slate-800">IQ Score + Session Volume</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={timeSeries} margin={{ top:4, right:4, bottom:0, left:-20 }}>
              <defs>
                <linearGradient id="iqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#1E4D8C" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#1E4D8C" stopOpacity={0}    />
                </linearGradient>
                <linearGradient id="sesGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#0B5E52" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0B5E52" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="time" tick={{ fontSize:9, fill:'#94A3B8' }}
                tickLine={false} axisLine={false} interval={3} />
              <YAxis tick={{ fontSize:9, fill:'#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontSize:11, borderRadius:8,
                border:'1px solid #E2E8F0', boxShadow:'0 4px 12px rgba(0,0,0,0.08)' }}
                labelStyle={{ fontWeight:600, color:'#1E293B' }} />
              <Area type="monotone" dataKey="iqScore"  name="IQ Score"
                stroke="#1E4D8C" strokeWidth={2} fill="url(#iqGrad)" dot={false} />
              <Area type="monotone" dataKey="sessions" name="Sessions"
                stroke="#0B5E52" strokeWidth={1.5} fill="url(#sesGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Friction tiers */}
        <div className="col-span-12 lg:col-span-3">
          <FrictionTiers activeTier={iqScore.tier} />
        </div>

        {/* Channel bar chart */}
        <div className="col-span-12 md:col-span-5 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="mb-5">
            <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">By Channel</p>
            <p className="text-sm font-700 text-slate-800">Sessions &amp; Alert Distribution</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CHANNEL_DATA} margin={{ top:4, right:4, bottom:0, left:-20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="channel" tick={{ fontSize:9, fill:'#94A3B8' }}
                tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize:9, fill:'#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ fontSize:11, borderRadius:8,
                border:'1px solid #E2E8F0' }} />
              <Bar dataKey="sessions" name="Sessions" fill="#1E4D8C" radius={[3,3,0,0]} />
              <Bar dataKey="alerts"   name="Alerts"   fill="#7B1A28" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tier pie */}
        <div className="col-span-12 md:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="mb-4">
            <p className="text-xs font-600 text-slate-500 uppercase tracking-wider">Score Distribution</p>
            <p className="text-sm font-700 text-slate-800">IQ Tier Breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={PIE_DATA} cx="50%" cy="50%"
                innerRadius={42} outerRadius={62}
                dataKey="value" strokeWidth={2} stroke="#fff">
                {PIE_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => `${v}%`}
                contentStyle={{ fontSize:11, borderRadius:8,
                  border:'1px solid #E2E8F0' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {PIE_DATA.map(d => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                <span className="text-xs text-slate-600 flex-1">{d.name}</span>
                <span className="text-xs font-700 text-slate-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Alert feed */}
        <div className="col-span-12 md:col-span-4">
          <AlertFeed alerts={alerts} limit={6} />
        </div>

      </div>
    </div>
  )
}
