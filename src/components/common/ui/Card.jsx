import { useState } from 'react'

const Card = ({
  title = null,
  description = null,
  icon = null,
  backgroundColor = 'bg-gray-800',
  borderColor = 'border-gray-700',
  hoverEffect = true,
  onClick = null,
  children = null,
  className = '',
  iconColor = 'text-blue-400',
  titleColor = 'text-white',
  descriptionColor = 'text-gray-300'
}) => {
  const [isHovered, setIsHovered] = useState(false)

  const cardClasses = `
    ${backgroundColor} 
    border ${borderColor} 
    rounded-xl 
    p-6 
    transition-all 
    duration-300 
    ${hoverEffect ? 'hover:shadow-lg hover:scale-105' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `.trim()

  return (
    <div
      className={cardClasses}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Icon */}
      {icon && (
        <div className={`text-4xl mb-4 ${iconColor} ${isHovered && hoverEffect ? 'scale-110' : ''} transition-transform duration-300`}>
          {icon}
        </div>
      )}

      {/* Title */}
      {title && (
        <h3 className={`text-xl font-semibold ${titleColor} mb-3`}>
          {title}
        </h3>
      )}

      {/* Description */}
      {description && (
        <p className={`text-sm ${descriptionColor} mb-4`}>
          {description}
        </p>
      )}

      {/* Custom Content */}
      {children}
    </div>
  )
}

export default Card
