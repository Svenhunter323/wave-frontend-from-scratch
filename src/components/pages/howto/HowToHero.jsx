import React from 'react'
import { FaQuestionCircle } from 'react-icons/fa'

const HowToHero = () => {
  return (
    <section className="howto-hero hero-base">
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        {/* Animated Logo */}
        <div className="hero-logo animate-pulse">
          <FaQuestionCircle className="w-full h-full howto-hero-icon" />
        </div>

        {/* Title */}
        <h1 className="hero-title">
          How To Use Wave Frontend
        </h1>

        {/* Description */}
        <p className="hero-description">
          A comprehensive guide to help you navigate and enjoy our platform.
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

export default HowToHero
