import React, { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { useToast } from '../hooks/useToast'
import BackToTop from '../components/common/BackToTop'
import { CoinFlipHero, CoinFlipGame, CoinFlipStats, CoinFlipHistory } from '../components/pages/coinflip'
import '../styles/common/components.css'
import '../styles/pages/coinflip.css'

const CoinFlipPage = () => {
  const { isConnected } = useAccount()
  const { showSuccess, showError } = useToast()
  
  const [isFlipping, setIsFlipping] = useState(false)
  const [result, setResult] = useState(null)
  const [choice, setChoice] = useState(null)
  const [stats, setStats] = useState({ wins: 0, losses: 0, total: 0 })
  const [history, setHistory] = useState([])

  useEffect(() => {
    const savedStats = JSON.parse(localStorage.getItem('coinFlipStats'))
    const savedHistory = JSON.parse(localStorage.getItem('coinFlipHistory'))
    if (savedStats) setStats(savedStats)
    if (savedHistory) setHistory(savedHistory)
  }, [])

  useEffect(() => {
    localStorage.setItem('coinFlipStats', JSON.stringify(stats))
    localStorage.setItem('coinFlipHistory', JSON.stringify(history))
  }, [stats, history])

  const handleFlip = async () => {
    if (!isConnected) {
      showError('Please connect your wallet to play.')
      return
    }
    if (!choice) {
      showError('Please select Heads or Tails.')
      return
    }

    setIsFlipping(true)
    setResult(null)

    await new Promise(resolve => setTimeout(resolve, 2000))

    const outcomes = ['heads', 'tails']
    const randomResult = outcomes[Math.floor(Math.random() * outcomes.length)]

    setResult(randomResult)
    setIsFlipping(false)

    const newHistoryEntry = {
      id: Date.now(),
      choice,
      result: randomResult,
      win: choice === randomResult,
      timestamp: new Date().toLocaleString()
    }

    setHistory(prev => [newHistoryEntry, ...prev].slice(0, 10))

    if (choice === randomResult) {
      showSuccess('You won! 🎉')
      setStats(prev => ({ ...prev, wins: prev.wins + 1, total: prev.total + 1 }))
    } else {
      showError('You lost! 😢')
      setStats(prev => ({ ...prev, losses: prev.losses + 1, total: prev.total + 1 }))
    }
  }

  const winRate = stats.total > 0 ? ((stats.wins / stats.total) * 100).toFixed(2) : 0

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <CoinFlipHero />

      {/* Main Content */}
      <main>
        {/* Game Interface Section */}
        <section className="bg-gray-900 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Make Your Choice</h2>
              <p className="content-section-description">Select Heads or Tails and flip the coin</p>
            </div>
            <CoinFlipGame
              isConnected={isConnected}
              choice={choice}
              setChoice={setChoice}
              isFlipping={isFlipping}
              result={result}
              handleFlip={handleFlip}
            />
          </div>
        </section>

        {/* Statistics Section */}
        <section className="bg-gray-800 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Your Statistics</h2>
              <p className="content-section-description">Track your performance and history</p>
            </div>
            <CoinFlipStats stats={stats} winRate={winRate} />
          </div>
        </section>
      </main>

      {/* Bottom Section */}
      <CoinFlipHistory history={history} />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  )
}

export default CoinFlipPage