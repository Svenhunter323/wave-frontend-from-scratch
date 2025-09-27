import React, { useState } from 'react'
import { useAccount } from 'wagmi'
import BackToTop from '../components/common/BackToTop'
import { HowToHero, HowToNavigation, HowToContent, HowToResources } from '../components/pages/howto'
import '../styles/common/components.css'
import '../styles/pages/howto.css'

const HowToPage = () => {
  const { isConnected } = useAccount()
  const [activeSection, setActiveSection] = useState(0)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HowToHero />

      {/* Main Content */}
      <main>
        {/* Navigation Section */}
        <section className="bg-gray-900 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Quick Navigation</h2>
              <p className="content-section-description">Select a topic to learn more</p>
            </div>
            <HowToNavigation
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />
          </div>
        </section>

        {/* Content Section */}
        <section className="bg-gray-800 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Step-by-Step Instructions</h2>
              <p className="content-section-description">Follow these detailed instructions</p>
            </div>
            <HowToContent activeSection={activeSection} />
          </div>
        </section>
      </main>

      {/* Bottom Section */}
      <HowToResources />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  )
}

export default HowToPage