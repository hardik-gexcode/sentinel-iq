import { useState, useEffect, useCallback } from 'react'
import { simulateIQTick } from '@/services/mockData'
import type { IQScore, RiskTier } from '@/types'

function iqToTier(v: number): RiskTier {
  if (v >= 750) return 'trusted'
  if (v >= 500) return 'normal'
  if (v >= 300) return 'elevated'
  if (v >= 100) return 'high'
  return 'critical'
}

interface UseIQScoreReturn {
  iqScore: IQScore
  history: number[]
  isSimulating: boolean
  toggleSimulation: () => void
}

export function useIQScore(initial = 810, intervalMs = 3000): UseIQScoreReturn {
  const [value, setValue]         = useState(initial)
  const [history, setHistory]     = useState<number[]>([initial])
  const [isSimulating, setSimulating] = useState(true)

  const toggleSimulation = useCallback(() => setSimulating(s => !s), [])

  useEffect(() => {
    if (!isSimulating) return
    const id = setInterval(() => {
      setValue(prev => {
        const next = simulateIQTick(prev)
        setHistory(h => [...h.slice(-59), next])
        return next
      })
    }, intervalMs)
    return () => clearInterval(id)
  }, [isSimulating, intervalMs])

  const iqScore: IQScore = {
    value,
    tier: iqToTier(value),
    delta: history.length > 1 ? value - history[history.length - 2] : 0,
    timestamp: new Date().toISOString(),
    signals: {
      deviceTrust:          Math.min(100, Math.round(value / 10 + 5)),
      behavioralBiometrics: Math.min(100, Math.round(value / 9)),
      sessionTelemetry:     Math.min(100, Math.round(value / 10 + 8)),
      transactionContext:   Math.min(100, Math.round(value / 10 + 3)),
      consortiumIntel:      Math.min(100, Math.round(value / 10 + 10)),
    },
  }

  return { iqScore, history, isSimulating, toggleSimulation }
}
