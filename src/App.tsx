import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Dashboard from '@/pages/Dashboard'
import SessionsPage from '@/pages/Sessions'
import AlertsPage from '@/pages/Alerts'
import ZKProofsPage from '@/pages/ZKProofs'
import ArchitecturePage from '@/pages/Architecture'
import { useIQScore } from '@/hooks/useIQScore'
import { generateAlerts } from '@/services/mockData'

const unresolvedAlerts = generateAlerts(18).filter(a => !a.resolved).length

export default function App() {
  const [page, setPage] = useState('dashboard')
  const { iqScore, history, isSimulating, toggleSimulation } = useIQScore(810)

  function renderPage() {
    switch (page) {
      case 'dashboard':
        return (
          <Dashboard
            iqScore={iqScore}
            history={history}
            isSimulating={isSimulating}
            onToggleSimulation={toggleSimulation}
          />
        )
      case 'sessions':    return <SessionsPage />
      case 'alerts':      return <AlertsPage />
      case 'zk-proofs':   return <ZKProofsPage />
      case 'report':      return <ArchitecturePage />
      default:            return <Dashboard iqScore={iqScore} history={history} isSimulating={isSimulating} onToggleSimulation={toggleSimulation} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        activePage={page}
        onNavigate={setPage}
        alertCount={unresolvedAlerts}
      />
      <main className="animate-fade-in">
        {renderPage()}
      </main>
      <footer className="border-t border-slate-200 bg-white mt-8 py-4 px-6">
        <p className="text-center text-[11px] text-slate-400">
          SENTINEL IQ &nbsp;·&nbsp; PSB Hackathon Series 2026 &nbsp;·&nbsp;
          Bank of Baroda × IIT Gandhinagar &nbsp;·&nbsp;
          Submitted by Hardik Gupta, JECRC Foundation, Jaipur &nbsp;·&nbsp;
          Team AgniBytes &nbsp;·&nbsp; June 2026
        </p>
      </footer>
    </div>
  )
}
