import React from 'react'
import { FaGamepad } from 'react-icons/fa'

const PlayHero = () => {
  return (
    <section className="play-hero hero-base">
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        {/* Animated Logo */}
        <div className="hero-logo animate-bounce">
          <FaGamepad className="w-full h-full play-hero-icon" />
        </div>

        {/* Title */}
        <h1 className="hero-title">
          🎮 Play Games
        </h1>

        {/* Description */}
        <p className="hero-description">
          Choose from our collection of exciting blockchain games and test your luck!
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

export default PlayHero
