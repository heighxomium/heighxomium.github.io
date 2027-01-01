import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import AppPreview from '../components/repo001/AppPreview'
import GuideWidget from '../components/repo001/GuideWidget'
import { repo001Meta, type PreviewTab } from '../data/repo001'
import '../repo001.css'

const features: {
  tab: PreviewTab
  title: string
  description: string
  points: string[]
  previewLabel: string
}[] = [
  {
    tab: 'heroes',
    title: 'Hero explorer',
    description: 'Find the right hero and understand the numbers behind the pick.',
    points: ['Search, filters, sorting and grid/list layouts', 'Win, pick and ban rates with trend context', 'Skills, builds, matchups and Academy data'],
    previewLabel: 'Preview Heroes',
  },
  {
    tab: 'items',
    title: 'Item reference',
    description: 'Go from a shop item to its recipe, usage and hero links.',
    points: ['Category filters and price sorting', 'Build paths and measured build usage', 'Stats, passives and synergy links'],
    previewLabel: 'Preview Items',
  },
  {
    tab: 'patch',
    title: 'Patch notes',
    description: 'Keep the reference library aligned with the current game patch.',
    points: ['Original and Advanced Server views', 'At-a-glance jumps and direct-change spotlights', 'Hero, item, battlefield and system notes'],
    previewLabel: 'Preview Patch',
  },
  {
    tab: 'guide',
    title: 'Floating guide',
    description: 'Keep timely guidance within reach without leaving the game.',
    points: ['Full, Simplified and Mini display modes', 'Objective timers, step plans and spell cooldowns', `Role-aware guides for ${repo001Meta.laneGuideCount} lanes`],
    previewLabel: 'Preview Guide',
  },
]

export default function Repo001Page() {
  const [activePreview, setActivePreview] = useState<PreviewTab>('home')

  useEffect(() => {
    document.title = `${repo001Meta.title} — heighxomium`
  }, [])

  function showPreview(tab: PreviewTab) {
    setActivePreview(tab)
    document.getElementById('app-preview')?.scrollIntoView({ block: 'center' })
  }

  return (
    <>
      <section className="repo-detail-hero">
        <div className="container repo-detail-hero-grid">
          <div className="repo-detail-copy">
            <Link to="/?section=repositories" className="back-link">← All repositories</Link>
            <p className="overview-tag">Repository spotlight</p>
            <h1 className="repo-detail-title">{repo001Meta.title}</h1>
            <p className="repo-detail-description">{repo001Meta.description}</p>
            <div className="repo-detail-actions">
              <a
                className="button button-primary"
                href={repo001Meta.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
              <Link className="button button-secondary" to={`${repo001Meta.detailsPath}?section=features`}>
                Explore features
              </Link>
            </div>
            <dl className="repo-stats">
              <div><dt>Heroes</dt><dd>{repo001Meta.heroCount}</dd></div>
              <div><dt>Active items</dt><dd>{repo001Meta.activeItemCount}</dd></div>
              <div><dt>Lane guides</dt><dd>{repo001Meta.laneGuideCount}</dd></div>
              <div><dt>Patch</dt><dd>{repo001Meta.patch.version}</dd></div>
            </dl>
          </div>
          <AppPreview activeTab={activePreview} onTabChange={setActivePreview} />
        </div>
      </section>

      <section id="features" className="section repo-features">
        <div className="container">
          <p className="overview-tag">Inside the app</p>
          <h2 className="section-title">One companion, connected surfaces</h2>
          <p className="section-subtitle">
            From draft to post-patch adaptation, MLBB Plus keeps reference information and
            timely guidance close at hand.
          </p>
          <ul className="feature-grid">
            {features.map((feature, index) => (
              <li key={feature.tab} className="feature-card">
                <span className="feature-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ul className="feature-points">
                  {feature.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <button type="button" className="text-button" onClick={() => showPreview(feature.tab)}>
                  {feature.previewLabel} →
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section guide-showcase">
        <div className="container guide-showcase-grid">
          <div>
            <p className="overview-tag">Floating guide overlay</p>
            <h2 className="section-title">Guidance without leaving the game</h2>
            <p className="section-subtitle">
              A drag-friendly overlay that adapts to the selected role and playstyle, with
              compact controls that stay out of the way.
            </p>
            <ul className="check-list">
              <li>Objective timers for Turtle and Lord</li>
              <li>Timed step plans and blessing context</li>
              <li>Enemy spell and lane cooldown tracking</li>
              <li>Mini, Simplified and Full display modes</li>
            </ul>
          </div>
          <GuideWidget />
        </div>
      </section>

      <section className="section reference-showcase">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="overview-tag">Reference library</p>
              <h2 className="section-title">Data you can act on</h2>
            </div>
            <span className="snapshot-badge">Bundled snapshot · Patch {repo001Meta.patch.version}</span>
          </div>
          <div className="reference-grid">
            <div className="reference-panel">
              <div className="reference-panel-header">
                <h3>Hero details</h3><span>{repo001Meta.heroCount} heroes</span>
              </div>
              <p>Progressive disclosure keeps the summary clear and the detail on demand.</p>
              <ul className="detail-tab-list">
                <li><strong>Overview</strong><span>Skills, lore, combos and skill priority</span></li>
                <li><strong>Stats</strong><span>Meta standing, measured rates and 7-day trend</span></li>
                <li><strong>Builds</strong><span>Academy builds, spells, emblems and core items</span></li>
                <li><strong>Matchups</strong><span>Good with, counters and countered by</span></li>
              </ul>
            </div>
            <div className="reference-panel">
              <div className="reference-panel-header">
                <h3>Item details</h3><span>{repo001Meta.activeItemCount} active items</span>
              </div>
              <p>Follow an item from its stats and recipe to real hero usage.</p>
              <ul className="detail-tab-list">
                <li><strong>Overview</strong><span>Stats, passive, active and related items</span></li>
                <li><strong>Build</strong><span>Verified recipe paths and component links</span></li>
                <li><strong>Usage</strong><span>Build counts, lanes and measured win rates</span></li>
                <li><strong>Synergy</strong><span>Hero and item relationship links</span></li>
              </ul>
            </div>
          </div>
          <div className="patch-showcase provenance-panel">
            <div>
              <span className="patch-kicker">DATA PROVENANCE</span>
              <h3>Patch {repo001Meta.patch.version}</h3>
              <p>{repo001Meta.patch.title} · {repo001Meta.patch.server} · {repo001Meta.patch.season}</p>
            </div>
            <p className="access-note">
              Showcase data comes from repo.001's bundled catalog and ranking snapshot.
              Dataset content is gated by an approved account. The floating guide uses bundled
              role guides and does not fetch data while running.
            </p>
          </div>
        </div>
      </section>

      <section className="section tech-showcase">
        <div className="container tech-grid">
          <div>
            <p className="overview-tag">Under the hood</p>
            <h2 className="section-title">Built for Android</h2>
            <p className="section-subtitle">
              One Kotlin module with Compose UI, bundled JSON datasets and a foreground overlay service.
            </p>
          </div>
          <div className="tech-tags" aria-label="Technology stack">
            {['Kotlin', 'Jetpack Compose', 'Material 3', 'Navigation Compose', 'Coil', 'Supabase'].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="repo-detail-cta">
        <div className="container">
          <div>
            <h2>Explore the source</h2>
            <p>See the app, datasets, documentation and release workflow on GitHub.</p>
          </div>
          <a
            className="button button-primary"
            href={repo001Meta.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open {repo001Meta.name}
          </a>
        </div>
      </section>
      <p className="asset-credit">
        Fan-made project. Game names and artwork belong to their respective owners.
        MLBB Plus is not affiliated with or endorsed by Moonton.
      </p>
    </>
  )
}
