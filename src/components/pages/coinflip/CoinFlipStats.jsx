import React from 'react'
import { FaTrophy, FaChartLine, FaHistory } from 'react-icons/fa'

const CoinFlipStats = ({ stats, winRate }) => {
  return (
    <div className="stats-grid">
      <div className="stat-card stat-card-wins">
        <div className="stat-icon icon-green">
          <FaTrophy className="w-full h-full" />
        </div>
        <div className="stat-title">Wins</div>
        <div className="stat-value">{stats.wins}</div>
      </div>
      <div className="stat-card stat-card-losses">
        <div className="stat-icon icon-red">
          <FaChartLine className="w-full h-full" />
        </div>
        <div className="stat-title">Losses</div>
        <div className="stat-value">{stats.losses}</div>
      </div>
      <div className="stat-card stat-card-rate">
        <div className="stat-icon icon-blue">
          <FaHistory className="w-full h-full" />
        </div>
        <div className="stat-title">Win Rate</div>
        <div className="stat-value">{winRate}%</div>
      </div>
    </div>
  )
}

export default CoinFlipStats
