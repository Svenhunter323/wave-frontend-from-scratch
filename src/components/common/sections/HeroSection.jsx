import { useState, useEffect } from 'react'
import { RESPONSIVE_CLASSES } from '../../constants/responsive'

const HeroSection = ({
  backgroundGif = null,
  logoAnimation = 'bounce',
  title = 'Welcome',
  description = 'Your description here',
  titleColor = 'text-white',
  descriptionColor = 'text-gray-300',
  backgroundColor = 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900',
  height = 'min-h-screen',
  overlay = true,
  overlayOpacity = 'bg-black/30',
  children = null
}) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getAnimationClass = () => {
    switch (logoAnimation) {
      case 'bounce':
        return 'animate-bounce'
      case 'pulse':
        return 'animate-pulse'
      case 'spin':
        return 'animate-spin'
      case 'ping':
        return 'animate-ping'
      case 'float':
        return 'animate-bounce'
      default:
        return 'animate-pulse'
    }
  }

  return (
    <section 
      className={`relative ${height} ${backgroundColor} overflow-hidden`}
      style={backgroundGif ? { backgroundImage: `url(${backgroundGif})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {/* Background Overlay */}
      {overlay && (
        <div className={`absolute inset-0 ${overlayOpacity}`} />
      )}
      
      {/* Content */}
      <div className={`relative z-10 ${RESPONSIVE_CLASSES.container} flex flex-col items-center justify-center ${height}`}>
        {/* Animated Logo */}
        <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className={`w-24 h-24 mx-auto ${getAnimationClass()}`}>
            {children}
          </div>
        </div>

        {/* Title */}
        <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${titleColor} mb-6 text-center transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {title}
        </h1>

        {/* Description */}
        <p className={`text-lg sm:text-xl lg:text-2xl ${descriptionColor} text-center max-w-3xl mx-auto px-4 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {description}
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
