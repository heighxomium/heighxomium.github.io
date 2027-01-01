import { useEffect } from 'react'
import OrganizationOverview from '../components/OrganizationOverview'
import OrganizationValues from '../components/OrganizationValues'
import RepoGrid from '../components/RepoGrid'

export default function HomePage() {
  useEffect(() => {
    document.title = 'heighxomium'
  }, [])

  return (
    <>
      <OrganizationOverview />
      <RepoGrid />
      <OrganizationValues />
    </>
  )
}
