/**
 * Format wallet address for display
 * @param {string} address - The wallet address
 * @param {number} startChars - Number of characters to show at start
 * @param {number} endChars - Number of characters to show at end
 * @returns {string} Formatted address
 */
export const formatAddress = (address, startChars = 6, endChars = 4) => {
  if (!address) return ''
  if (address.length <= startChars + endChars) return address
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`
}

/**
 * Format balance for display
 * @param {object} balance - Balance object from wagmi
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted balance
 */
export const formatBalance = (balance, decimals = 4) => {
  if (!balance) return 'Loading...'
  return `${parseFloat(balance.formatted).toFixed(decimals)} ${balance.symbol}`
}

/**
 * Format number with commas
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export const formatNumber = (num) => {
  return new Intl.NumberFormat().format(num)
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, length = 50) => {
  if (!text || text.length <= length) return text
  return `${text.slice(0, length)}...`
}
