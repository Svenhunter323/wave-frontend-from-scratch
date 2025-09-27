import { MAX_WIDTH, LAYOUT_PADDING } from '../../../constants'

const Footer = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700 mt-16">
      <div className={`${MAX_WIDTH} ${LAYOUT_PADDING} py-8`}>
        <div className="text-center text-gray-400">
          <p>&copy; 2024 Wave Frontend. Built with React, Vite, Tailwind CSS, and WalletConnect v2.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
