import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollManager from './components/layout/ScrollManager'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Eva from './pages/Eva'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Layout>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/eva" element={<Eva />} />
        <Route path="/products" element={<Navigate to="/#platform" replace />} />
        <Route path="/research" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
