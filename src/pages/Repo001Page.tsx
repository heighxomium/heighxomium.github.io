import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import AppPreview from '../components/repo001/AppPreview'
import DetailDisclosure from '../components/DetailDisclosure'
import GuideWidget from '../components/repo001/GuideWidget'
import ImageCarousel from '../components/repo001/ImageCarousel'
import SafeImage from '../components/SafeImage'
import { repo001Meta, type PreviewTab } from '../data/repo001'
import { repo001CarouselSlides } from '../data/repo001Carousel'
import { repo001Content, repo001Features } from '../data/repo001Content'
import '../repo001.css'
import '../carousel.css'

const sections = repo001Content.sections
const faqs = [
  { question: 'What is MLBB Plus?', answer: repo001Meta.description },
  {
    question: 'Is MLBB Plus affiliated with Moonton?',
    answer: 'No. MLBB Plus is a fan-made project and is not affiliated with or endorsed by Moonton.',
  },
  {
    question: 'Where can I find the source code?',
    answer: 'Use the View on GitHub button to open the repository and its documentation.',
  },
  {
    question: 'How current is the reference data?',
    answer: `The showcase uses a bundled snapshot aligned to patch ${repo001Meta.patch.version}, rather than live game data.`,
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

      <ImageCarousel slides={repo001CarouselSlides} />

      <section id="features" className="section repo-features">
        <div className="container">
          <p className="overview-tag">Inside the app</p>
          <h2 className="section-title">{sections.featuresTitle}</h2>
          <p className="section-subtitle">{sections.featuresSubtitle}</p>
          <ol className="feature-grid workflow-grid">
            {repo001Features.map((feature, index) => (
              <li key={feature.tab} className="feature-card">
                <SafeImage
                  className="feature-image"
                  src={feature.image}
                  alt={feature.imageAlt}
                  fallbackLabel={feature.title}
                  loading="lazy"
                  decoding="async"
                />
                <span className="feature-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <DetailDisclosure title="What’s included">
                  <ul className="feature-points">
                    {feature.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </DetailDisclosure>
                <button type="button" className="text-button" onClick={() => showPreview(feature.tab)}>
                  {feature.previewLabel} →
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section guide-showcase">
        <div className="container guide-showcase-grid">
          <div>
            <p className="overview-tag">Floating guide overlay</p>
            <h2 className="section-title">{sections.guideTitle}</h2>
            <p className="section-subtitle">{sections.guideSubtitle}</p>
            <ul className="check-list">
              {sections.guidePoints.map((point) => <li key={point}>{point}</li>)}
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
              <h2 className="section-title">{sections.referenceTitle}</h2>
            </div>
            <span className="snapshot-badge">Bundled snapshot · Patch {repo001Meta.patch.version}</span>
          </div>
          <div className="reference-grid">
            <div className="reference-panel">
              <div className="reference-panel-header">
                <h3>{sections.heroPanel.title}</h3><span>{repo001Meta.heroCount} heroes</span>
              </div>
              <p>{sections.heroPanel.description}</p>
              <DetailDisclosure title={`Explore ${sections.heroPanel.title.toLowerCase()}`}>
                <ul className="detail-tab-list">
                  {sections.heroPanel.tabs.map((tab) => (
                    <li key={tab.title}><strong>{tab.title}</strong><span>{tab.description}</span></li>
                  ))}
                </ul>
              </DetailDisclosure>
            </div>
            <div className="reference-panel">
              <div className="reference-panel-header">
                <h3>{sections.itemPanel.title}</h3><span>{repo001Meta.activeItemCount} active items</span>
              </div>
              <p>{sections.itemPanel.description}</p>
              <DetailDisclosure title={`Explore ${sections.itemPanel.title.toLowerCase()}`}>
                <ul className="detail-tab-list">
                  {sections.itemPanel.tabs.map((tab) => (
                    <li key={tab.title}><strong>{tab.title}</strong><span>{tab.description}</span></li>
                  ))}
                </ul>
              </DetailDisclosure>
            </div>
          </div>
          <div className="patch-showcase provenance-panel">
            <div>
              <span className="patch-kicker">{sections.provenanceLabel}</span>
              <h3>Patch {repo001Meta.patch.version}</h3>
              <p>{repo001Meta.patch.title} · {repo001Meta.patch.server} · {repo001Meta.patch.season}</p>
            </div>
            <p className="access-note">{sections.accessNote}</p>
          </div>
        </div>
      </section>

      <section className="section tech-showcase">
        <div className="container tech-grid">
          <div>
            <p className="overview-tag">Under the hood</p>
            <h2 className="section-title">{sections.techTitle}</h2>
            <p className="section-subtitle">{sections.techSubtitle}</p>
          </div>
          <div className="tech-tags" aria-label="Technology stack">
            {sections.techStack.map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </div>
      </section>

      <section className="section faq-showcase" aria-labelledby="repo-faq-title">
        <div className="container faq-container">
          <p className="overview-tag">Good to know</p>
          <h2 id="repo-faq-title" className="section-title">Frequently asked questions</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <DetailDisclosure key={faq.question} title={faq.question}>
                <p>{faq.answer}</p>
              </DetailDisclosure>
            ))}
          </div>
        </div>
      </section>

      <section className="repo-detail-cta">
        <div className="container">
          <div>
            <h2>{sections.ctaTitle}</h2>
            <p>{sections.ctaDescription}</p>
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
      <p className="asset-credit">{sections.assetCredit}</p>
    </>
  )
}
