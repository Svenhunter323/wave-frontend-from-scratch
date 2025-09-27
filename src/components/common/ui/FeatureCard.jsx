import { RESPONSIVE_CLASSES } from '../../constants/responsive'

const FeatureCard = ({ icon, title, description, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
    red: 'bg-red-600',
    yellow: 'bg-yellow-600',
    indigo: 'bg-indigo-600'
  }

  return (
    <div className={`bg-gray-800 rounded-lg ${RESPONSIVE_CLASSES.cardPadding} hover:bg-gray-750 transition-colors`}>
      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center mb-3 sm:mb-4`}>
        {icon}
      </div>
      <h3 className={`${RESPONSIVE_CLASSES.headingText} font-semibold text-white mb-2`}>{title}</h3>
      <p className={`${RESPONSIVE_CLASSES.bodyText} text-gray-400 leading-relaxed`}>{description}</p>
    </div>
  )
}

export default FeatureCard
