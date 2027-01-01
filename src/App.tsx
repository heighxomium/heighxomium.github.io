import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import RepoGrid from './components/RepoGrid'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <RepoGrid />
      </main>
      <Footer />
    </div>
  )
}
