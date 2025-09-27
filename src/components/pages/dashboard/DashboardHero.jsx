import React from 'react'
import { FaChartBar } from 'react-icons/fa'

const DashboardHero = () => {
  return (
    <section className="dashboard-hero hero-base">
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        {/* Animated Logo */}
        <div className="hero-logo animate-bounce">
          <FaChartBar className="w-full h-full dashboard-hero-icon" />
        </div>

        {/* Title */}
        <h1 className="hero-title">
          Your Dashboard
        </h1>

        {/* Description */}
        <p className="hero-description">
          Welcome back! Here's an overview of your activity and portfolio.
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

export default DashboardHero
