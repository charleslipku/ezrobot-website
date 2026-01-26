import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Database, Brain, Rocket, ArrowRight } from 'lucide-react'
import GradientText from '../ui/GradientText'

const services = [
  {
    icon: Database,
    title: 'Data Collection & Synthesis',
    description: 'Efficient and cost-effective systems for collecting real-world robot data and synthesizing training datasets at scale.',
    features: [
      'Automated data collection pipelines',
      'Multi-modal data synthesis',
      'Quality assurance & filtering',
      'Domain randomization tools',
    ],
    link: '/products#data',
  },
  {
    icon: Brain,
    title: 'VLA Models',
    description: 'Customizable Vision-Language-Action models with advanced spatial reasoning capabilities for complex robot tasks.',
    features: [
      'Pre-trained foundation models',
      'Fine-tuning infrastructure',
      'Multi-task learning support',
      'Spatial reasoning modules',
    ],
    link: '/products#vla',
  },
  {
    icon: Rocket,
    title: 'Edge Deployment',
    description: 'Efficient deployment solutions optimized for edge devices like Jetson Thor across various robot platforms.',
    features: [
      'Model optimization & quantization',
      'Real-time inference engine',
      'Multi-embodiment support',
      'OTA update system',
    ],
    link: '/products#deployment',
  },
]

const Services = () => {
  return (
    <section className="py-20 bg-dark-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
            Our <GradientText>Core Services</GradientText>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            End-to-end solutions for every stage of your embodied AI development journey
          </p>
        </motion.div>

        {/* Services */}
        <div className="space-y-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1 }}
              className="gradient-border p-8 md:p-10"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                    <service.icon className="text-dark-navy" size={28} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary mb-6">
                    {service.description}
                  </p>
                  <Link
                    to={service.link}
                    className="inline-flex items-center text-primary hover:text-primary-400 transition-colors font-medium"
                  >
                    Learn more
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
                <div>
                  <ul className="space-y-4">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-text-secondary"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
