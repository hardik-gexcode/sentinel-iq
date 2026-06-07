# SENTINEL IQ — Identity Trust Framework

**Self-Evolving Neural Trust Engine with Layered Identity Quotient**

> PSB Hackathon Series 2026 · Bank of Baroda × IIT Gandhinagar  
> Theme: Identity Trust, Protection & Safety  
> Team: AgniBytes · Hardik Gupta · JECRC Foundation, Jaipur

---

## Overview

SENTINEL IQ is a privacy-first, risk-based Identity Trust Framework that continuously validates customer and enterprise identities across digital banking channels. It combines three cutting-edge paradigms rarely seen together in production banking systems:

- **Federated Behavioral GNN** — on-device behavioral fingerprinting with zero raw PII leaving the endpoint
- **Zero-Knowledge Identity Proofs (ZK-SNARK, Groth16)** — cryptographic identity verification that reveals nothing
- **Dynamic Identity Quotient (IQ) Engine** — a continuous 0–1,000 trust score driving a 5-tier adaptive friction policy

---

## Architecture

```
L1  Signal Collection Edge        ← on-device, privacy-preserving
L2  Risk Intelligence Core        ← IQ Score Engine (LSTM + GNN + Transformer)
L3  Onboarding & Recovery Guard   ← KYC deepfake, synthetic ID, recovery exploits
L4  Adaptive Friction + ZK Layer  ← 5-tier policy + ZK-SNARK + Quantum-Safe transport
L5  PAM-Sentinel                  ← insider threat, privileged access monitoring
L6  Audit, Compliance & Intel     ← immutable ledger, DPDP, explainability API
```

---

## Quick Start

```bash
npm install
npm run dev        # start development server
npm run build      # production build
npm run preview    # preview production build
```

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   ├── IQGauge.tsx      # Live IQ score gauge with sparkline
│   ├── MetricCard.tsx
│   ├── FrictionTiers.tsx
│   └── AlertFeed.tsx
├── pages/               # Full-page views
│   ├── Dashboard.tsx
│   ├── Sessions.tsx
│   ├── Alerts.tsx
│   ├── ZKProofs.tsx
│   └── Architecture.tsx
├── hooks/
│   └── useIQScore.ts    # Live IQ simulation hook
├── services/
│   └── mockData.ts      # Realistic deterministic mock data
├── types/
│   └── index.ts         # All TypeScript types
└── utils/
    ├── constants.ts     # Tier config, labels, metadata
    └── helpers.ts       # Formatting & style utilities
```

---

## Key Performance Targets

| Metric | Target |
|---|---|
| ATO Reduction | ≥ 85% |
| KYC Fraud Drop | ≥ 60% |
| Friction Trigger Rate | < 5% |
| IQ Score P99 Latency | < 60 ms |
| ZK Proof Verification | < 400 ms |
| False Positive Rate | < 1.2% |

---

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Recharts
- **AI/ML (backend concept):** PyTorch, PySyft/Flower FL, GNN (PyG), ONNX Runtime
- **Cryptography:** Groth16 ZK-SNARK, Kyber-1024, TPM 2.0, AES-256-GCM, TLS 1.3
- **Infrastructure:** FastAPI, Apache Kafka, Redis, PostgreSQL, Kubernetes, Istio
- **Compliance:** DPDP Act 2023, RBI Cybersecurity Framework, ISO 27001, PCI-DSS 4.0

---

## Compliance

SENTINEL IQ is designed compliant-by-architecture:
- **DPDP Act 2023** — data minimisation, consent management, right to erasure
- **RBI Cybersecurity Framework** — risk-based authentication, audit trails
- **ISO/IEC 27001:2022** — information security management
- **PCI-DSS 4.0** — payment card industry data security

---

*PSB Hackathon Series 2026 · Dept. of Financial Services, Ministry of Finance, Govt. of India*
