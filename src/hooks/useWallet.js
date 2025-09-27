import { useAccount, useDisconnect, useBalance } from 'wagmi'

export const useWallet = () => {
  const { address, isConnected, chain } = useAccount()
  const { disconnect } = useDisconnect()
  const { data: balance, isLoading: balanceLoading } = useBalance({ 
    address,
    enabled: !!address 
  })

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatBalance = (balance) => {
    if (!balance) return 'Loading...'
    return `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
  }

  return {
    address,
    isConnected,
    chain,
    balance,
    balanceLoading,
    disconnect,
    formatAddress,
    formatBalance
  }
}
