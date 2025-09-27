import { RESPONSIVE_CLASSES } from '../../constants/responsive'

const BottomSection = ({
  backgroundGif = null,
  backgroundColor = 'bg-gradient-to-t from-gray-900 via-blue-900 to-purple-900',
  height = 'min-h-[50vh]',
  overlay = true,
  overlayOpacity = 'bg-black/40',
  children = null,
  title = null,
  titleColor = 'text-white',
  description = null,
  descriptionColor = 'text-gray-300'
}) => {
  return (
    <section 
      className={`relative ${height} ${backgroundColor} overflow-hidden`}
      style={backgroundGif ? { backgroundImage: `url(${backgroundGif})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {/* Background Overlay */}
      {overlay && (
        <div className={`absolute inset-0 ${overlayOpacity}`} />
      )}
      
      {/* Content */}
      <div className={`relative z-10 ${RESPONSIVE_CLASSES.container} flex flex-col items-center justify-center ${height}`}>
        {/* Optional Title */}
        {title && (
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${titleColor} mb-6 text-center`}>
            {title}
          </h2>
        )}

        {/* Optional Description */}
        {description && (
          <p className={`text-lg sm:text-xl ${descriptionColor} text-center max-w-2xl mx-auto px-4 mb-8`}>
            {description}
          </p>
        )}

        {/* Custom Content */}
        {children}
      </div>
    </section>
  )
}

export default BottomSection
