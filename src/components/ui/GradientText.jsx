const GradientText = ({ children, className = '' }) => {
  return (
    <span className={`bg-gradient-primary bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  )
}

export default GradientText
