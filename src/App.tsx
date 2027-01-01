import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import Repo001Page from './pages/Repo001Page'
import RepoCdnPage from './pages/RepoCdnPage'
import { repo001Meta } from './data/repo001'
import { repoCdnMeta } from './data/repoCdn'

function ScrollManager() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    const section = new URLSearchParams(search).get('section')
    const frame = window.requestAnimationFrame(() => {
      if (section) {
        document.getElementById(section)?.scrollIntoView()
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, search])

  return null
}

export default function App() {
  return (
    <div className="app">
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path={repo001Meta.detailsPath} element={<Repo001Page />} />
          <Route path={repoCdnMeta.detailsPath} element={<RepoCdnPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
