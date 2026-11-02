import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle'

const NotFound = () => {
  usePageTitle('Page Not Found')
  return (
    <section className="container not-found">
      <div className="eyebrow">404 / PAGE NOT FOUND</div>
      <h1>A different<br />way forward.</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="button button-dark">Back to home <ArrowUpRight size={18} /></Link>
    </section>
  )
}

export default NotFound
