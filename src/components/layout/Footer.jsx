import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const footerLinks = {
  product: [
    { name: 'Data Collection', path: '/products#data' },
    { name: 'VLA Models', path: '/products#vla' },
    { name: 'Deployment', path: '/products#deployment' },
  ],
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'Research', path: '/research' },
    { name: 'Contact', path: '/contact' },
  ],
  resources: [
    { name: 'Documentation', path: '#' },
    { name: 'API Reference', path: '#' },
    { name: 'Blog', path: '/research' },
  ],
}

const socialLinks = [
  { name: 'GitHub', icon: Github, href: 'https://github.com/ezrobot' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/ezrobot' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/ezrobot' },
  { name: 'Email', icon: Mail, href: 'mailto:contact@ezrobot.ai' },
]

const Footer = () => {
  return (
    <footer className="bg-dark-surface/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                  <rect x="2" y="6" width="28" height="22" rx="4" fill="#0a0f1c"/>
                  <rect x="6" y="10" width="7" height="6" rx="2" fill="#00d4ff"/>
                  <rect x="19" y="10" width="7" height="6" rx="2" fill="#00d4ff"/>
                  <rect x="10" y="20" width="12" height="3" rx="1" fill="#00d4ff"/>
                </svg>
              </div>
              <span className="text-2xl font-heading font-bold">
                <span className="text-primary">EZ</span>
                <span className="text-white">Robot</span>
              </span>
            </Link>
            <p className="mt-4 text-text-secondary text-sm max-w-xs">
              Full-stack embodied AI infrastructure for the next generation of intelligent robots.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-secondary hover:text-primary transition-colors rounded-lg hover:bg-white/5"
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Products</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-text-secondary hover:text-primary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} EZRobot. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-text-muted">
            <Link to="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
