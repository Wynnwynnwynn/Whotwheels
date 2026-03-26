import { type Rarity, rarityConfig } from '../data/cars'

export default function RarityBadge({ rarity }: { rarity: Rarity }) {
  const cfg = rarityConfig[rarity]
  return (
    <span
      className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-label font-bold tracking-wide"
      style={{ color: cfg.color, backgroundColor: `${cfg.color}22` }}
    >
      {cfg.emoji} {cfg.label}
    </span>
  )
}
