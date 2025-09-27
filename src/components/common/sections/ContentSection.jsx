import { RESPONSIVE_CLASSES } from '../../constants/responsive'

const ContentSection = ({
  title = null,
  titleColor = 'text-white',
  description = null,
  descriptionColor = 'text-gray-300',
  backgroundColor = 'bg-gray-800',
  padding = 'py-16',
  children = null,
  maxWidth = 'max-w-6xl',
  centered = true
}) => {
  return (
    <section className={`${backgroundColor} ${padding}`}>
      <div className={`${RESPONSIVE_CLASSES.container} ${maxWidth} ${centered ? 'mx-auto' : ''}`}>
        {/* Optional Title */}
        {title && (
          <div className="text-center mb-12">
            <h2 className={`text-3xl sm:text-4xl font-bold ${titleColor} mb-4`}>
              {title}
            </h2>
            {description && (
              <p className={`text-lg ${descriptionColor} max-w-2xl mx-auto`}>
                {description}
              </p>
            )}
          </div>
        )}

        {/* Content */}
        {children}
      </div>
    </section>
  )
}

export default ContentSection
