import React from 'react'
import { FaHistory } from 'react-icons/fa'

const DashboardActivity = () => {
  return (
    <div className="dashboard-bottom">
      <div className="bottom-section-base">
        <div className="bottom-section-overlay" />
        <div className="bottom-section-content">
          <h2 className="bottom-section-title">Recent Activity</h2>
          <p className="bottom-section-description">Your latest transactions and activities</p>

          <div className="activity-container">
            <div className="activity-card">
              <div className="activity-icon">
                <FaHistory className="w-8 h-8 mx-auto mb-2" />
              </div>
              <div className="activity-text">
                <p>No Recent Activity</p>
                <p>Your transaction history will appear here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardActivity
