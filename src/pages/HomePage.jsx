import React from 'react'
import WalletInfo from '../components/wallet/WalletInfo'
import ModernNetworkSelector from '../components/wallet/ModernNetworkSelector'
import BackToTop from '../components/common/BackToTop'
import { HomeHero, HomeQuickActions, HomeFeatures, HomeBottom } from '../components/pages/home'
import '../styles/common/components.css'
import '../styles/pages/home.css'

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HomeHero />

      {/* Main Content */}
      <main>
        {/* Quick Actions Section */}
        <section className="bg-gray-900 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Quick Actions</h2>
              <p className="content-section-description">Get started with these essential features</p>
            </div>
            <HomeQuickActions />
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gray-800 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Explore Our Features</h2>
              <p className="content-section-description">Discover what makes our platform unique</p>
            </div>
            <HomeFeatures />
          </div>
        </section>

        {/* Wallet Information Section */}
        <section className="wallet-info-section content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Wallet Information</h2>
            </div>
            <div className="wallet-info-container">
              <ModernNetworkSelector />
              <WalletInfo />
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Section */}
      <HomeBottom />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  )
}

export default HomePage