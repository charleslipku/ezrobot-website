import { motion } from 'framer-motion'
import { Database, Brain, Rocket, Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import GradientText from '../components/ui/GradientText'
import usePageTitle from '../hooks/usePageTitle'

const products = [
  {
    id: 'data',
    icon: Database,
    title: 'Data Collection & Synthesis',
    subtitle: 'Build robust training datasets at scale',
    description: 'Our data infrastructure enables efficient collection of real-world robot data and synthesis of diverse training scenarios. Scale your data pipeline without scaling your costs.',
    features: [
      'Automated teleoperation data collection',
      'Multi-camera, multi-sensor data fusion',
      'Synthetic data generation with domain randomization',
      'Quality assurance and automated filtering',
      'Data versioning and management',
      'Privacy-preserving data handling',
    ],
    benefits: [
      { metric: '10x', label: 'Faster data collection' },
      { metric: '50%', label: 'Cost reduction' },
      { metric: '5M+', label: 'Datapoints processed' },
    ],
  },
  {
    id: 'vla',
    icon: Brain,
    title: 'VLA Models',
    subtitle: 'Vision-Language-Action models with spatial intelligence',
    description: 'Our customizable VLA models combine visual understanding, language reasoning, and action generation with advanced spatial awareness for complex manipulation tasks.',
    features: [
      'Pre-trained foundation models for robotics',
      'Fine-tuning on custom tasks and environments',
      'Multi-task learning and transfer capabilities',
      'Spatial reasoning and 3D understanding',
      'Language-conditioned control',
      'Continuous learning and adaptation',
    ],
    benefits: [
      { metric: '95%', label: 'Task success rate' },
      { metric: '100+', label: 'Supported tasks' },
      { metric: '3x', label: 'Generalization improvement' },
    ],
  },
  {
    id: 'deployment',
    icon: Rocket,
    title: 'Edge Deployment',
    subtitle: 'Real-time inference on embedded hardware',
    description: 'Deploy your trained models to edge devices with optimized inference. Support for Jetson Thor and other platforms ensures your robots operate autonomously in the real world.',
    features: [
      'Model optimization and quantization',
      'Real-time inference engine (<50ms latency)',
      'Multi-embodiment support',
      'Over-the-air (OTA) model updates',
      'Performance monitoring and analytics',
      'Fallback and safety systems',
    ],
    benefits: [
      { metric: '<50ms', label: 'Inference latency' },
      { metric: '99.9%', label: 'Uptime' },
      { metric: '50+', label: 'Supported platforms' },
    ],
  },
]

const Products = () => {
  usePageTitle('Products')

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
              Our <GradientText>Products & Services</GradientText>
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              End-to-end infrastructure for building intelligent robots. From data collection
              to edge deployment, we provide everything you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Detail Sections */}
      {products.map((product, index) => (
        <section
          key={product.id}
          id={product.id}
          className={`py-20 scroll-mt-20 ${index % 2 === 1 ? 'bg-dark-surface/30' : ''}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? 'lg:order-2' : ''}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                  <product.icon className="text-dark-navy" size={32} />
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-2">
                  {product.title}
                </h2>
                <p className="text-primary font-medium mb-4">{product.subtitle}</p>
                <p className="text-text-secondary mb-8">{product.description}</p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 flex-shrink-0" size={18} />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/contact">
                  <Button variant="primary">
                    Get Started
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              </motion.div>

              {/* Benefits Cards */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={index % 2 === 1 ? 'lg:order-1' : ''}
              >
                <div className="grid grid-cols-1 gap-4">
                  {product.benefits.map((benefit, benefitIndex) => (
                    <Card key={benefitIndex} className="text-center py-8">
                      <div className="text-4xl font-heading font-bold text-primary mb-2">
                        {benefit.metric}
                      </div>
                      <div className="text-text-secondary">{benefit.label}</div>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">
              Ready to Transform Your Robotics Pipeline?
            </h2>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              Contact us to learn how EZRobot can accelerate your embodied AI development.
            </p>
            <Link to="/contact">
              <Button variant="primary" size="lg">
                Contact Us
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Products
