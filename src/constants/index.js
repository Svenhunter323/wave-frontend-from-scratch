// App metadata
export const APP_METADATA = {
  name: import.meta.env.VITE_APP_NAME || 'Wave Frontend',
  description: import.meta.env.VITE_APP_DESCRIPTION || 'Wave Frontend - Web3 Application',
  url: import.meta.env.VITE_APP_URL || 'https://web3modal.com',
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

// Feature flags
export const FEATURES = {
  analytics: false, // Disabled to prevent Coinbase metrics errors
  debugMode: import.meta.env.VITE_ENABLE_DEBUG_MODE === 'true',
  notifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS !== 'false', // default true
  themeToggle: import.meta.env.VITE_ENABLE_THEME_TOGGLE === 'true',
  mainnet: import.meta.env.VITE_ENABLE_MAINNET !== 'false', // default true
  testnet: import.meta.env.VITE_ENABLE_TESTNET !== 'false' // default true
}

// API Configuration
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000
}

// Social Links
export const SOCIAL_LINKS = {
  twitter: import.meta.env.VITE_TWITTER_URL || 'https://twitter.com',
  discord: import.meta.env.VITE_DISCORD_URL || 'https://discord.com',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com'
}

// Theme Configuration
export const THEME_CONFIG = {
  defaultTheme: import.meta.env.VITE_DEFAULT_THEME || 'dark',
  enableToggle: import.meta.env.VITE_ENABLE_THEME_TOGGLE === 'true'
}

// Navigation menu items
export const NAVIGATION_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: '',
    description: 'Welcome to Wave Frontend'
  },
  {
    id: 'play',
    label: 'Play',
    path: '/play',
    icon: '',
    description: 'Interactive Games'
  },
  {
    id: 'coinflip',
    label: 'Coin Flip',
    path: '/coinflip',
    icon: '',
    description: 'Coin Flipping Game'
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: '',
    description: 'User Dashboard'
  },
  {
    id: 'howto',
    label: 'How To',
    path: '/howto',
    icon: '',
    description: 'How to Use'
  }
]

// Network configurations
export const NETWORK_CONFIG = {
  bscTestnet: {
    id: 97,
    name: 'BNB Smart Chain Testnet',
    network: 'bsc-testnet',
    nativeCurrency: {
      decimals: 18,
      name: 'BNB',
      symbol: 'tBNB',
    },
    rpcUrls: {
      public: { http: ['https://data-seed-prebsc-1-s1.binance.org:8545'] },
      default: { http: ['https://data-seed-prebsc-1-s1.binance.org:8545'] },
    },
    blockExplorers: {
      etherscan: { name: 'BscScan', url: 'https://testnet.bscscan.com' },
      default: { name: 'BscScan', url: 'https://testnet.bscscan.com' },
    },
    contracts: {
      multicall3: {
        address: '0xca11bde05977b3631167028862be2a173976ca11',
        blockCreated: 17422483,
      },
    },
  },
  bsc: {
    id: 56,
    name: 'BNB Smart Chain',
    network: 'bsc',
    nativeCurrency: {
      decimals: 18,
      name: 'BNB',
      symbol: 'BNB',
    },
    rpcUrls: {
      public: { http: ['https://bsc-dataseed1.binance.org'] },
      default: { http: ['https://bsc-dataseed1.binance.org'] },
    },
    blockExplorers: {
      etherscan: { name: 'BscScan', url: 'https://bscscan.com' },
      default: { name: 'BscScan', url: 'https://bscscan.com' },
    },
    contracts: {
      multicall3: {
        address: '0xca11bde05977b3631167028862be2a173976ca11',
        blockCreated: 15921452,
      },
    },
  },
}

// UI Constants
export const HEADER_HEIGHT = 'h-16' // Tailwind class for header height
export const LAYOUT_PADDING = 'px-4 sm:px-6 lg:px-8'
export const MAX_WIDTH = 'max-w-7xl mx-auto'
