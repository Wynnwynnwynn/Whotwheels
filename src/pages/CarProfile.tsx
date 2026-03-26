import { useParams, useNavigate } from 'react-router-dom'
import { cars, rarityConfig } from '../data/cars'
import RarityBadge from '../components/RarityBadge'
import CarArt from '../components/CarArt'

const statRow = (label: string, value: string, accent?: string) => (
  <div className="flex items-center justify-between py-3 border-b border-outline-var/10">
    <span className="font-label text-xs uppercase tracking-wider text-on-surface-var">{label}</span>
    <span className="font-label text-sm font-bold" style={{ color: accent ?? '#E5E2E1' }}>{value}</span>
  </div>
)

export default function CarProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const car = cars.find((c) => c.id === id) ?? cars[0]!
  const cfg = rarityConfig[car.rarity]

  return (
    <div className="min-h-screen bg-surface-lowest flex flex-col">
      {/* Back button */}
      <div className="flex items-center gap-3 px-5 pt-12 pb-2">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-base"
        >
          <span className="material-icons-round text-on-surface" style={{ fontSize: '20px' }}>arrow_back</span>
        </button>
        <p className="font-label text-sm font-bold text-on-surface-var">Car Details</p>
      </div>

      {/* Hero image */}
      <div className="relative mx-5 rounded-2xl overflow-hidden" style={{ boxShadow: `0 0 40px ${car.accentColor}33` }}>
        <CarArt car={car} className="h-52 w-full" />
        <div className="absolute bottom-3 left-3">
          <RarityBadge rarity={car.rarity} />
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="font-label text-xs px-2 py-1 rounded-full bg-black/50 text-on-surface-var">
            {car.condition}
          </span>
        </div>
      </div>

      {/* Name + value */}
      <div className="px-5 pt-5 flex items-start justify-between">
        <div className="space-y-1 flex-1 pr-4">
          <h1 className="font-display-italic text-2xl text-on-surface leading-tight">{car.name}</h1>
          <p className="font-label text-xs text-on-surface-var uppercase tracking-widest">{car.series}</p>
        </div>
        <div className="text-right">
          <p className="font-label text-xs text-on-surface-var">Worth</p>
          <p className="font-display-italic text-3xl" style={{ color: cfg.color }}>
            ${car.value}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="px-5 pt-4">
        <p className="font-body text-sm text-on-surface-var leading-relaxed">{car.description}</p>
      </div>

      {/* Stats */}
      <div className="px-5 pt-5 pb-2">
        <p className="font-label text-sm font-bold text-on-surface-var mb-2">Car Info</p>
        <div className="bg-surface-base rounded-2xl px-4">
          {statRow('Series', car.series)}
          {statRow('Year', String(car.year))}
          {statRow('Colour', car.color)}
          {statRow('Condition', car.condition, cfg.color)}
          {statRow('Car Code', car.serialNumber)}
          {statRow('Estimated Worth', `$${car.value}`, cfg.color)}
        </div>
      </div>

      {/* Value history sparkline placeholder */}
      <div className="px-5 pt-4">
        <p className="font-label text-sm font-bold text-on-surface-var mb-2">Price Over Time</p>
        <div className="bg-surface-base rounded-2xl p-4 flex items-end gap-1 h-20">
          {[40, 55, 45, 60, 52, 70, 65, 80, 75, 90, 85, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm transition-all"
              style={{
                height: `${h}%`,
                backgroundColor: i === 11 ? cfg.color : `${cfg.color}55`,
              }}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pt-4 pb-28">
        <button className="btn-turbo w-full py-4 text-sm tracking-widest uppercase">
          Add to Garage
        </button>
      </div>
    </div>
  )
}
