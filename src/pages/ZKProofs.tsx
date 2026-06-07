import { Lock as LockIcon, CheckCircle2, XCircle, Clock } from 'lucide-react'
import { generateZKProofs } from '@/services/mockData'
import { timeAgoLabel } from '@/utils/helpers'

const proofs = generateZKProofs(12)

function MetricPill({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 p-4 text-center">
      <p className="text-xl font-800" style={{ color }}>{value}</p>
      <p className="text-xs text-slate-500 mt-0.5">{label}</p>
    </div>
  )
}

export default function ZKProofsPage() {
  const verified = proofs.filter(p => p.outcome === 'verified').length
  const avgLatency = Math.round(proofs.reduce((a, p) => a + p.latencyMs, 0) / proofs.length)

  return (
    <div className="max-w-screen-2xl mx-auto px-6 py-6 space-y-6">

      <div>
        <h2 className="text-xl font-800 text-slate-900">Zero-Knowledge Identity Proofs</h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Groth16 ZK-SNARKs — proves identity without revealing any PII to bank servers
        </p>
      </div>

      {/* Explainer */}
      <div className="bg-[#0D2137] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <LockIcon className="w-5 h-5 text-[#D4880E]" />
            <span className="text-white font-700 text-sm">How ZK-SNARK Verification Works</span>
          </div>
          <ol className="space-y-2">
            {[
              'IQ Score drops to Elevated tier (300–499) — step-up triggered',
              'System generates a ZK circuit challenge specific to the session',
              'Client-side prover computes Groth16 proof from enrolled credentials',
              'Proof submitted: "I am the account holder" — reveals zero PII',
              'Verifier confirms proof in < 400 ms — session continues or is blocked',
            ].map((step, i) => (
              <li key={i} className="flex gap-3 text-xs text-slate-300">
                <span className="w-5 h-5 rounded-full bg-[#D4880E] text-white font-700
                               flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <MetricPill label="Protocol"        value="Groth16"        color="#D4880E" />
          <MetricPill label="Key Exchange"    value="Kyber-1024"     color="#D4880E" />
          <MetricPill label="Avg Latency"     value={`${avgLatency} ms`} color="#D4880E" />
          <MetricPill label="Success Rate"    value={`${Math.round(verified/proofs.length*100)}%`} color="#D4880E" />
        </div>
      </div>

      {/* Proof log */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-slide-up">
        <div className="px-6 py-4 border-b border-slate-50">
          <p className="text-sm font-700 text-slate-800">Recent Proof Verifications</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr className="bg-slate-50/80">
                <th>Proof ID</th>
                <th>User ID</th>
                <th>Proof Hash (truncated)</th>
                <th>Protocol</th>
                <th>Latency</th>
                <th>Outcome</th>
                <th>Verified</th>
              </tr>
            </thead>
            <tbody>
              {proofs.map(p => (
                <tr key={p.id}>
                  <td><span className="mono text-slate-600">{p.id}</span></td>
                  <td><span className="mono text-slate-500">{p.userId}</span></td>
                  <td>
                    <span className="mono text-slate-400">{p.proofHash.substring(0, 16)}…</span>
                  </td>
                  <td>
                    <span className="text-xs font-600 bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                      {p.protocol}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-600">{p.latencyMs} ms</span>
                    </div>
                  </td>
                  <td>
                    {p.outcome === 'verified'
                      ? <div className="flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-xs font-600 text-emerald-700">Verified</span>
                        </div>
                      : <div className="flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5 text-red-500" />
                          <span className="text-xs font-600 text-red-700">Rejected</span>
                        </div>
                    }
                  </td>
                  <td><span className="text-xs text-slate-400">{timeAgoLabel(p.verifiedAt)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
