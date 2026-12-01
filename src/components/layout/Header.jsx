import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import wordmark from '../../assets/images/ezrobot-wordmark.png'

const Header = () => {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname, hash])
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-toggle')?.focus()
      }
    }
    if (open) window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="EZRobot home" className="brand">
          <img src={wordmark} alt="EZRobot" width="174" height="52" />
        </Link>
        <button id="menu-toggle" className="menu-toggle" type="button"
          aria-expanded={open} aria-controls="site-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="site-navigation" aria-label="Main navigation" className={`navigation ${open ? 'is-open' : ''}`}>
          <Link to="/#delivery" onClick={() => setOpen(false)}>Hardware + API</Link>
          <Link to="/#self-evolving" onClick={() => setOpen(false)}>Self-evolving</Link>
          <Link to="/#demonstration" onClick={() => setOpen(false)}>In action</Link>
          <Link to="/eva" onClick={() => setOpen(false)} aria-current={pathname === '/eva' ? 'page' : undefined}>Try EVA</Link>
          <Link to="/contact" className="nav-cta" aria-current={pathname === '/contact' ? 'page' : undefined}>
            Discuss a pilot <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
