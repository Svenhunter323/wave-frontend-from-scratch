import React, { useState, useEffect } from 'react'
import { useAccount } from 'wagmi'
import { useWallet } from '../hooks/useWallet'
import { useNetwork } from '../hooks/useNetwork'
import { useToast } from '../hooks/useToast'
import { FaWallet } from 'react-icons/fa'
import BackToTop from '../components/common/BackToTop'
import { DashboardHero, DashboardPortfolio, DashboardActions, DashboardActivity } from '../components/pages/dashboard'
import '../styles/common/components.css'
import '../styles/pages/dashboard.css'

const DashboardPage = () => {
  const { isConnected, address } = useAccount()
  const { balance, formatBalance } = useWallet()
  const { chain } = useNetwork()
  const { showSuccess } = useToast()

  const [portfolioValue, setPortfolioValue] = useState({
    totalValue: '0.0',
    change24h: '+0.0%',
    tokens: [
      { symbol: 'BNB', balance: formatBalance(balance), value: '0.0', change: '+0.0%' }
    ]
  })

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address)
      showSuccess('Address copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy address:', err)
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen">
        <DashboardHero />
        <main>
          <section className="wallet-not-connected content-section-base">
            <div className="content-section-container">
              <div className="content-section-title">
                <h2 className="content-section-heading">Wallet Not Connected</h2>
                <p className="content-section-description">Please connect your wallet to access your dashboard</p>
              </div>
              <div className="connect-wallet-card">
                <div className="text-4xl mb-4 connect-wallet-icon">
                  <FaWallet className="w-full h-full" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Connect Your Wallet</h3>
                <p className="text-sm text-gray-300">Click the connect button in the header to get started</p>
              </div>
            </div>
          </section>
        </main>
        <BackToTop />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <DashboardHero />

      {/* Main Content */}
      <main>
        {/* Portfolio Overview Section */}
        <section className="bg-gray-900 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Portfolio Overview</h2>
              <p className="content-section-description">Your current holdings and performance</p>
            </div>
            <DashboardPortfolio
              balance={balance}
              formatBalance={formatBalance}
              chain={chain}
              portfolioValue={portfolioValue}
            />
          </div>
        </section>

        {/* Quick Actions Section */}
        <section className="bg-gray-800 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Quick Actions</h2>
              <p className="content-section-description">Manage your wallet and transactions</p>
            </div>
            <DashboardActions showSuccess={showSuccess} />
          </div>
        </section>

        {/* Account Information Section */}
        <section className="bg-gray-900 content-section-base">
          <div className="content-section-container">
            <div className="content-section-title">
              <h2 className="content-section-heading">Account Information</h2>
              <p className="content-section-description">Your wallet details and settings</p>
            </div>
            <div className="account-info-grid">
              <div className="account-info-card">
                <h3 className="text-xl font-semibold text-white mb-3">Wallet Address</h3>
                <p className="account-address">{`${address?.slice(0, 6)}...${address?.slice(-4)}`}</p>
                <button onClick={copyAddress} className="copy-button">
                  Copy Address
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Section */}
      <DashboardActivity />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  )
}

export default DashboardPage