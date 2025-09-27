import { Link } from 'react-router-dom'
import { RESPONSIVE_CLASSES } from '../constants/responsive'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className={`${RESPONSIVE_CLASSES.container} text-center`}>
        <div className="mb-8">
          <h1 className="text-8xl font-bold text-gray-600 mb-4">404</h1>
          <h2 className="text-3xl font-bold text-white mb-4">Page Not Found</h2>
          <p className="text-gray-400 text-lg mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            🏠 Go Home
          </Link>
          
          <div className="text-gray-400 text-sm">
            Or try one of these pages:
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/play" className="text-blue-400 hover:text-blue-300 transition-colors">
              🎮 Play
            </Link>
            <Link to="/coinflip" className="text-blue-400 hover:text-blue-300 transition-colors">
              🪙 Coin Flip
            </Link>
            <Link to="/dashboard" className="text-blue-400 hover:text-blue-300 transition-colors">
              📊 Dashboard
            </Link>
            <Link to="/howto" className="text-blue-400 hover:text-blue-300 transition-colors">
              ❓ How To
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
