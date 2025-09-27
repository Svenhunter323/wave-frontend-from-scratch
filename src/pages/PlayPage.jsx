import React from 'react'
import { useAccount } from 'wagmi'
import { useToast } from '../hooks/useToast'
import ErrorBoundary from '../components/common/ErrorBoundary'
import BackToTop from '../components/common/BackToTop'
import { PlayHero, GameSelection, GameFeatures } from '../components/pages/play'
import '../styles/common/components.css'
import '../styles/pages/play.css'

const PlayPage = () => {
  const { isConnected } = useAccount()
  const { showSuccess, showError } = useToast()

  const handleGameClick = (game) => {
    if (!isConnected) {
      showError('Please connect your wallet to play games.')
      return
    }
    if (game.status === 'coming-soon') {
      showError(`${game.name} is coming soon!`)
      return
    }
    showSuccess(`Selected ${game.name}`)
  }

  return (
    <ErrorBoundary errorMessage="Failed to load Play page. Please refresh and try again.">
      <div className="min-h-screen">
        {/* Hero Section */}
        <PlayHero />

        {/* Main Content */}
        <main>
          {/* Game Selection Section */}
          <GameSelection 
            isConnected={isConnected}
            onGameClick={handleGameClick}
          />
        </main>

        {/* Bottom Section */}
        <GameFeatures />

        {/* Back to Top Button */}
        <BackToTop />
      </div>
    </ErrorBoundary>
  )
}

export default PlayPage