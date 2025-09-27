const Grid = ({
  children,
  columns = 3,
  gap = 'gap-6',
  className = '',
  responsive = true
}) => {
  const getGridClasses = () => {
    if (!responsive) {
      return `grid grid-cols-${columns} ${gap} ${className}`
    }

    // Responsive grid classes
    const responsiveClasses = {
      1: 'grid-cols-1',
      2: 'grid-cols-1 sm:grid-cols-2',
      3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
      6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
    }

    return `grid ${responsiveClasses[columns] || responsiveClasses[3]} ${gap} ${className}`
  }

  return (
    <div className={getGridClasses()}>
      {children}
    </div>
  )
}

export default Grid
