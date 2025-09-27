import { useState, useEffect } from 'react'
import { BREAKPOINTS, DEVICE_QUERIES } from '../constants/responsive'

export const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768
  })

  const [deviceType, setDeviceType] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    isTouch: false
  })

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      
      setScreenSize({ width, height })
      
      // Update device type based on width
      setDeviceType({
        isMobile: width < BREAKPOINTS.md,
        isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
        isDesktop: width >= BREAKPOINTS.lg,
        isTouch: 'ontouchstart' in window || navigator.maxTouchPoints > 0
      })
    }

    // Set initial values
    handleResize()

    // Add event listener
    window.addEventListener('resize', handleResize)
    
    // Cleanup
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Utility functions
  const isBreakpoint = (breakpoint) => {
    return screenSize.width >= BREAKPOINTS[breakpoint]
  }

  const isBetween = (minBreakpoint, maxBreakpoint) => {
    return screenSize.width >= BREAKPOINTS[minBreakpoint] && 
           screenSize.width < BREAKPOINTS[maxBreakpoint]
  }

  // Get responsive class based on screen size
  const getResponsiveClass = (classes) => {
    if (typeof classes === 'string') return classes
    
    if (deviceType.isMobile && classes.mobile) return classes.mobile
    if (deviceType.isTablet && classes.tablet) return classes.tablet
    if (deviceType.isDesktop && classes.desktop) return classes.desktop
    
    return classes.default || ''
  }

  // Get responsive value based on screen size
  const getResponsiveValue = (values) => {
    if (typeof values !== 'object') return values
    
    if (deviceType.isMobile && values.mobile !== undefined) return values.mobile
    if (deviceType.isTablet && values.tablet !== undefined) return values.tablet
    if (deviceType.isDesktop && values.desktop !== undefined) return values.desktop
    
    return values.default
  }

  return {
    // Screen dimensions
    screenSize,
    
    // Device type booleans
    ...deviceType,
    
    // Breakpoint utilities
    isBreakpoint,
    isBetween,
    
    // Responsive utilities
    getResponsiveClass,
    getResponsiveValue,
    
    // Convenience breakpoint checks
    isSm: isBreakpoint('sm'),
    isMd: isBreakpoint('md'),
    isLg: isBreakpoint('lg'),
    isXl: isBreakpoint('xl'),
    is2Xl: isBreakpoint('2xl')
  }
}
