import React from 'react'
import { FaCoins } from 'react-icons/fa'

const CoinFlipHero = () => {
  return (
    <section className="coinflip-hero hero-base">
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        {/* Animated Logo */}
        <div className="hero-logo animate-spin">
          <FaCoins className="w-full h-full coinflip-hero-icon" />
        </div>

        {/* Title */}
        <h1 className="hero-title">
          🪙 Coin Flip
        </h1>

        {/* Description */}
        <p className="hero-description">
          Place your bet and test your luck! Choose Heads or Tails and flip the coin.
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default CoinFlipHero
