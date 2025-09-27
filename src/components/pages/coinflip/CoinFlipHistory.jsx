import React from 'react'
import { FaPlay } from 'react-icons/fa'

const CoinFlipHistory = ({ history }) => {
  return (
    <div className="coinflip-bottom">
      <div className="bottom-section-base">
        <div className="bottom-section-overlay" />
        <div className="bottom-section-content">
          <h2 className="bottom-section-title">Recent Flips</h2>
          <p className="bottom-section-description">Your latest coin flip results</p>

          <div className="history-container">
            {history.length === 0 ? (
              <div className="activity-card">
                <div className="activity-icon">
                  <FaPlay className="w-8 h-8 mx-auto mb-2" />
                </div>
                <div className="activity-text">
                  <p>No flips yet</p>
                  <p>Start playing to see your history here</p>
                </div>
              </div>
            ) : (
              <div className="history-grid">
                {history.slice(0, 5).map((entry) => (
                  <div
                    key={entry.id}
                    className={`history-card ${
                      entry.win ? 'history-card-win' : 'history-card-loss'
                    }`}
                  >
                    <span className="history-emoji">
                      {entry.choice === 'heads' ? '👤' : '🦊'}
                    </span>
                    <div className="history-info">
                      <div className="history-choice">{entry.choice.toUpperCase()}</div>
                      <div className="history-timestamp">{entry.timestamp}</div>
                    </div>
                    <span className={`history-result ${
                      entry.win ? 'history-result-win' : 'history-result-loss'
                    }`}>
                      {entry.win ? 'WIN' : 'LOSS'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoinFlipHistory
