import { useAccount } from 'wagmi'
import { useNetwork } from '../../hooks/useNetwork'
import { bsc, bscTestnet } from 'viem/chains'
import { FEATURES } from '../../constants'
import { useToast } from '../../hooks/useToast'
import { appKit } from '../../config/walletConnect'

const ModernNetworkSelector = () => {
  const { isConnected } = useAccount()
  const { chain, switchChain, isSwitching, error } = useNetwork()
  const { showSuccess, showError } = useToast()

  // Don't show if both networks are disabled
  if (!FEATURES.testnet && !FEATURES.mainnet) {
    return null
  }

  const handleNetworkSwitch = async (chainId) => {
    if (!isConnected) {
      showError('Please connect your wallet first')
      return
    }
    
    try {
      console.log('ModernNetworkSelector: Switching to chain:', chainId)
      await switchChain({ chainId })
      const networkName = chainId === 56 ? 'BNB Smart Chain' : 'BNB Testnet'
      showSuccess(`Successfully switched to ${networkName}`)
      console.log('ModernNetworkSelector: Network switch completed')
    } catch (error) {
      console.error('ModernNetworkSelector: Network switch failed:', error)
      showError(`Failed to switch network: ${error?.message || 'Unknown error'}`)
    }
  }

  const openNetworkModal = () => {
    try {
      appKit?.open?.({ view: 'Networks' })
    } catch (error) {
      console.warn('Failed to open network modal:', error.message)
    }
  }

  const networks = [
    {
      id: bscTestnet.id,
      name: 'BNB Smart Chain Testnet',
      shortName: 'BSC Testnet',
      enabled: FEATURES.testnet,
      icon: '🔴',
      color: 'bg-yellow-500'
    },
    {
      id: bsc.id,
      name: 'BNB Smart Chain',
      shortName: 'BSC Mainnet',
      enabled: FEATURES.mainnet,
      icon: '🟡',
      color: 'bg-yellow-600'
    }
  ]

  return (
    <div className="bg-gray-800 rounded-lg p-4 sm:p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Network Selection</h3>
        <button
          onClick={openNetworkModal}
          className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
        >
          Open Network Modal
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {networks.filter(network => network.enabled).map((network) => {
          const isActive = chain?.id === network.id
          
          return (
            <button
              key={network.id}
              onClick={() => handleNetworkSwitch(network.id)}
              disabled={!isConnected || isSwitching}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                isActive
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-gray-600 hover:border-gray-500 bg-gray-700/50'
              } ${(!isConnected || isSwitching) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-700'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${network.color} rounded-full flex items-center justify-center`}>
                    <span className="text-white text-sm font-bold">
                      {network.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm sm:text-base">
                      {network.shortName}
                    </div>
                    <div className="text-gray-400 text-xs">
                      Chain ID: {network.id}
                    </div>
                  </div>
                </div>
                {isActive && (
                  <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>

      {!isConnected && (
        <div className="mt-4 p-3 bg-gray-700/50 rounded-lg">
          <p className="text-sm text-gray-400 text-center">
            Connect your wallet to switch networks
          </p>
        </div>
      )}

      {isSwitching && (
        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg">
          <div className="flex items-center justify-center space-x-2 text-blue-400">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="text-sm">Switching network...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-500/10 rounded-lg">
          <p className="text-sm text-red-400 text-center">
            Network switch failed: {error.message}
          </p>
        </div>
      )}

      {chain && (
        <div className="mt-4 p-4 bg-gray-700 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Current Network</p>
              <p className="text-white font-medium">{chain.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Chain ID</p>
              <p className="text-blue-400 font-medium">{chain.id}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ModernNetworkSelector
