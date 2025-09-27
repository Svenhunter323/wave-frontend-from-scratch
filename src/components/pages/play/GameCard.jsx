import React from 'react'
import { FaLock, FaPlay } from 'react-icons/fa'

const GameCard = ({
  game,
  isConnected,
  onGameClick
}) => {
  const getCardClasses = () => {
    if (game.status === 'coming-soon') {
      return 'game-card game-card-coming-soon'
    }
    if (game.status === 'active' && isConnected) {
      return 'game-card game-card-active'
    }
    return 'game-card game-card-disabled'
  }

  const getStatusContent = () => {
    if (game.status === 'coming-soon') {
      return (
        <div className="game-status-coming-soon">
          <FaLock className="mr-2" />
          Coming Soon
        </div>
      )
    }
    if (game.status === 'active' && isConnected) {
      return (
        <div className="game-status-active">
          <FaPlay className="mr-2" />
          Play Now
        </div>
      )
    }
    return (
      <div className="game-status-disabled">
        <FaLock className="mr-2" />
        Connect Wallet
      </div>
    )
  }

  return (
    <div
      className={getCardClasses()}
      onClick={() => onGameClick(game)}
    >
      {/* Game Icon */}
      <div className={`text-4xl mb-4 ${game.iconColor}`}>
        {game.icon}
      </div>

      {/* Game Title */}
      <h3 className="text-xl font-semibold text-white mb-3">
        {game.name}
      </h3>

      {/* Game Description */}
      <p className="text-sm text-gray-300 mb-4">
        {game.description}
      </p>

      {/* Status Indicator */}
      {getStatusContent()}
    </div>
  )
}

export default GameCard
