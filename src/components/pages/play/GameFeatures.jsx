import React from 'react'
import { FaCoins, FaGamepad, FaDice } from 'react-icons/fa'

const GameFeatures = () => {
  const features = [
    {
      icon: <FaCoins className="w-full h-full" />,
      title: 'Fair Gaming',
      description: 'All games use provably fair algorithms',
      cardClass: 'game-feature-card game-feature-card-fair',
      iconColor: 'icon-green'
    },
    {
      icon: <FaGamepad className="w-full h-full" />,
      title: 'Instant Play',
      description: 'No downloads required, play instantly',
      cardClass: 'game-feature-card game-feature-card-instant',
      iconColor: 'icon-blue'
    },
    {
      icon: <FaDice className="w-full h-full" />,
      title: 'Secure & Safe',
      description: 'Your funds are always secure',
      cardClass: 'game-feature-card game-feature-card-secure',
      iconColor: 'icon-purple'
    }
  ]

  return (
    <div className="play-bottom">
      <div className="bottom-section-base">
        <div className="bottom-section-overlay" />
        <div className="bottom-section-content">
          {/* Section Title */}
          <h2 className="bottom-section-title">
            Ready to Play?
          </h2>
          <p className="bottom-section-description">
            Connect your wallet and start your gaming journey
          </p>

          {/* Features Grid */}
          <div className="game-features-grid">
            {features.map((feature, index) => (
              <div key={index} className={feature.cardClass}>
                <div className={`text-4xl mb-4 ${feature.iconColor}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameFeatures
