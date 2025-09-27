// Responsive breakpoints (matching Tailwind CSS)
export const BREAKPOINTS = {
  sm: 640,   // Small devices (landscape phones)
  md: 768,   // Medium devices (tablets)
  lg: 1024,  // Large devices (laptops)
  xl: 1280,  // Extra large devices (large laptops)
  '2xl': 1536 // 2X Extra large devices (large desktops)
}

// Responsive layout constants
export const RESPONSIVE_LAYOUT = {
  // Container max widths for different screens
  container: {
    sm: 'max-w-full px-4',
    md: 'max-w-3xl px-6',
    lg: 'max-w-5xl px-8',
    xl: 'max-w-7xl px-8',
    '2xl': 'max-w-7xl px-8'
  },
  
  // Header heights for different screens
  header: {
    mobile: 'h-14',      // 56px - compact for mobile
    desktop: 'h-16'      // 64px - standard for desktop
  },
  
  // Padding/spacing for different screens
  spacing: {
    section: {
      mobile: 'py-8',     // Less padding on mobile
      desktop: 'py-12'    // More padding on desktop
    },
    container: {
      mobile: 'px-4',     // Minimal side padding on mobile
      tablet: 'px-6',     // Medium padding on tablets
      desktop: 'px-8'     // Standard padding on desktop
    }
  },
  
  // Grid systems for different screens
  grid: {
    features: {
      mobile: 'grid-cols-1',        // 1 column on mobile
      tablet: 'grid-cols-2',        // 2 columns on tablets
      desktop: 'grid-cols-3'        // 3 columns on desktop
    },
    cards: {
      mobile: 'grid-cols-1',        // 1 column on mobile
      tablet: 'grid-cols-2',        // 2 columns on tablets
      desktop: 'grid-cols-3',       // 3 columns on desktop
      wide: 'grid-cols-4'           // 4 columns on wide screens
    }
  },
  
  // Text sizes for different screens
  typography: {
    hero: {
      mobile: 'text-2xl',          // Smaller hero text on mobile
      tablet: 'text-3xl',          // Medium hero text on tablets
      desktop: 'text-4xl'          // Large hero text on desktop
    },
    heading: {
      mobile: 'text-lg',           // Smaller headings on mobile
      tablet: 'text-xl',           // Medium headings on tablets
      desktop: 'text-2xl'          // Large headings on desktop
    },
    body: {
      mobile: 'text-sm',           // Smaller body text on mobile
      tablet: 'text-base',         // Standard body text on tablets
      desktop: 'text-base'         // Standard body text on desktop
    }
  },
  
  // Modal/Dialog positioning
  modal: {
    mobile: {
      position: 'fixed inset-4 top-16',
      size: 'w-auto h-auto max-h-[85vh]'
    },
    desktop: {
      position: 'fixed top-20 right-4',
      size: 'w-96 max-h-[85vh]'
    }
  },
  
  // Navigation styles
  navigation: {
    mobile: {
      menu: 'hidden', // Hidden by default, shown via toggle
      menuOpen: 'block absolute top-full left-0 right-0 bg-gray-800 border-t border-gray-700',
      item: 'block px-4 py-3 text-base'
    },
    desktop: {
      menu: 'flex space-x-8',
      item: 'px-3 py-2 text-sm'
    }
  }
}

// Responsive utility classes
export const RESPONSIVE_CLASSES = {
  // Container classes that adapt to screen size
  container: 'w-full mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl',
  
  // Section padding that adapts
  sectionPadding: 'py-8 sm:py-12 lg:py-16',
  
  // Grid that adapts from 1 to 2 to 3 columns
  adaptiveGrid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
  
  // Text that scales with screen size
  heroText: 'text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold',
  headingText: 'text-lg sm:text-xl lg:text-2xl font-semibold',
  bodyText: 'text-sm sm:text-base',
  
  // Spacing that adapts
  cardPadding: 'p-4 sm:p-6',
  buttonPadding: 'px-4 py-2 sm:px-6 sm:py-3',
  
  // Flex layouts that adapt
  headerLayout: 'flex items-center justify-between',
  cardLayout: 'flex flex-col sm:flex-row items-start sm:items-center',
  
  // Modal positioning
  modalDesktop: 'fixed top-20 right-4 w-96 max-h-[85vh]',
  modalMobile: 'fixed inset-4 top-16 max-h-[85vh]'
}

// Device detection utilities (for use in components)
export const DEVICE_QUERIES = {
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px)',
  touch: '(hover: none) and (pointer: coarse)'
}
