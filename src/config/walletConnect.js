import { createAppKit } from '@reown/appkit'
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { bsc, bscTestnet } from 'viem/chains'
import { APP_METADATA } from '../constants'

// 1. Get projectId from environment variables - REQUIRED for production
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID

if (!projectId) {
  console.warn('⚠️ VITE_WALLETCONNECT_PROJECT_ID is not set in environment variables')
  console.warn('Please get a free project ID from https://cloud.walletconnect.com')
}

// Use a known working project ID for development (WalletConnect's demo project)
const fallbackProjectId = 'a7f416d3c4b2c8e0f1d4e5b6c7a8b9c0'
const finalProjectId = projectId || fallbackProjectId

console.log('🔗 WalletConnect Configuration:')
console.log('Project ID:', finalProjectId.slice(0, 8) + '...')
console.log('Using fallback:', !projectId)
console.log('⚠️ Coinbase Wallet disabled to prevent metrics errors')

// 2. Set up the networks
const networks = [bscTestnet, bsc]

// 3. Create Wagmi Adapter with minimal connectors
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId: finalProjectId,
  ssr: false
  // Remove all connector configurations to prevent auto-initialization
})

// 4. Create AppKit instance with error handling
let appKit
try {
  appKit = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId: finalProjectId,
  metadata: {
    name: 'Wave Frontend',
    description: 'Wave Frontend - Web3 Application',
    url: 'http://localhost:5173', // Static for now to avoid dynamic issues
    icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  
  // Optimized configuration for mobile and desktop
  themeMode: 'dark',
  themeVariables: {
    '--w3m-font-family': 'Inter, system-ui, sans-serif',
    '--w3m-accent': '#3B82F6',
    '--w3m-border-radius-master': '12px',
    '--w3m-z-index': 1000
  },
  
  features: {
    analytics: false,
    onramp: false,
    swaps: false,
    email: false,
    socials: [],
    history: false,  // Disable transaction history to prevent API errors
    send: false      // Disable send feature to prevent balance API errors
  },
  
  // Minimal wallet list to reduce API calls
  featuredWalletIds: [
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96'  // MetaMask only
  ],
  
  // Minimal settings to reduce API calls
  enableExplorer: false,
  enableNetworkView: true,
  enableAccountView: true,
  
  // Disable features that cause API errors
  allWallets: 'HIDE', // Hide wallet explorer to reduce API calls
  includeWalletIds: [
    'c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96'  // MetaMask only
  ],
  excludeWalletIds: [
    'fd20dc426fb37566d803205b19bbc1d4096b248ac04548e3cfb6b3a38bd033aa',  // Coinbase Wallet
    '4622a2b2d6af1c9844944291e5e7351a6aa24cd7b23099efac1b2fd875da31a0',  // Trust Wallet
    '8a0ee50d1f22f6651afcae7eb4253e52a3310b90af5daef78a8c4929a9bb99d',  // Rainbow Wallet
    '1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369',  // WalletConnect
    'c286eebc742a537cd1d6818363e9dc53b21759a1e8e5d9b263d0c03ec770357',  // Coinbase Wallet (alternative ID)
    '19177a98252e07ddfc9af2083ba8e07ef627cb6103467ffebb3f8f4205fd7927',  // Coinbase Wallet (another ID)
    '1ae92b26df02f0abca6304df07debccd18262fdf5fe82daa81593582dac9a369'   // WalletConnect (duplicate)
  ],
  
  // Additional settings to prevent Coinbase SDK initialization
  enableCoinbaseWallet: false,
  enableWalletConnect: false,
  
  // Force disable all problematic features
  enableOnramp: false,
  enableSwaps: false,
  enableEmail: false,
  enableSocials: false
  })
} catch (error) {
  console.error('❌ Failed to initialize AppKit:', error.message)
  console.warn('⚠️ Some wallet features may not work properly')
  // Create a minimal fallback
  appKit = {
    open: () => console.warn('AppKit not initialized properly'),
    close: () => {},
    getState: () => ({ open: false })
  }
}

// Export wagmi config
export const config = wagmiAdapter.wagmiConfig
export { appKit }
