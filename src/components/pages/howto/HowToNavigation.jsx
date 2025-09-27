import React from 'react'
import { FaCheckCircle, FaGamepad, FaWallet, FaExclamationTriangle, FaArrowRight } from 'react-icons/fa'

const HowToNavigation = ({ activeSection, setActiveSection }) => {
  const sections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <FaCheckCircle className="w-full h-full" />,
      iconColor: 'icon-green'
    },
    {
      id: 'playing-games',
      title: 'How to Play Games',
      icon: <FaGamepad className="w-full h-full" />,
      iconColor: 'icon-blue'
    },
    {
      id: 'wallet-management',
      title: 'Wallet Management',
      icon: <FaWallet className="w-full h-full" />,
      iconColor: 'icon-purple'
    },
    {
      id: 'troubleshooting',
      title: 'Troubleshooting',
      icon: <FaExclamationTriangle className="w-full h-full" />,
      iconColor: 'icon-red'
    }
  ]

  return (
    <div className="navigation-grid">
      {sections.map((section, index) => (
        <div
          key={section.id}
          className={`navigation-card ${
            activeSection === index ? 'navigation-card-active' : 'navigation-card-inactive'
          }`}
          onClick={() => setActiveSection(index)}
        >
          <div className={`text-4xl mb-4 ${section.iconColor}`}>
            {section.icon}
          </div>
          <h3 className="navigation-title">{section.title}</h3>
          <div className="navigation-hint">
            <span>Click to view</span>
            <FaArrowRight className="navigation-arrow" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default HowToNavigation
