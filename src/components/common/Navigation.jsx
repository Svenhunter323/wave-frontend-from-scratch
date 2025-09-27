import { NavLink } from 'react-router-dom'
import { useResponsive } from '../../hooks/useResponsive'

const Navigation = ({ items, isMobile = false, onItemClick }) => {
  const { isMobile: responsiveMobile } = useResponsive()

  const navClasses = isMobile || responsiveMobile
    ? 'flex flex-col space-y-2'
    : 'flex items-center space-x-8'

  const linkClasses = ({ isActive }) => {
    const baseClasses = isMobile || responsiveMobile
      ? 'block px-4 py-2 rounded-lg text-sm font-medium transition-colors'
      : 'px-3 py-2 rounded-lg text-sm font-medium transition-colors'
    
    return `${baseClasses} ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-300 hover:text-white hover:bg-gray-700'
    }`
  }

  return (
    <nav className={navClasses}>
      {items.map((item) => (
        <NavLink
          key={item.id}
          to={item.path}
          className={linkClasses}
          onClick={onItemClick}
        >
          <div className="flex items-center">
            {item.icon && <span className="mr-2">{item.icon}</span>}
            <span>{item.label}</span>
          </div>
        </NavLink>
      ))}
    </nav>
  )
}

export default Navigation
