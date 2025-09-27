import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useResponsive } from '../../../hooks/useResponsive'
import { NAVIGATION_ITEMS } from '../../../constants'
import { RESPONSIVE_CLASSES } from '../../../constants/responsive'
import Logo from '../Logo'
import Navigation from '../Navigation'
import ModernWalletButton from '../../wallet/ModernWalletButton'
import FallbackWalletButton from '../../wallet/FallbackWalletButton'
import UserAvatar from '../../wallet/UserAvatar'
import ErrorBoundary from '../ErrorBoundary'

const Header = () => {
  const { isConnected } = useAccount()
  const { isMobile, getResponsiveClass } = useResponsive()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm" style={{ 
      backgroundColor: '#05092D',
      borderBottom: '1px solid',
      borderImage: 'linear-gradient(90deg, #020645 0%, #6069FF 29%, #020645 54%, #D118C8 69%, #6069FF 100%) 1'
    }}>
      <div className={RESPONSIVE_CLASSES.container}>
        <div className="flex items-center justify-between" style={{ height: isMobile ? '72px' : '96px' }}>
          {/* Left side - Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Center - Navigation (hidden on mobile) */}
          {!isMobile && (
            <div className="flex-1 flex justify-center">
              <Navigation items={NAVIGATION_ITEMS} />
            </div>
          )}

          {/* Right side - Wallet & Avatar */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {isConnected ? (
              <ErrorBoundary fallback={<div className="text-gray-400 text-sm">Wallet Error</div>}>
                <UserAvatar />
              </ErrorBoundary>
            ) : (
              <ErrorBoundary fallback={<FallbackWalletButton />}>
                <ModernWalletButton />
              </ErrorBoundary>
            )}
            
            {/* Mobile menu button */}
            {isMobile && (
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 transition-colors ml-2"
                aria-label="Toggle mobile menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobile && isMobileMenuOpen && (
          <div className="border-t border-gray-700 py-4">
            <Navigation 
              items={NAVIGATION_ITEMS} 
              isMobile={true}
              onItemClick={() => setIsMobileMenuOpen(false)}
            />
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
