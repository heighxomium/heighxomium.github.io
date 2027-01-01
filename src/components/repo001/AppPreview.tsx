import {
  guideLanes,
  previewTabs,
  repo001Heroes,
  repo001Items,
  repo001Meta,
  type PreviewTab,
} from '../../data/repo001'
import { repo001Content } from '../../data/repo001Content'
import { HeroShowcaseCard, ItemShowcaseCard } from './ShowcaseCards'
import SafeImage from '../SafeImage'

interface AppPreviewProps {
  activeTab: PreviewTab
  onTabChange: (tab: PreviewTab) => void
}

export default function AppPreview({ activeTab, onTabChange }: AppPreviewProps) {
  return (
    <div className="app-preview" id="app-preview">
      <div className="preview-label">
        <span className="status-dot" />
        Interactive app preview
      </div>
      <div className="phone-shell">
        <div className="phone-screen">
          <div className="phone-status-bar" aria-hidden="true">
            <span>9:41</span>
            <span>● ●</span>
          </div>
          <div className="phone-app-header">
            <span className="app-shield" aria-hidden="true">◆</span>
            <strong>{repo001Meta.title}</strong>
            <span className="phone-patch">{repo001Meta.patch.version}</span>
          </div>
          <div className="phone-content">
            {activeTab === 'home' && <HomePreview />}
            {activeTab === 'heroes' && <HeroesPreview />}
            {activeTab === 'items' && <ItemsPreview />}
            {activeTab === 'patch' && <PatchPreview />}
            {activeTab === 'guide' && <GuidePreview />}
          </div>
          <div className="phone-tabs" role="group" aria-label="Preview app sections">
            {previewTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? 'active' : ''}
                aria-pressed={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="preview-caption">Select a tab to explore the main app surfaces.</p>
    </div>
  )
}

function HomePreview() {
  return (
    <div className="phone-home">
      <div className="phone-section-heading">
        <span>EXPLORE</span>
        <h3>{repo001Content.home.title}</h3>
      </div>
      <div className="phone-explore-grid">
        {repo001Content.home.cards.map((card) => (
          <div key={card.label}>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
            <small>{card.description}</small>
          </div>
        ))}
      </div>
      <div className="phone-launch-dock">
        <span>{repo001Content.home.launchContext}</span>
        <span className="phone-launch-button">{repo001Content.home.launchLabel}</span>
      </div>
    </div>
  )
}

function HeroesPreview() {
  return (
    <div className="phone-list-preview">
      <div className="phone-search" aria-hidden="true">{repo001Content.heroesPreview.search}</div>
      <div className="phone-toolbar">
        <span>{repo001Content.heroesPreview.sort}</span>
        <span>{repo001Content.heroesPreview.layout}</span>
      </div>
      <ul className="showcase-card-list phone-card-list">
        {repo001Heroes.slice(0, 2).map((hero) => (
          <HeroShowcaseCard key={hero.id} hero={hero} />
        ))}
      </ul>
    </div>
  )
}

function ItemsPreview() {
  return (
    <div className="phone-list-preview">
      <div className="phone-search" aria-hidden="true">{repo001Content.itemsPreview.search}</div>
      <div className="phone-toolbar">
        <span>{repo001Content.itemsPreview.category}</span>
        <span>{repo001Content.itemsPreview.sort}</span>
      </div>
      <ul className="showcase-card-list phone-card-list">
        {repo001Items.slice(0, 2).map((item) => (
          <ItemShowcaseCard key={item.id} item={item} />
        ))}
      </ul>
    </div>
  )
}

function PatchPreview() {
  return (
    <div className="phone-patch-preview">
      <div className="phone-patch-cover">
        <span>PATCH {repo001Meta.patch.version}</span>
        <h3>{repo001Meta.patch.title}</h3>
        <p>{repo001Meta.patch.server} · {repo001Meta.patch.season}</p>
      </div>
      <ul className="phone-patch-list">
        {repo001Content.patchPreview.items.map((item) => (
          <li key={item.title}><strong>{item.title}</strong><span>{item.description}</span></li>
        ))}
      </ul>
    </div>
  )
}

function GuidePreview() {
  const guide = repo001Content.guide
  return (
    <div className="phone-guide-preview">
      <div className="phone-guide-header">
        <div><span>{guide.roleLabel}</span><strong>{guide.plan}</strong></div>
        <span className="phone-objective">{guide.objective}</span>
      </div>
      <div className="phone-lane-ring">
        {guideLanes.map((lane) => (
          <div key={lane.id}>
            <SafeImage src={lane.image} fallbackLabel={lane.name} alt="" />
            <span>{lane.name}</span>
            <strong>{lane.cooldown}</strong>
          </div>
        ))}
      </div>
      <div className="phone-guide-step"><span>{guide.stepTime}</span><p>{guide.step}</p></div>
    </div>
  )
}
