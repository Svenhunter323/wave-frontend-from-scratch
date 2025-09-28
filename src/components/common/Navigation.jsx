import { NavLink, useLocation } from 'react-router-dom'
import { useResponsive } from '../../hooks/useResponsive'
import { useRef, useEffect, useState } from 'react'

const Navigation = ({ items, isMobile = false, onItemClick }) => {
  const { isMobile: responsiveMobile } = useResponsive()
  const location = useLocation()
  const navRef = useRef(null)
  const [indicatorStyle, setIndicatorStyle] = useState({})

  const navClasses = isMobile || responsiveMobile
    ? 'flex flex-col space-y-2'
    : 'flex items-center relative'

  const linkClasses = ({ isActive }) => {
    const baseClasses = isMobile || responsiveMobile
      ? 'block px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300'
      : 'relative px-8 py-3 text-sm font-medium transition-all duration-300 flex-1 text-center'
    
    return `${baseClasses} ${
      isActive
        ? 'text-white'
        : 'text-gray-300 hover:text-white'
    }`
  }

  // Find the active item index for desktop animation
  const activeIndex = items.findIndex(item => location.pathname === item.path)

  // Update indicator position when activeIndex changes
  useEffect(() => {
    if (!isMobile && !responsiveMobile && navRef.current && activeIndex >= 0) {
      const navElement = navRef.current
      const menuItems = navElement.querySelectorAll('a')
      const activeItem = menuItems[activeIndex]
      
      if (activeItem) {
        const navRect = navElement.getBoundingClientRect()
        const itemRect = activeItem.getBoundingClientRect()
        
        setIndicatorStyle({
          left: `${itemRect.left - navRect.left}px`,
          width: `${itemRect.width}px`,
          height: '100%',
          backgroundColor: 'rgba(59, 130, 246, 0.3)',
          borderRadius: '8px',
          position: 'absolute',
          top: '0',
          transition: 'all 0.5s ease-in-out',
          zIndex: 0
        })
      }
    }
  }, [activeIndex, isMobile, responsiveMobile])

  return (
    <nav ref={navRef} className={navClasses}>
      {/* Desktop: Animated background indicator */}
      {!isMobile && !responsiveMobile && (
        <div style={indicatorStyle} />
      )}
      
      {items.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          className={linkClasses}
          onClick={onItemClick}
          style={{ zIndex: 1 }}
        >
          <div className="flex items-center justify-center">
            {item.icon && <span className="mr-2">{item.icon}</span>}
            <span>{item.label}</span>
          </div>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navigation
