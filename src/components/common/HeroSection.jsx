import { RESPONSIVE_CLASSES } from '../../constants/responsive'

const HeroSection = () => {
  return (
    <section id="home" className={`${RESPONSIVE_CLASSES.container} ${RESPONSIVE_CLASSES.sectionPadding}`}>
      <div className="text-center mb-8 sm:mb-12">
        <h2 className={`${RESPONSIVE_CLASSES.heroText} text-white mb-4`}>
          Welcome to Wave Frontend
        </h2>
        <p className={`${RESPONSIVE_CLASSES.bodyText} sm:text-lg text-gray-400 max-w-2xl mx-auto`}>
          A modern Web3 application built with React, Vite, Tailwind CSS, and WalletConnect v2
        </p>
      </div>
    </section>
  )
}

export default HeroSection
