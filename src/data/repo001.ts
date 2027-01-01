export type PreviewTab = 'home' | 'heroes' | 'items' | 'patch' | 'guide'

export interface ShowcaseHero {
  id: number
  name: string
  title: string
  role: string
  lane: string
  tier: string
  winRate: string
  pickRate: string
  banRate: string
  image: string
}

export interface ShowcaseItem {
  id: number
  name: string
  category: string
  price: number
  image: string
}

export const previewTabs: { id: PreviewTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'heroes', label: 'Heroes' },
  { id: 'items', label: 'Items' },
  { id: 'patch', label: 'Patch' },
  { id: 'guide', label: 'Guide' },
]

export const repo001Heroes: ShowcaseHero[] = [
  {
    id: 1,
    name: 'Miya',
    title: 'Moonlight Archer',
    role: 'Marksman',
    lane: 'Gold',
    tier: 'B',
    winRate: '49.1%',
    pickRate: '2.1%',
    banRate: '3.1%',
    image: 'repo-001/heroes/miya.webp',
  },
  {
    id: 84,
    name: 'Ling',
    title: 'Cyan Finch',
    role: 'Assassin',
    lane: 'Jungle',
    tier: 'A',
    winRate: '52.5%',
    pickRate: '0.7%',
    banRate: '0.7%',
    image: 'repo-001/heroes/ling.webp',
  },
  {
    id: 78,
    name: 'Khufra',
    title: 'Desert Tyrant',
    role: 'Tank',
    lane: 'Roam',
    tier: 'S+',
    winRate: '56.1%',
    pickRate: '0.4%',
    banRate: '3.1%',
    image: 'repo-001/heroes/khufra.webp',
  },
  {
    id: 4,
    name: 'Alice',
    title: 'Queen of the Blood',
    role: 'Mage',
    lane: 'Mid / EXP',
    tier: 'S',
    winRate: '50.4%',
    pickRate: '0.7%',
    banRate: '12.2%',
    image: 'repo-001/heroes/alice.webp',
  },
]

export const repo001Items: ShowcaseItem[] = [
  {
    id: 1001,
    name: 'Blade of Despair',
    category: 'Attack',
    price: 3010,
    image: 'repo-001/items/1001.webp',
  },
  {
    id: 1002,
    name: 'Demon Hunter Sword',
    category: 'Attack',
    price: 2180,
    image: 'repo-001/items/1002.webp',
  },
  {
    id: 1003,
    name: "Berserker's Fury",
    category: 'Attack',
    price: 2390,
    image: 'repo-001/items/1003.webp',
  },
  {
    id: 1004,
    name: 'Malefic Roar',
    category: 'Attack',
    price: 2060,
    image: 'repo-001/items/1004.webp',
  },
]

export const guideLanes = [
  { id: 'exp', name: 'EXP', image: 'repo-001/lanes/exp.webp', cooldown: '08s' },
  { id: 'jungle', name: 'Jungle', image: 'repo-001/lanes/jungle.webp', cooldown: '14s' },
  { id: 'mid', name: 'Mid', image: 'repo-001/lanes/mid.webp', cooldown: '06s' },
  { id: 'gold', name: 'Gold', image: 'repo-001/lanes/gold.webp', cooldown: '10s' },
  { id: 'roam', name: 'Roam', image: 'repo-001/lanes/roam.webp', cooldown: '04s' },
]

export const repo001Meta = {
  name: 'repo.001',
  title: 'MLBB Plus',
  description:
    'A fan-made Android companion for Mobile Legends: Bang Bang, combining a reference library with a role-aware floating in-game guide.',
  url: 'https://github.com/heighxomium/repo.001',
  detailsPath: '/repos/repo.001',
  heroCount: 133,
  activeItemCount: 94,
  knowledgeBaseCount: 19,
  laneGuideCount: guideLanes.length,
  patch: {
    version: '2.2.23',
    title: 'Popol and Kupa Revamp',
    server: 'Original Server',
    season: 'Season 42',
  },
} as const
