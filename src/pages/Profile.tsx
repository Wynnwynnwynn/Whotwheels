import { cars, rarityConfig } from '../data/cars'
import BottomNav from '../components/BottomNav'

const totalValue = cars.reduce((sum, c) => sum + c.value, 0)

export default function Profile() {
  return (
    <div className="min-h-screen bg-surface-lowest">
      {/* Header */}
      <div className="px-5 pt-12 pb-6">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-var mb-4">My Collection</p>

        {/* Avatar + name */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-primary-dark flex items-center justify-center text-3xl shadow-red-glow">
            🏎️
          </div>
          <div>
            <h1 className="font-display-italic text-xl text-on-surface">My Garage</h1>
            <p className="font-label text-xs text-on-surface-var">Private family catalogue</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Cars',       value: String(cars.length),           icon: 'garage' },
            { label: 'Rare+',      value: String(cars.filter(c => ['ULTRA RARE','SUPER TREASURE HUNT','LEGENDARY'].includes(c.rarity)).length), icon: 'star' },
            { label: 'Est. Value', value: `$${totalValue}`,              icon: 'payments' },
          ].map((s) => (
            <div key={s.label} className="bg-surface-base rounded-xl p-3 carbon-texture text-center">
              <span className="material-icons-round text-primary" style={{ fontSize: '20px' }}>{s.icon}</span>
              <p className="font-display-italic text-lg text-on-surface mt-1">{s.value}</p>
              <p className="font-label text-[10px] uppercase tracking-wider text-on-surface-var">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Collection by rarity */}
      <div className="px-5 pb-28 space-y-2">
        <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-var mb-3">All Cars</p>
        {cars.map((car) => {
          const cfg = rarityConfig[car.rarity]
          return (
            <div key={car.id} className="flex items-center gap-3 bg-surface-base rounded-xl p-3 carbon-texture">
              <span className="text-2xl">🚗</span>
              <div className="flex-1">
                <p className="font-display-italic text-sm text-on-surface">{car.name}</p>
                <p className="font-label text-[10px] text-on-surface-var uppercase tracking-wider">
                  {car.series} · {car.year}
                </p>
              </div>
              <span className="font-display-italic text-sm" style={{ color: cfg.color }}>
                ${car.value}
              </span>
            </div>
          )
        })}
      </div>

      <BottomNav />
    </div>
  )
}
