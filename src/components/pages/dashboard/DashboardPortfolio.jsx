import React from 'react'
import { FaWallet, FaNetworkWired, FaCoins } from 'react-icons/fa'

const DashboardPortfolio = ({ balance, formatBalance, chain, portfolioValue }) => {
  return (
    <div className="portfolio-grid">
      <div className="portfolio-card portfolio-card-balance">
        <div className="portfolio-icon icon-green">
          <FaWallet className="w-full h-full" />
        </div>
        <div className="portfolio-title">Total Balance</div>
        <div className="portfolio-value">{formatBalance(balance)}</div>
      </div>
      <div className="portfolio-card portfolio-card-network">
        <div className="portfolio-icon icon-blue">
          <FaNetworkWired className="w-full h-full" />
        </div>
        <div className="portfolio-title">Network</div>
        <div className="portfolio-value">{chain?.name || 'Unknown'}</div>
      </div>
      <div className="portfolio-card portfolio-card-value">
        <div className="portfolio-icon icon-purple">
          <FaCoins className="w-full h-full" />
        </div>
        <div className="portfolio-title">Portfolio Value</div>
        <div className="portfolio-value">{portfolioValue.totalValue}</div>
      </div>
    </div>
  )
}

export default DashboardPortfolio
