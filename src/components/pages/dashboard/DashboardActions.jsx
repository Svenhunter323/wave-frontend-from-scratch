import React from 'react'
import { FaDownload, FaUpload } from 'react-icons/fa'

const DashboardActions = ({ showSuccess }) => {
  return (
    <div className="quick-actions-grid">
      <div 
        className="quick-action-card quick-action-card-deposit"
        onClick={() => showSuccess('Deposit feature coming soon!')}
      >
        <div className="text-4xl mb-4 icon-green">
          <FaDownload className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Deposit Funds</h3>
        <p className="text-sm text-gray-300 mb-4">Add funds to your wallet</p>
      </div>
      <div 
        className="quick-action-card quick-action-card-withdraw"
        onClick={() => showSuccess('Withdraw feature coming soon!')}
      >
        <div className="text-4xl mb-4 icon-red">
          <FaUpload className="w-full h-full" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-3">Withdraw Funds</h3>
        <p className="text-sm text-gray-300 mb-4">Send funds to another address</p>
      </div>
    </div>
  )
}

export default DashboardActions
