const Logo = () => {
  return (
    <div className="flex items-center">
      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      {/* <h1 className="text-xl font-bold text-white">Wave Frontend</h1>
      <span className="ml-2 px-2 py-1 text-xs bg-blue-600 text-white rounded-full">
        Web3
      </span> */}
    </div>
  )
}

export default Logo
