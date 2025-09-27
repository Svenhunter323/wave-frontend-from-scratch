import { useAccount } from 'wagmi'
import { useNetwork } from '../../hooks/useNetwork'

const ModernWalletButton = () => {
  const { isConnected } = useAccount()
  const { chain } = useNetwork()

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2">
        {/* Network Indicator */}
        <div className="hidden sm:flex items-center px-2 py-1 bg-gray-700 rounded-lg text-xs text-gray-300">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          <span>{chain?.id === 56 ? 'BSC' : 'BSC Testnet'}</span>
        </div>
        
        {/* Use AppKit's default account button component */}
        <appkit-account-button />
      </div>
    )
  }

  // Use AppKit's default connect button component
  return <appkit-connect-button />
}

export default ModernWalletButton
