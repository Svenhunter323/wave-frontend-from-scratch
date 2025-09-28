import { useResponsive } from '../../hooks/useResponsive'
import logo from '../../assets/images/logo.png'

const Logo = () => {
  const { isMobile } = useResponsive()
  return (
    <div className="flex items-center">
      <img 
        src={logo} 
        alt="Wave Logo" 
        className={`h-${isMobile ? '12' : '16'} w-auto rounded-lg`}
      />
    </div>
  )
}

export default Logo
