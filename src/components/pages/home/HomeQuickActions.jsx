import React from 'react'
import { FaWallet, FaNetworkWired } from 'react-icons/fa'

const HomeQuickActions = () => {
  return (
    <div className="quick-actions-grid">
      <div className="quick-action-card">
        <div className="text-4xl mb-4 icon-blue">
          <FaWallet className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Wallet Management</h3>
        <p className="text-sm text-gray-300 mb-4">Connect and manage your Web3 wallet with ease</p>
      </div>
      <div className="quick-action-card">
        <div className="text-4xl mb-4 icon-blue">
          <FaNetworkWired className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Network Selection</h3>
        <p className="text-sm text-gray-300 mb-4">Switch between different blockchain networks</p>
      </div>
    </div>
  )
}

export default HomeQuickActions
