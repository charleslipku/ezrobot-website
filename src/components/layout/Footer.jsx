import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import wordmark from '../../assets/images/ezrobot-wordmark.png'

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-top">
      <Link to="/" aria-label="EZRobot home" className="brand">
        <img src={wordmark} alt="EZRobot" width="174" height="52" loading="lazy" />
      </Link>
      <p>Intelligence, put to work.</p>
      <a href="mailto:contact@ezrobot.ai">contact@ezrobot.ai <ArrowUpRight size={16} /></a>
    </div>
    <div className="container footer-bottom">
      <span>© {new Date().getFullYear()} EZRobot</span>
      <div><Link to="/#platform">Platform</Link><Link to="/contact">Contact</Link></div>
    </div>
  </footer>
)

export default Footer
