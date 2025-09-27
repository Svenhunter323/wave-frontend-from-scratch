import React from 'react'
import { FaHome } from 'react-icons/fa'

const HomeHero = () => {
  return (
    <section className="home-hero hero-base">
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        {/* Animated Logo */}
        <div className="hero-logo animate-bounce">
          <FaHome className="w-full h-full home-hero-icon" />
        </div>

        {/* Title */}
        <h1 className="hero-title">
          Welcome to Wave Frontend
        </h1>

        {/* Description */}
        <p className="hero-description">
          Experience the future of Web3 gaming and blockchain technology with our innovative platform.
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

export default HomeHero
