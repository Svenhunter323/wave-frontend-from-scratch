import { useState, useEffect } from 'react'
import { useAccount, useSwitchChain } from 'wagmi'
import { bsc, bscTestnet } from 'viem/chains'

export const useNetwork = () => {
  const { chain } = useAccount()
  const { switchChain, isPending, error } = useSwitchChain()
  const [currentNetwork, setCurrentNetwork] = useState('testnet')

  useEffect(() => {
    if (chain) {
      setCurrentNetwork(chain.id === 56 ? 'mainnet' : 'testnet')
    }
  }, [chain])

  // Main network switching function - accepts chainId directly
  const switchToChain = async (chainId) => {
    try {
      console.log('Switching to chain:', chainId)
      await switchChain({ chainId })
      console.log('Network switch successful')
    } catch (error) {
      console.error('Failed to switch network:', error)
      throw error
    }
  }

  // Legacy function for network type switching
  const handleNetworkSwitch = async (networkType) => {
    try {
      const targetChain = networkType === 'mainnet' ? bsc : bscTestnet
      await switchToChain(targetChain.id)
      setCurrentNetwork(networkType)
    } catch (error) {
      console.error('Failed to switch network:', error)
      throw error
    }
  }

  // Wrapper for components expecting { chainId } object
  const switchChainWrapper = async ({ chainId }) => {
    return switchToChain(chainId)
  }

  const getNetworkInfo = () => {
    if (!chain) return null
    
    return {
      id: chain.id,
      name: chain.name,
      isTestnet: chain.id !== 56,
      blockExplorer: chain.blockExplorers?.default?.url || 'https://bscscan.com'
    }
  }

  return {
    currentNetwork,
    chain,
    networkInfo: getNetworkInfo(),
    switchNetwork: handleNetworkSwitch,
    switchChain: switchChainWrapper,
    isSwitching: isPending,
    error
  }
}
