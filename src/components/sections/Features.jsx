import { motion } from 'framer-motion'
import { Database, Brain, Cpu, Zap, Shield, Globe } from 'lucide-react'
import Card from '../ui/Card'
import GradientText from '../ui/GradientText'

const features = [
  {
    icon: Database,
    title: 'Efficient Data Collection',
    description: 'Scalable systems for gathering high-quality training data across diverse robot platforms and environments.',
  },
  {
    icon: Brain,
    title: 'Advanced VLA Models',
    description: 'State-of-the-art Vision-Language-Action models with spatial reasoning for complex manipulation tasks.',
  },
  {
    icon: Cpu,
    title: 'Edge Deployment',
    description: 'Optimized inference on edge devices like Jetson Thor, enabling real-time autonomous operation.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Accelerated training pipelines and optimized model architectures for rapid iteration and deployment.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'End-to-end encryption and compliance with industry standards for secure AI operations.',
  },
  {
    icon: Globe,
    title: 'Cross-Platform',
    description: 'Seamless integration across various robot embodiments and hardware configurations.',
  },
]

const Features = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            Why Choose <GradientText>EZRobot</GradientText>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            We provide the complete stack for building intelligent robots,
            from data to deployment.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/30 transition-shadow">
                <feature.icon className="text-dark-navy" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
