import { useWallet } from '../../hooks/useWallet'
import { appKit } from '../../config/walletConnect'

const UserAvatar = () => {
  const { address, chain, formatAddress } = useWallet()

  const openWalletModal = () => {
    try {
      // Open AppKit's default account modal
      appKit?.open?.({ view: 'Account' })
    } catch (error) {
      console.warn('Failed to open wallet modal:', error.message)
    }
  }

  return (
    <div className="relative">
      {/* Avatar Button - Opens AppKit's default account modal */}
      <button
        onClick={openWalletModal}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-700 transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {address?.slice(2, 4).toUpperCase()}
          </span>
        </div>
        <div className="hidden sm:block text-left">
          <div className="text-sm font-medium text-white">
            {formatAddress(address)}
          </div>
          <div className="text-xs text-gray-400">
            {chain?.name || 'Unknown Network'}
          </div>
        </div>
        <svg 
          className="w-4 h-4 text-gray-400" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  )
}

export default UserAvatar
