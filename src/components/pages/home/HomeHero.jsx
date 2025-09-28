import React from 'react'
import heroImage from '../../../assets/images/hero.png'
import heroWaveBackground from '../../../assets/animations/hero-wave-low.webp'

const HomeHero = () => {
  return (
    <section className="home-hero hero-base">
      {/* Background Wave Animation */}
      <div 
        className="hero-wave-background"
        style={{
          backgroundImage: `url(${heroWaveBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      
      {/* Background Overlay */}
      <div className="hero-overlay" />
      
      {/* Content */}
      <div className="hero-content">
        <div className="hero-content-layout">
          {/* Left Side - Text Content */}
          <div className="hero-text-content">
            {/* Heading */}
            <p className="hero-heading">
              WAVE WEALTH PRIZE POOL
            </p>

            {/* Subheading */}
            <h1 className="hero-title">
              PLAY TO WIN
            </h1>

            {/* Description */}
            <p className="hero-description">
              Experience the future of Web3 gaming and blockchain technology with our innovative platform.
            </p>
          </div>
          
          {/* Right Side - Hero Image */}
          <div className="hero-image-section">
            <div className="hero-image-container">
              <img 
                src={heroImage}
                alt="Wave Frontend Hero" 
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero
