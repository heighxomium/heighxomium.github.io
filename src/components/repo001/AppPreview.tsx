import {
  guideLanes,
  previewTabs,
  repo001Heroes,
  repo001Items,
  repo001Meta,
  type PreviewTab,
} from '../../data/repo001'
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
            <strong>MLBB Plus</strong>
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
        <h3>Explore MLBB Plus</h3>
      </div>
      <div className="phone-explore-grid">
        <div><strong>{repo001Meta.heroCount}</strong><span>Heroes</span><small>Stats, builds & matchups</small></div>
        <div><strong>{repo001Meta.activeItemCount}</strong><span>Items</span><small>Build paths & usage</small></div>
        <div><strong>{repo001Meta.patch.version}</strong><span>Patch</span><small>Notes & highlights</small></div>
        <div><strong>{repo001Meta.knowledgeBaseCount}</strong><span>Knowledge Base</span><small>Plain-language guides</small></div>
      </div>
      <div className="phone-launch-dock">
        <span>Ready — Roam</span>
        <span className="phone-launch-button">Launch Widget</span>
      </div>
    </div>
  )
}

function HeroesPreview() {
  return (
    <div className="phone-list-preview">
      <div className="phone-search" aria-hidden="true">Search heroes by name or role</div>
      <div className="phone-toolbar"><span>Recommended</span><span>Grid / List</span></div>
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
      <div className="phone-search" aria-hidden="true">Search items by name or category</div>
      <div className="phone-toolbar"><span>All categories</span><span>Price</span></div>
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
        <li><strong>Heroes</strong><span>Balance and revamp highlights</span></li>
        <li><strong>Items</strong><span>Equipment and build changes</span></li>
        <li><strong>Battlefield</strong><span>Mechanics and system notes</span></li>
      </ul>
    </div>
  )
}

function GuidePreview() {
  return (
    <div className="phone-guide-preview">
      <div className="phone-guide-header">
        <div><span>ROAM GUIDE</span><strong>Initiator</strong></div>
        <span className="phone-objective">T 02:30</span>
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
      <div className="phone-guide-step"><span>02:00</span><p>Clear the first wave and secure vision.</p></div>
    </div>
  )
}
