import { useState } from 'react'
import { cars, type Rarity } from '../data/cars'
import CarCard from '../components/CarCard'
import BottomNav from '../components/BottomNav'

const filters: Array<{ label: string; value: Rarity | 'ALL' }> = [
  { label: 'All Cars', value: 'ALL' },
  { label: '✨ Legendary', value: 'LEGENDARY' },
  { label: '🔥 Ultra Rare', value: 'ULTRA RARE' },
  { label: '💎 T-Hunt', value: 'SUPER TREASURE HUNT' },
  { label: '🔥 Rare', value: 'RARE' },
  { label: '⭐ Common', value: 'COMMON' },
]

export default function Garage() {
  const [activeFilter, setActiveFilter] = useState<Rarity | 'ALL'>('ALL')

  const filtered = activeFilter === 'ALL'
    ? cars
    : cars.filter((c) => c.rarity === activeFilter)

  const totalValue = cars.reduce((sum, c) => sum + c.value, 0)

  return (
    <div className="min-h-screen bg-surface-lowest">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-surface-lowest">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-var">Collector</p>
            <h1 className="font-display-italic text-2xl text-on-surface">My Cars 🚗</h1>
          </div>
          <div className="text-right">
            <p className="font-label text-[10px] uppercase tracking-wider text-on-surface-var">Total Value</p>
            <p className="font-display-italic text-xl text-primary">${totalValue.toLocaleString()}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3 mb-5">
          {[
            { label: 'My Cars',   value: cars.length },
            { label: 'Rare Cars', value: cars.filter(c => ['ULTRA RARE','SUPER TREASURE HUNT','LEGENDARY'].includes(c.rarity)).length },
            { label: 'Series',      value: new Set(cars.map(c => c.series)).size },
          ].map((s) => (
            <div key={s.label} className="flex-1 bg-surface-base rounded-xl p-3 text-center">
              <p className="font-display-italic text-xl text-on-surface">{s.value}</p>
              <p className="font-label text-[10px] uppercase tracking-wider text-on-surface-var">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className="flex-none px-3 py-1.5 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-all"
              style={
                activeFilter === f.value
                  ? { background: 'linear-gradient(135deg, #FFB4A8, #E62117)', color: '#690001' }
                  : { backgroundColor: '#2A2A2A', color: '#E7BDB6' }
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="px-5 pb-28">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <span className="material-icons-round text-on-surface-var" style={{ fontSize: '48px' }}>
              inventory_2
            </span>
            <p className="font-body text-sm text-on-surface-var">No cars in this category</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
