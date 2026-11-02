import Header from './Header'
import Footer from './Footer'

const Layout = ({ children }) => (
  <div className="site-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">{children}</main>
    <Footer />
  </div>
)

export default Layout
