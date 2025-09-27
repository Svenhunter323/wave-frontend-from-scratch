import React from 'react'
import { FaCheckCircle, FaGamepad, FaWallet, FaExclamationTriangle } from 'react-icons/fa'

const HowToContent = ({ activeSection }) => {
  const sections = [
    {
      title: 'Getting Started',
      icon: <FaCheckCircle className="w-full h-full" />,
      iconColor: 'icon-green',
      content: [
        'Connect Your Wallet: Click the "Connect Wallet" button in the header to link your MetaMask, Trust Wallet, or other supported wallet.',
        'Switch Networks: Use the network selector on the Home page or in your wallet dialog to switch between BNB Smart Chain Mainnet and Testnet.',
        'Fund Your Wallet: Ensure you have BNB (or tBNB for testnet) in your wallet to cover transaction fees and play games.'
      ]
    },
    {
      title: 'How to Play Games',
      icon: <FaGamepad className="w-full h-full" />,
      iconColor: 'icon-blue',
      content: [
        'Navigate to "Play": Select the "Play" option from the navigation menu.',
        'Choose a Game: Click on a game card (e.g., "Coin Flip") to start playing.',
        'Follow Game Instructions: Each game will have specific instructions. For Coin Flip, simply choose Heads or Tails and click "Flip Coin".',
        'Confirm Transactions: Your wallet will prompt you to confirm transactions for game actions.'
      ]
    },
    {
      title: 'Wallet Management',
      icon: <FaWallet className="w-full h-full" />,
      iconColor: 'icon-purple',
      content: [
        'View Account: Click on your wallet address/avatar in the header to open the AppKit account modal. Here you can see your balance, network, and recent activity.',
        'Disconnect: You can disconnect your wallet from the account modal.',
        'Switch Networks: The account modal also allows you to switch between available networks.'
      ]
    },
    {
      title: 'Troubleshooting',
      icon: <FaExclamationTriangle className="w-full h-full" />,
      iconColor: 'icon-red',
      content: [
        'Refresh Page: A simple refresh can often resolve temporary glitches.',
        'Check Wallet Connection: Ensure your wallet is properly connected and on the correct network.',
        'Clear Browser Cache: Sometimes old data can cause conflicts.',
        'Check Console for Errors: Open your browser\'s developer console (F12) and look for red error messages.',
        'Contact Support: If issues persist, reach out to our support team.'
      ]
    }
  ]

  const currentSection = sections[activeSection]

  return (
    <div className="content-container">
      <div className="content-card">
        <div className={`text-4xl mb-4 ${currentSection.iconColor}`}>
          {currentSection.icon}
        </div>
        <h3 className="content-title">{currentSection.title}</h3>
        <div className="content-steps">
          {currentSection.content.map((item, index) => (
            <div key={index} className="content-step">
              <div className="step-number">
                <span className="step-number-text">{index + 1}</span>
              </div>
              <p className="step-text">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HowToContent
