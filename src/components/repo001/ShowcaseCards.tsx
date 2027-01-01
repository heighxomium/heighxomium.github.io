import type { ShowcaseHero, ShowcaseItem } from '../../data/repo001'
import SafeImage from '../SafeImage'

export function HeroShowcaseCard({ hero }: { hero: ShowcaseHero }) {
  return (
    <li className="showcase-hero-card">
      <SafeImage src={hero.image} fallbackLabel={hero.name} alt={`${hero.name} portrait`} loading="lazy" />
      <div className="showcase-card-body">
        <div className="showcase-card-title">
          <strong>{hero.name}</strong>
          <span className="tier-badge">{hero.tier}</span>
        </div>
        <span className="showcase-card-meta">
          {hero.role} · {hero.lane}
        </span>
        <div className="showcase-rate-row">
          <span>WR</span>
          <strong>{hero.winRate}</strong>
          <span>PICK {hero.pickRate}</span>
        </div>
      </div>
    </li>
  )
}

export function ItemShowcaseCard({ item }: { item: ShowcaseItem }) {
  return (
    <li className="showcase-item-card">
      <SafeImage src={item.image} fallbackLabel={item.name} alt={`${item.name} item icon`} loading="lazy" />
      <div className="showcase-card-body">
        <strong>{item.name}</strong>
        <span className="showcase-card-meta">{item.category}</span>
        <span className="item-price">{item.price.toLocaleString('en-US')} gold</span>
      </div>
    </li>
  )
}
