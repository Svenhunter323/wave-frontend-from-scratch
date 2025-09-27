import { RESPONSIVE_CLASSES } from '../../constants/responsive'
import FeatureCard from '../ui/FeatureCard'

const FeaturesSection = () => {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Fast & Modern",
      description: "Built with Vite for lightning-fast development and optimized builds.",
      color: "blue"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Secure Web3",
      description: "Integrated with WalletConnect v2 for secure wallet connections.",
      color: "green"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
        </svg>
      ),
      title: "Multi-Network",
      description: "Support for BNB Smart Chain Testnet and Mainnet.",
      color: "purple"
    }
  ]

  return (
    <section id="features" className={`${RESPONSIVE_CLASSES.container} ${RESPONSIVE_CLASSES.sectionPadding}`}>
      <div className="text-center mb-8 sm:mb-12">
        <h2 className={`${RESPONSIVE_CLASSES.headingText} sm:text-3xl text-white mb-4`}>Features</h2>
        <p className={`${RESPONSIVE_CLASSES.bodyText} text-gray-400`}>Discover what makes Wave Frontend special</p>
      </div>
      <div className={`${RESPONSIVE_CLASSES.adaptiveGrid}`}>
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  )
}

export default FeaturesSection
