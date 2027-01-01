import Header from './components/Header'
import OrganizationOverview from './components/OrganizationOverview'
import RepoGrid from './components/RepoGrid'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <OrganizationOverview />
        <RepoGrid />
      </main>
      <Footer />
    </div>
  )
}
