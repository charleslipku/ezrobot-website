import { motion } from 'framer-motion'

const Card = ({
  children,
  className = '',
  hover = true,
  gradient = false,
  ...props
}) => {
  const baseStyles = 'bg-dark-surface/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5'

  const hoverStyles = hover
    ? 'transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10'
    : ''

  const gradientStyles = gradient ? 'gradient-border' : ''

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card
