import React from 'react'
import { FaCoins, FaDice, FaTicketAlt, FaHeart } from 'react-icons/fa'
import GameCard from './GameCard'

const GameSelection = ({ isConnected, onGameClick }) => {
  const games = [
    { 
      id: 'coinflip', 
      name: 'Coin Flip', 
      description: 'Heads or Tails? Test your luck!', 
      icon: <FaCoins className="w-full h-full" />, 
      path: '/coinflip', 
      status: 'active',
      iconColor: 'text-yellow-400'
    },
    { 
      id: 'diceroll', 
      name: 'Dice Roll', 
      description: 'Roll the dice and win big!', 
      icon: <FaDice className="w-full h-full" />, 
      path: '/diceroll', 
      status: 'coming-soon',
      iconColor: 'text-red-400'
    },
    { 
      id: 'lottery', 
      name: 'Lottery', 
      description: 'Pick your numbers and hit the jackpot!', 
      icon: <FaTicketAlt className="w-full h-full" />, 
      path: '/lottery', 
      status: 'coming-soon',
      iconColor: 'text-green-400'
    },
    { 
      id: 'poker', 
      name: 'Poker', 
      description: 'Play against others in a classic poker game.', 
      icon: <FaHeart className="w-full h-full" />, 
      path: '/poker', 
      status: 'coming-soon',
      iconColor: 'text-blue-400'
    },
  ]

  return (
    <div className="play-content-primary">
      <div className="content-section-base">
        <div className="content-section-container">
          {/* Section Title */}
          <div className="content-section-title">
            <h2 className="content-section-heading">
              Available Games
            </h2>
            <p className="content-section-description">
              Select a game to start playing
            </p>
          </div>

          {/* Games Grid */}
          <div className="game-selection-grid">
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isConnected={isConnected}
                onGameClick={onGameClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameSelection
