import React from 'react'
import { FaWallet, FaGamepad, FaCog } from 'react-icons/fa'

const HowToResources = () => {
  const resources = [
    {
      icon: <FaWallet className="w-full h-full" />,
      title: 'Wallet Issues',
      description: 'Common wallet connection problems and solutions',
      cardClass: 'help-resource-card help-resource-card-wallet',
      iconColor: 'icon-blue'
    },
    {
      icon: <FaGamepad className="w-full h-full" />,
      title: 'Game Help',
      description: 'How to play each game and understand the rules',
      cardClass: 'help-resource-card help-resource-card-game',
      iconColor: 'icon-green'
    },
    {
      icon: <FaCog className="w-full h-full" />,
      title: 'Technical Support',
      description: 'Advanced troubleshooting and technical issues',
      cardClass: 'help-resource-card help-resource-card-tech',
      iconColor: 'icon-purple'
    }
  ]

  return (
    <div className="howto-bottom">
      <div className="bottom-section-base">
        <div className="bottom-section-overlay" />
        <div className="bottom-section-content">
          <h2 className="bottom-section-title">Need More Help?</h2>
          <p className="bottom-section-description">Additional resources and support</p>

          <div className="help-resources-grid">
            {resources.map((resource, index) => (
              <div key={index} className={resource.cardClass}>
                <div className={`text-4xl mb-4 ${resource.iconColor}`}>
                  {resource.icon}
                </div>
                <h3 className="help-resource-title">{resource.title}</h3>
                <p className="help-resource-description">{resource.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HowToResources
