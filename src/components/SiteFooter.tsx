import { organization } from '@/data/organization'
import { repos } from '@/data/repos'
import { FooterColumns } from '@/components/blocks/footer-columns'

export function SiteFooter() {
  const columns = [
    {
      title: 'Explore',
      links: [
        { label: 'Overview', href: '/#overview' },
        { label: 'Repositories', href: '/#repositories' },
        { label: 'Principles', href: '/#principles' },
      ],
    },
    {
      title: 'Projects',
      links: repos.map((repo) => ({
        label: repo.name,
        href: repo.detailsPath ?? repo.url,
        external: !repo.detailsPath,
      })),
    },
  ]

  return (
    <FooterColumns
      brand={organization.name}
      tagline={`${organization.tagline} ${repos.length} public projects.`}
      columns={columns}
      githubUrl="https://github.com/heighxomium"
    />
  )
}
