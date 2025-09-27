import React from 'react'
import { FaQuestionCircle } from 'react-icons/fa'

const HomeBottom = () => {
  return (
    <div className="home-bottom">
      <div className="bottom-section-base">
        <div className="bottom-section-overlay" />
        <div className="bottom-section-content">
          <h2 className="bottom-section-title">Ready to Get Started?</h2>
          <p className="bottom-section-description">Connect your wallet and dive into the world of Web3 gaming</p>

          <div className="text-center">
            <div className="help-card">
              <div className="text-4xl mb-4 icon-blue">
                <FaQuestionCircle className="w-full h-full" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Need Help?</h3>
              <p className="text-gray-300 text-sm">Check our comprehensive guide</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomeBottom
