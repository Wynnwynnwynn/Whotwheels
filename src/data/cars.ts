export type Rarity = 'COMMON' | 'UNCOMMON' | 'RARE' | 'ULTRA RARE' | 'SUPER TREASURE HUNT' | 'LEGENDARY'

export interface Car {
  id: string
  name: string
  series: string
  year: number
  color: string
  rarity: Rarity
  value: number
  condition: string
  serialNumber: string
  description: string
  imageColor: string
  accentColor: string
  scanned?: boolean
}

export const cars: Car[] = [
  {
    id: 'hw-001',
    name: 'Nissan Skyline GT-R (R34)',
    series: 'HW Japan Car Culture',
    year: 2023,
    color: 'Midnight Blue',
    rarity: 'ULTRA RARE',
    value: 142,
    condition: 'Perfect',
    serialNumber: 'HW-2023-JCC-034',
    description: 'The iconic R34 Skyline in deep midnight blue. Super detailed with cool wheels!',
    imageColor: 'from-blue-900 to-blue-700',
    accentColor: '#1E95F2',
  },
  {
    id: 'hw-002',
    name: 'Porsche 911 GT3 RS',
    series: 'Car Culture: Autobahn',
    year: 2024,
    color: 'Guards Red',
    rarity: 'LEGENDARY',
    value: 389,
    condition: 'Like New',
    serialNumber: 'HW-2024-AUT-011',
    description: 'One of the rarest Porsches ever made! Only 500 of these exist in the whole world.',
    imageColor: 'from-red-900 to-red-600',
    accentColor: '#E62117',
  },
  {
    id: 'hw-003',
    name: "Ford '67 Mustang",
    series: 'Muscle Mania',
    year: 2022,
    color: 'Candy Apple Green',
    rarity: 'COMMON',
    value: 6,
    condition: 'Good',
    serialNumber: 'HW-2022-MM-067',
    description: 'A classic 1967 Mustang in candy green. Great for any collection!',
    imageColor: 'from-green-900 to-green-600',
    accentColor: '#22c55e',
  },
  {
    id: 'hw-004',
    name: 'Toyota Supra MK4',
    series: 'Speed Machines',
    year: 2023,
    color: 'Targa Silver',
    rarity: 'RARE',
    value: 48,
    condition: 'Near Perfect',
    serialNumber: 'HW-2023-SPM-088',
    description: 'The famous Supra in cool silver. One of the fastest cars ever made!',
    imageColor: 'from-slate-700 to-slate-500',
    accentColor: '#94a3b8',
  },
  {
    id: 'hw-005',
    name: 'Dodge Challenger SRT',
    series: 'Muscle & Thunder',
    year: 2024,
    color: 'Hellraisin Purple',
    rarity: 'UNCOMMON',
    value: 18,
    condition: 'Great',
    serialNumber: 'HW-2024-MT-024',
    description: 'Big and bold in wild purple. The Challenger is one of the loudest muscle cars!',
    imageColor: 'from-purple-900 to-purple-600',
    accentColor: '#a855f7',
  },
  {
    id: 'hw-006',
    name: 'Twin Mill',
    series: 'HW Dream Garage',
    year: 2024,
    color: 'Nitro Orange',
    rarity: 'SUPER TREASURE HUNT',
    value: 760,
    condition: 'Basically Perfect',
    serialNumber: 'HW-2024-STH-001',
    description: 'The holy grail of Hot Wheels! Super rare orange finish with real rubber tyres.',
    imageColor: 'from-orange-800 to-orange-500',
    accentColor: '#FFB77A',
  },
  {
    id: 'hw-007',
    name: "Lamborghini Countach '82",
    series: 'Car Culture: Exotic Envy',
    year: 2023,
    color: 'Rosso Corsa',
    rarity: 'RARE',
    value: 65,
    condition: 'Excellent',
    serialNumber: 'HW-2023-EXE-022',
    description: 'The coolest Lamborghini ever! Scissor doors and gold wheels make this one special.',
    imageColor: 'from-red-800 to-yellow-700',
    accentColor: '#f59e0b',
  },
  {
    id: 'hw-008',
    name: 'BMW M3 E46',
    series: 'Euro Fast',
    year: 2022,
    color: 'Laguna Seca Blue',
    rarity: 'UNCOMMON',
    value: 22,
    condition: 'Very Good',
    serialNumber: 'HW-2022-EF-046',
    description: 'A racing BMW in bright blue. This one has a big rear wing for extra speed!',
    imageColor: 'from-sky-800 to-sky-500',
    accentColor: '#38bdf8',
  },
]

export const rarityConfig: Record<Rarity, { label: string; emoji: string; color: string; bg: string; glow: string }> = {
  'COMMON':              { label: 'Common',       emoji: '⭐',   color: '#94a3b8', bg: 'bg-slate-700',  glow: '' },
  'UNCOMMON':            { label: 'Uncommon',     emoji: '⭐⭐', color: '#4ade80', bg: 'bg-green-900',  glow: '' },
  'RARE':                { label: 'Rare',         emoji: '🔥',   color: '#9ECAFF', bg: 'bg-blue-900',   glow: '' },
  'ULTRA RARE':          { label: 'Ultra Rare',   emoji: '🔥🔥', color: '#FFB4A8', bg: 'bg-red-900',    glow: 'shadow-red-glow' },
  'SUPER TREASURE HUNT': { label: 'Treasure Hunt',emoji: '💎',   color: '#FFB77A', bg: 'bg-orange-900', glow: 'shadow-[0_0_24px_rgba(255,183,122,0.4)]' },
  'LEGENDARY':           { label: 'Legendary',    emoji: '✨',   color: '#fde68a', bg: 'bg-yellow-900', glow: 'shadow-[0_0_40px_rgba(253,230,138,0.3)]' },
}
