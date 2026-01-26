import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import Button from '../ui/Button'
import GradientText from '../ui/GradientText'

const CTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6">
            Ready to Build the{' '}
            <GradientText>Future of Robotics</GradientText>?
          </h2>
          <p className="text-lg text-text-secondary mb-10 max-w-2xl mx-auto">
            Join leading robotics companies using EZRobot to accelerate their embodied AI development.
            Get started today with our full-stack infrastructure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Get Started
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Button
              variant="secondary"
              size="lg"
              href="mailto:contact@ezrobot.ai"
            >
              <Mail className="mr-2" size={20} />
              Contact Sales
            </Button>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 pt-12 border-t border-white/5"
          >
            <p className="text-text-muted text-sm mb-6">
              Trusted by innovative robotics teams worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
              {/* Placeholder for partner logos */}
              {['Partner 1', 'Partner 2', 'Partner 3', 'Partner 4'].map((partner, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-lg border border-white/10 text-text-muted text-sm"
                >
                  {partner}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
