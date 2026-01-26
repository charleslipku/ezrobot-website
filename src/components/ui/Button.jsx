import { forwardRef } from 'react'
import { motion } from 'framer-motion'

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50'

  const variants = {
    primary: 'bg-gradient-primary text-dark-navy hover:shadow-lg hover:shadow-primary/30 hover:scale-105',
    secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20',
    ghost: 'bg-transparent text-text-secondary hover:text-primary hover:bg-white/5',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  const MotionComponent = href ? motion.a : motion.button

  return (
    <MotionComponent
      ref={ref}
      href={href}
      className={combinedClassName}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </MotionComponent>
  )
})

Button.displayName = 'Button'

export default Button
