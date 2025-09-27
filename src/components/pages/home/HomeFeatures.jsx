import React from 'react'
import { FaGamepad, FaCoins, FaChartBar } from 'react-icons/fa'

const HomeFeatures = () => {
  return (
    <div className="features-grid">
      <div className="feature-card">
        <div className="text-4xl mb-4 icon-green">
          <FaGamepad className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Play Games</h3>
        <p className="text-sm text-gray-300 mb-4">Enjoy exciting blockchain-based games</p>
      </div>
      <div className="feature-card">
        <div className="text-4xl mb-4 icon-yellow">
          <FaCoins className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Coin Flip</h3>
        <p className="text-sm text-gray-300 mb-4">Test your luck with our coin flipping game</p>
      </div>
      <div className="feature-card">
        <div className="text-4xl mb-4 icon-purple">
          <FaChartBar className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Dashboard</h3>
        <p className="text-sm text-gray-300 mb-4">Track your activity and statistics</p>
      </div>
    </div>
  )
}

export default HomeFeatures
