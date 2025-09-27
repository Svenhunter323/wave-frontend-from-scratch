import { useResponsive } from '../../../hooks/useResponsive'
import Header from './Header'
import Footer from './Footer'

const Layout = ({ children }) => {
  const { getResponsiveClass, isMobile } = useResponsive()
  
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Fixed Header */}
      <Header />
      
      {/* Main Content - with top padding to account for fixed header */}
      <main style={{ paddingTop: isMobile ? '72px' : '96px' }}>
        {children}
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Layout
