/**
 * Environment variable utilities
 */

/**
 * Get environment variable with type conversion
 * @param {string} key - Environment variable key
 * @param {any} defaultValue - Default value if not found
 * @param {string} type - Type to convert to ('string', 'boolean', 'number')
 * @returns {any} Converted value
 */
export const getEnvVar = (key, defaultValue, type = 'string') => {
  const value = import.meta.env[key]
  
  if (value === undefined) {
    return defaultValue
  }
  
  switch (type) {
    case 'boolean':
      return value === 'true'
    case 'number':
      const num = parseInt(value)
      return isNaN(num) ? defaultValue : num
    case 'float':
      const float = parseFloat(value)
      return isNaN(float) ? defaultValue : float
    default:
      return value
  }
}

/**
 * Check if we're in development mode
 * @returns {boolean}
 */
export const isDev = () => import.meta.env.DEV

/**
 * Check if we're in production mode
 * @returns {boolean}
 */
export const isProd = () => import.meta.env.PROD

/**
 * Get the current mode
 * @returns {string} 'development' or 'production'
 */
export const getMode = () => import.meta.env.MODE

/**
 * Log environment info (only in development)
 */
export const logEnvInfo = () => {
  if (isDev()) {
    console.group('🔧 Environment Configuration')
    console.log('Mode:', getMode())
    console.log('App Name:', import.meta.env.VITE_APP_NAME || 'Wave Frontend')
    console.log('App Version:', import.meta.env.VITE_APP_VERSION || '1.0.0')
    console.log('WalletConnect Project ID:', import.meta.env.VITE_WALLETCONNECT_PROJECT_ID ? '✅ Set' : '⚠️ Using Fallback')
    console.log('Analytics:', '❌ Disabled (prevents API errors)')
    console.log('Debug Mode:', getEnvVar('VITE_ENABLE_DEBUG_MODE', false, 'boolean') ? '✅ Enabled' : '❌ Disabled')
    console.groupEnd()
  }
}

/**
 * Validate required environment variables
 * @param {string[]} requiredVars - Array of required variable names
 * @returns {boolean} True if all required vars are present
 */
export const validateEnvVars = (requiredVars = []) => {
  const missing = requiredVars.filter(varName => !import.meta.env[varName])
  
  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:', missing)
    return false
  }
  
  return true
}
