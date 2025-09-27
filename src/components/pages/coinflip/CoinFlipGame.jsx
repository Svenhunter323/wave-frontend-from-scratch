import React from 'react'

const CoinFlipGame = ({ isConnected, choice, setChoice, isFlipping, result, handleFlip }) => {
  return (
    <div className="game-interface">
      <div className="coin-container">
        <div className={`coin ${isFlipping ? 'flipping' : ''} ${result || ''}`}>
          <div className="side-a">H</div>
          <div className="side-b">T</div>
        </div>
        
        {result && (
          <p className="text-xl text-white font-semibold mb-6">
            Result: <span className="capitalize text-blue-400">{result}</span>
          </p>
        )}
      </div>

      <div className="choice-grid">
        <div
          className={`choice-card ${choice === 'heads' ? 'choice-card-selected' : ''}`}
          onClick={() => setChoice('heads')}
        >
          <div className="choice-card-content">
            <div className="choice-emoji">👤</div>
            <div className="choice-text">Choose Heads</div>
          </div>
        </div>
        <div
          className={`choice-card ${choice === 'tails' ? 'choice-card-selected' : ''}`}
          onClick={() => setChoice('tails')}
        >
          <div className="choice-card-content">
            <div className="choice-emoji">🦊</div>
            <div className="choice-text">Choose Tails</div>
          </div>
        </div>
      </div>

      <div className="text-center mt-6">
        <button
          onClick={handleFlip}
          disabled={isFlipping || !choice || !isConnected}
          className={`flip-button ${
            (isFlipping || !choice || !isConnected) 
              ? 'flip-button-disabled' 
              : 'flip-button-enabled'
          }`}
        >
          {isFlipping ? 'Flipping...' : 'Flip Coin'}
        </button>
      </div>
    </div>
  )
}

export default CoinFlipGame
