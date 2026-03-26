import { useNavigate } from 'react-router-dom'
import { type Car, rarityConfig } from '../data/cars'
import RarityBadge from './RarityBadge'
import CarArt from './CarArt'

export default function CarCard({ car }: { car: Car }) {
  const navigate = useNavigate()
  const cfg = rarityConfig[car.rarity]

  return (
    <button
      onClick={() => navigate(`/car/${car.id}`)}
      className={`w-full text-left rounded-2xl overflow-hidden bg-surface-base carbon-texture transition-transform active:scale-95 ${cfg.glow}`}
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
    >
      {/* Car image */}
      <CarArt car={car} className="h-36 w-full" />

      {/* Info */}
      <div className="p-3 space-y-1.5">
        <RarityBadge rarity={car.rarity} />
        <p className="font-display-italic text-on-surface text-sm leading-tight">{car.name}</p>
        <p className="font-label text-xs text-on-surface-var">{car.series} · {car.year}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-label text-xs text-on-surface-var">{car.condition}</span>
          <span className="font-display-italic text-sm" style={{ color: cfg.color }}>
            ${car.value}
          </span>
        </div>
      </div>
    </button>
  )
}
