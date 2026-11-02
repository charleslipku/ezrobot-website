import { motion } from 'framer-motion'
import { Target, Eye, Users, Linkedin, Twitter } from 'lucide-react'
import Card from '../components/ui/Card'
import GradientText from '../components/ui/GradientText'
import usePageTitle from '../hooks/usePageTitle'

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To democratize embodied AI by providing accessible, powerful infrastructure that enables any team to build intelligent robots.',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'A future where intelligent robots work alongside humans, enhancing productivity and quality of life across every industry.',
  },
]

const team = [
  {
    name: 'Team Member',
    role: 'Co-Founder & CEO',
    image: null,
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Team Member',
    role: 'Co-Founder & CTO',
    image: null,
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Team Member',
    role: 'Head of Research',
    image: null,
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Team Member',
    role: 'Head of Engineering',
    image: null,
    linkedin: '#',
    twitter: '#',
  },
]

const milestones = [
  { year: '2023', event: 'Company founded with seed funding' },
  { year: '2024', event: 'Launched VLA model platform' },
  { year: '2024', event: 'Partnership with major robotics companies' },
  { year: '2025', event: 'Expanded edge deployment capabilities' },
]

const About = () => {
  usePageTitle('About')

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
              About <GradientText>EZRobot</GradientText>
            </h1>
            <p className="text-lg text-text-secondary">
              We're building the infrastructure layer for embodied AI, making it easy for
              teams of any size to develop and deploy intelligent robots.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full gradient-border">
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                    <value.icon className="text-dark-navy" size={28} />
                  </div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">
                    Our {value.title}
                  </h2>
                  <p className="text-text-secondary text-lg">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-heading font-bold mb-8">Our Story</h2>
            <div className="text-text-secondary space-y-4 text-left">
              <p>
                EZRobot was founded with a simple observation: building intelligent robots
                shouldn't require massive teams and unlimited resources. The gap between
                cutting-edge AI research and practical robot deployment was too wide.
              </p>
              <p>
                Our founders, with backgrounds in robotics research and AI infrastructure,
                set out to create the tools they wished existed. The result is a comprehensive
                platform that handles everything from data collection to edge deployment.
              </p>
              <p>
                Today, we work with robotics teams around the world, from startups building
                their first prototype to enterprises scaling their operations. Our mission
                remains the same: make embodied AI accessible to everyone.
              </p>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 max-w-2xl mx-auto"
          >
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-secondary" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start pl-12 relative">
                    <div className="absolute left-2 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/30" />
                    <div>
                      <span className="text-primary font-semibold">{milestone.year}</span>
                      <p className="text-text-secondary">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-heading font-bold mb-4">
              Meet the <GradientText>Team</GradientText>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Our team combines deep expertise in robotics, machine learning, and
              infrastructure engineering.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center group">
                  {/* Avatar Placeholder */}
                  <div className="w-24 h-24 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                    <Users className="text-dark-navy" size={40} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4">{member.role}</p>
                  <div className="flex justify-center gap-3">
                    <a
                      href={member.linkedin}
                      className="p-2 text-text-muted hover:text-primary transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={member.twitter}
                      className="p-2 text-text-muted hover:text-primary transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter size={18} />
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-16 bg-dark-surface/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-heading font-bold mb-4">Join Our Team</h2>
            <p className="text-text-secondary mb-8">
              We're always looking for talented individuals passionate about robotics and AI.
              Check out our open positions.
            </p>
            <a
              href="mailto:careers@ezrobot.ai"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-primary text-dark-navy font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              View Open Positions
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
