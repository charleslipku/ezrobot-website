import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scrolls to the top on route change, or to the element matching the URL hash
// (e.g. /products#vla). Retries briefly so it works when the target renders late.
const ScrollManager = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let attempts = 0
    let timer

    const scrollToTarget = () => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (attempts < 10) {
        attempts += 1
        timer = setTimeout(scrollToTarget, 50)
      }
    }

    scrollToTarget()
    return () => clearTimeout(timer)
  }, [pathname, hash])

  return null
}

export default ScrollManager
