import { useWallet } from '../../hooks/useWallet'

const WalletInfo = () => {
  const { address, isConnected, balance, formatBalance } = useWallet()

  if (!isConnected) {
    return null
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-8">
      <h3 className="text-lg font-semibold text-white mb-4">Wallet Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-400 mb-1">Address</p>
          <p className="font-mono text-blue-400 break-all">{address}</p>
        </div>
        <div className="p-4 bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-400 mb-1">Balance</p>
          <p className="text-white font-medium">
            {formatBalance(balance)}
          </p>
        </div>
      </div>
    </div>
  )
}

export default WalletInfo
