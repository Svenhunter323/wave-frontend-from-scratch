import { useAccount, useConnect } from 'wagmi'
import { useResponsive } from '../../hooks/useResponsive'

const FallbackWalletButton = () => {
  const { isConnected, address } = useAccount()
  const { connect, connectors } = useConnect()
  const { isMobile } = useResponsive()

  const formatAddress = (address) => {
    if (!address) return ''
    return isMobile 
      ? `${address.slice(0, 4)}...${address.slice(-2)}`
      : `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const handleConnect = () => {
    // Try to connect with the first available connector (usually MetaMask)
    const connector = connectors.find(c => c.name.toLowerCase().includes('metamask')) || connectors[0]
    if (connector) {
      connect({ connector })
    }
  }

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2 px-3 py-2 bg-gray-700 rounded-lg">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-medium">
              {address?.slice(2, 4).toUpperCase()}
            </span>
          </div>
          <span className="text-sm font-medium text-white hidden sm:block">
            {formatAddress(address)}
          </span>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={handleConnect}
      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
      <span className="hidden sm:inline">Connect Wallet</span>
      <span className="sm:hidden">Connect</span>
    </button>
  )
}

export default FallbackWalletButton
