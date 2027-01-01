import { repo001Meta } from './repo001Meta'
import type { PreviewTab } from './repo001'

export interface Repo001Feature {
  tab: PreviewTab
  title: string
  description: string
  points: string[]
  previewLabel: string
  image: string
  imageAlt: string
}

export const repo001Features: Repo001Feature[] = [
  {
    tab: 'heroes',
    title: 'Hero explorer',
    description: 'Find the right hero and understand the numbers behind the pick.',
    points: ['Search, filters, sorting and grid/list layouts', 'Win, pick and ban rates with trend context', 'Skills, builds, matchups and Academy data'],
    previewLabel: 'Preview Heroes',
    image: 'repo-001/carousel/heroes.jpg',
    imageAlt: 'Hero Explorer screenshot showing hero portraits, tiers, builds, and matchups',
  },
  {
    tab: 'items',
    title: 'Item reference',
    description: 'Go from a shop item to its recipe, usage and hero links.',
    points: ['Category filters and price sorting', 'Build paths and measured build usage', 'Stats, passives and synergy links'],
    previewLabel: 'Preview Items',
    image: 'repo-001/carousel/items.jpg',
    imageAlt: 'Item Explorer screenshot showing item icons, prices, and build usage',
  },
  {
    tab: 'patch',
    title: 'Patch notes',
    description: 'Keep the reference library aligned with the current game patch.',
    points: ['Original and Advanced Server views', 'At-a-glance jumps and direct-change spotlights', 'Hero, item, battlefield and system notes'],
    previewLabel: 'Preview Patch',
    image: 'repo-001/carousel/patch.jpg',
    imageAlt: 'Patch Notes screenshot showing the Popol and Kupa revamp and hero changes',
  },
  {
    tab: 'guide',
    title: 'Floating guide',
    description: 'Keep timely guidance within reach without leaving the game.',
    points: ['Full, Simplified and Mini display modes', 'Objective timers, step plans and spell cooldowns', `Role-aware guides for ${repo001Meta.laneGuideCount} lanes`],
    previewLabel: 'Preview Guide',
    image: 'repo-001/carousel/game-draft.jpg',
    imageAlt: 'Floating guide screenshot showing controls over an in-game draft',
  },
]

export const repo001Content = {
  home: {
    title: `Explore ${repo001Meta.title}`,
    cards: [
      { value: repo001Meta.heroCount, label: 'Heroes', description: 'Stats, builds & matchups' },
      { value: repo001Meta.activeItemCount, label: 'Items', description: 'Build paths & usage' },
      { value: repo001Meta.patch.version, label: 'Patch', description: 'Notes & highlights' },
      { value: repo001Meta.knowledgeBaseCount, label: 'Knowledge Base', description: 'Plain-language guides' },
    ],
    launchContext: 'Ready — Roam',
    launchLabel: 'Launch Widget',
  },
  heroesPreview: {
    search: 'Search heroes by name or role',
    sort: 'Recommended',
    layout: 'Grid / List',
  },
  itemsPreview: {
    search: 'Search items by name or category',
    category: 'All categories',
    sort: 'Price',
  },
  patchPreview: {
    items: [
      { title: 'Heroes', description: 'Balance and revamp highlights' },
      { title: 'Items', description: 'Equipment and build changes' },
      { title: 'Battlefield', description: 'Mechanics and system notes' },
    ],
  },
  guide: {
    roleLabel: 'ROAM GUIDE',
    plan: 'Initiator',
    objective: 'T 02:30',
    turtle: '02:30',
    lord: '04:00',
    stepTime: '02:00',
    step: 'Clear the first wave and secure vision.',
    note: 'Illustrative overlay preview · Full, Simplified and Mini modes',
  },
  carousel: {
    eyebrow: 'In-game previews',
    title: 'See the app in action',
    description: 'Browse in-game screenshots as they become available in the website showcase.',
    ariaLabel: `${repo001Meta.title} in-game screenshots`,
    keyboardLabel: 'Use left and right arrow keys to change screenshots',
    previousLabel: 'Previous screenshot',
    nextLabel: 'Next screenshot',
    goToLabel: 'Go to screenshot',
    slideNavigationLabel: 'Choose a screenshot',
    emptyTitle: 'Screenshots coming soon',
    emptyDescription: 'In-game preview images will appear here when they are added to the website repository.',
  },
  sections: {
    featuresTitle: 'One companion, connected surfaces',
    featuresSubtitle: `From draft to post-patch adaptation, ${repo001Meta.title} keeps reference information and timely guidance close at hand.`,
    guideTitle: 'Guidance without leaving the game',
    guideSubtitle: 'A drag-friendly overlay that adapts to the selected role and playstyle, with compact controls that stay out of the way.',
    guidePoints: [
      'Objective timers for Turtle and Lord',
      'Timed step plans and blessing context',
      'Enemy spell and lane cooldown tracking',
      'Mini, Simplified and Full display modes',
    ],
    referenceTitle: 'Data you can act on',
    heroPanel: {
      title: 'Hero details',
      description: 'Progressive disclosure keeps the summary clear and the detail on demand.',
      tabs: [
        { title: 'Overview', description: 'Skills, lore, combos and skill priority' },
        { title: 'Stats', description: 'Meta standing, measured rates and 7-day trend' },
        { title: 'Builds', description: 'Academy builds, spells, emblems and core items' },
        { title: 'Matchups', description: 'Good with, counters and countered by' },
      ],
    },
    itemPanel: {
      title: 'Item details',
      description: 'Follow an item from its stats and recipe to real hero usage.',
      tabs: [
        { title: 'Overview', description: 'Stats, passive, active and related items' },
        { title: 'Build', description: 'Verified recipe paths and component links' },
        { title: 'Usage', description: 'Build counts, lanes and measured win rates' },
        { title: 'Synergy', description: 'Hero and item relationship links' },
      ],
    },
    provenanceLabel: 'DATA PROVENANCE',
    accessNote: `Showcase data comes from ${repo001Meta.name}'s bundled catalog and ranking snapshot. Dataset content is gated by an approved account. The floating guide uses bundled role guides and does not fetch data while running.`,
    techTitle: 'Built for Android',
    techSubtitle: 'One Kotlin module with Compose UI, bundled JSON datasets and a foreground overlay service.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Navigation Compose', 'Coil', 'Supabase'],
    ctaTitle: 'Explore the source',
    ctaDescription: 'See the app, datasets, documentation and release workflow on GitHub.',
    assetCredit: `Fan-made project. Game names and artwork belong to their respective owners. ${repo001Meta.title} is not affiliated with or endorsed by Moonton.`,
  },
}
