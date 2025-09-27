import HeroSection from '../sections/HeroSection'
import ContentSection from '../sections/ContentSection'
import BottomSection from '../sections/BottomSection'
import BackToTop from '../common/BackToTop'

const PageLayout = ({
  heroProps = {},
  contentSections = [],
  bottomProps = {},
  children = null
}) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection {...heroProps} />

      {/* Main Content */}
      <main>
        {/* Custom Content Sections */}
        {contentSections.map((section, index) => (
          <ContentSection key={index} {...section} />
        ))}

        {/* Custom Children */}
        {children}
      </main>

      {/* Bottom Section */}
      <BottomSection {...bottomProps} />

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  )
}

export default PageLayout
