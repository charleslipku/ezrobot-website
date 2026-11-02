import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Tag, ExternalLink, CheckCircle } from 'lucide-react'
import research from '../data/research.json'
import Card from '../components/ui/Card'
import GradientText from '../components/ui/GradientText'
import usePageTitle from '../hooks/usePageTitle'
import { submitForm } from '../lib/submitForm'

const categories = ['All', 'Research', 'Technical', 'News', 'Tutorial']

const Research = () => {
  usePageTitle('Research')
  const [activeCategory, setActiveCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribeStatus, setSubscribeStatus] = useState('idle') // idle | loading | done | error

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribeStatus('loading')
    try {
      await submitForm(
        { email, type: 'newsletter' },
        { subject: '[EZRobot Website] Newsletter subscription' }
      )
      setSubscribeStatus('done')
      setEmail('')
    } catch (error) {
      console.error(error)
      setSubscribeStatus('error')
    }
  }

  const filteredPosts = activeCategory === 'All'
    ? research
    : research.filter(post => post.category === activeCategory)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-secondary/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-6">
              <GradientText>Research</GradientText> & Insights
            </h1>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Stay updated with our latest research breakthroughs, technical deep-dives,
              and industry insights in embodied AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary text-dark-navy'
                    : 'bg-dark-surface text-text-secondary hover:text-white hover:bg-dark-surface/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Research Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-text-secondary">No posts found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full flex flex-col group">
                    {/* Image */}
                    {post.image && (
                      <div className="aspect-video rounded-lg overflow-hidden mb-4 -mt-2 -mx-2">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    {/* Category & Date */}
                    <div className="flex items-center gap-4 mb-3">
                      <span className="px-2 py-1 text-xs rounded-full bg-secondary/20 text-secondary">
                        {post.category}
                      </span>
                      <span className="flex items-center text-text-muted text-sm">
                        <Calendar size={14} className="mr-1" />
                        {post.date}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-text-secondary text-sm mb-4 flex-grow">
                      {post.summary}
                    </p>

                    {/* Tags */}
                    {post.tags && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="flex items-center text-xs text-text-muted"
                          >
                            <Tag size={12} className="mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Link */}
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-primary-400 transition-colors text-sm font-medium"
                    >
                      Read more
                      {post.external ? (
                        <ExternalLink className="ml-2" size={16} />
                      ) : (
                        <ArrowRight className="ml-2" size={16} />
                      )}
                    </a>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-dark-surface/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-4">
              Stay Updated
            </h2>
            <p className="text-text-secondary mb-8">
              Subscribe to our newsletter for the latest research updates and industry insights.
            </p>
            {subscribeStatus === 'done' ? (
              <div className="flex items-center justify-center gap-2 text-primary">
                <CheckCircle size={20} />
                <span>Thanks for subscribing!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="flex-grow px-4 py-3 rounded-lg bg-dark-navy border border-white/10 text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  disabled={subscribeStatus === 'loading'}
                  className="px-6 py-3 rounded-lg bg-gradient-primary text-dark-navy font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {subscribeStatus === 'loading' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
            {subscribeStatus === 'error' && (
              <p className="mt-3 text-sm text-red-400">
                Subscription failed. Please try again later.
              </p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Research
