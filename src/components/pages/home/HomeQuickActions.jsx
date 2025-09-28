import React from 'react'
import { FaWallet, FaNetworkWired, FaGamepad } from 'react-icons/fa'
import cardAwardsImage from '../../../assets/images/cards/card-single-awards.png'

const HomeQuickActions = () => {
  return (
    <div className="quick-actions-grid">
      <div className="quick-action-card" style={{ backgroundImage: `url(${cardAwardsImage})` }}>
        <div className="quick-action-content">
          <div className="text-4xl mb-4 icon-blue">
            <FaWallet className="w-full h-full" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Wallet Management</h3>
          <p className="text-sm text-gray-300 mb-4">Connect and manage your Web3 wallet with ease</p>
        </div>
      </div>
      <div className="quick-action-card" style={{ backgroundImage: `url(${cardAwardsImage})` }}>
        <div className="quick-action-content">
          <div className="text-4xl mb-4 icon-blue">
            <FaNetworkWired className="w-full h-full" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Network Selection</h3>
          <p className="text-sm text-gray-300 mb-4">Switch between different blockchain networks</p>
        </div>
      </div>
      <div className="quick-action-card" style={{ backgroundImage: `url(${cardAwardsImage})` }}>
        <div className="quick-action-content">
          <div className="text-4xl mb-4 icon-blue">
            <FaGamepad className="w-full h-full" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Play Games</h3>
          <p className="text-sm text-gray-300 mb-4">Enjoy exciting blockchain-based games and earn rewards</p>
        </div>
      </div>
    </div>
  )
}

export default HomeQuickActions
