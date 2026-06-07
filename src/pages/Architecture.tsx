import { Shield, Cpu, Lock, AlertTriangle, FileCheck, Eye } from 'lucide-react'
import { HACKATHON_META } from '@/utils/constants'

const LAYERS = [
  {
    num: '01', label: 'Signal Collection Edge',
    icon: Eye, color: '#1E4D8C', bg: '#EAF2FC',
    desc: 'On-device, privacy-preserving — encrypted gradient updates only — no raw PII leaves endpoint',
    nodes: ['Device Fingerprint', 'Behavioral Biometrics', 'Session Telemetry', 'Transaction Context', 'Federated GNN Model'],
  },
  {
    num: '02', label: 'Risk Intelligence Core — IQ Score Engine',
    icon: Cpu, color: '#2563A8', bg: '#F4F6F8',
    desc: 'Continuous 0–1,000 trust score · Recalculated every 30 s · P99 < 60 ms · LSTM + GNN + Transformer ensemble',
    nodes: ['Federated Aggregator', 'IQ Score Engine (LSTM + GNN + Transformer)', 'Consortium Threat Intel'],
  },
  {
    num: '03', label: 'Onboarding & Recovery Guard',
    icon: Shield, color: '#92600A', bg: '#FEF8EC',
    desc: 'Intercepts KYC fraud, synthetic identities, account recovery exploits before reaching core banking',
    nodes: ['KYC Deepfake Detector', 'Synthetic ID Matcher', 'Recovery Risk Classifier', 'Document Validator'],
  },
  {
    num: '04', label: 'Adaptive Friction Engine + ZK Layer',
    icon: Lock, color: '#3D2B8C', bg: '#F0EDFB',
    desc: 'Trust Policy Orchestrator · IQ Score → Friction Tier · ZK-SNARKs prove identity without revealing PII',
    nodes: ['5-Tier Friction Policy', 'ZK-SNARK Proof (Groth16)', 'Quantum-Safe Transport (Kyber-1024)', 'Step-up MFA Router'],
  },
  {
    num: '05', label: 'PAM-Sentinel — Insider Threat Module',
    icon: AlertTriangle, color: '#7B1A28', bg: '#FBEAEC',
    desc: 'Enterprise / admin identities · Low-and-slow behavioral drift detection · Zero standing access policy',
    nodes: ['Behavioral Baseline', 'JIT Privilege Grants', 'Anomaly Detector', 'SOC Alert Pipeline'],
  },
  {
    num: '06', label: 'Audit, Compliance & Intelligence Mesh',
    icon: FileCheck, color: '#0B5E52', bg: '#E8F5F2',
    desc: 'Immutable ledger · DPDP / RBI / ISO 27001 / PCI-DSS 4.0 · Explainability API · Regulatory reporting',
    nodes: ['Immutable Audit Ledger', 'DPDP Consent Layer', 'Explainability API (SHAP)', 'Regulatory Reports'],
  },
]

const TECH = [
  { cat: 'AI / ML',          items: ['PyTorch 2.3', 'PySyft / Flower FL', 'Graph Neural Networks (PyG)', 'LSTM + Transformer', 'Vision Transformer (ViT)', 'ONNX Runtime'] },
  { cat: 'Cryptography',     items: ['Groth16 ZK-SNARK', 'Kyber-1024 (Post-Quantum)', 'TPM 2.0 Attestation', 'AES-256-GCM', 'TLS 1.3', 'HMAC-SHA3'] },
  { cat: 'Backend / Infra',  items: ['FastAPI (Microservices)', 'Apache Kafka', 'Redis', 'PostgreSQL + TimescaleDB', 'Kubernetes + Istio', 'Prometheus + Grafana'] },
  { cat: 'Compliance',       items: ['RBI Cybersecurity Framework', 'DPDP Act 2023', 'ISO/IEC 27001:2022', 'PCI-DSS 4.0', 'GDPR Data Minimisation', 'OWASP Top 10'] },
]

export default function ArchitecturePage() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 py-6 space-y-8">

      {/* Header */}
      <div className="bg-[#0D2137] rounded-2xl p-8 text-center">
        <p className="text-[#D4880E] text-xs font-700 uppercase tracking-widest mb-2">
          {HACKATHON_META.event} · {HACKATHON_META.host} × {HACKATHON_META.academic}
        </p>
        <h1 className="text-3xl font-800 text-white mb-2">{HACKATHON_META.title}</h1>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">{HACKATHON_META.tagline}</p>
        <div className="flex items-center justify-center gap-6 mt-4 flex-wrap">
          {[['Team', HACKATHON_META.team], ['Lead', HACKATHON_META.lead],
            ['Institution', HACKATHON_META.institution], ['Domain', HACKATHON_META.domain]
          ].map(([k, v]) => (
            <div key={k} className="text-center">
              <p className="text-[10px] text-slate-500 uppercase">{k}</p>
              <p className="text-xs text-slate-300 font-600">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Layers */}
      <div>
        <h2 className="text-lg font-800 text-slate-900 mb-4">System Architecture — 6-Layer Design</h2>
        <div className="space-y-3">
          {LAYERS.map((layer, i) => {
            const Icon = layer.icon
            return (
              <div key={i} className="rounded-xl border border-slate-100 overflow-hidden bg-white animate-slide-up"
                style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-3 px-5 py-3 border-b border-slate-50"
                  style={{ borderLeftWidth: 4, borderLeftColor: layer.color }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: layer.bg }}>
                    <Icon className="w-4 h-4" style={{ color: layer.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-700 px-2 py-0.5 rounded text-white"
                        style={{ background: layer.color }}>
                        {layer.num}
                      </span>
                      <span className="text-sm font-700" style={{ color: layer.color }}>
                        {layer.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{layer.desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 px-5 py-3">
                  {layer.nodes.map(node => (
                    <span key={node} className="text-xs font-500 px-3 py-1 rounded-full border"
                      style={{ background: layer.bg, color: layer.color, borderColor: layer.bg }}>
                      {node}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Tech Stack */}
      <div>
        <h2 className="text-lg font-800 text-slate-900 mb-4">Technology Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {TECH.map(({ cat, items }) => (
            <div key={cat} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
              <p className="text-xs font-700 text-slate-500 uppercase tracking-wider mb-3">{cat}</p>
              <ul className="space-y-1.5">
                {items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <span className="w-1 h-1 rounded-full bg-slate-300 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
