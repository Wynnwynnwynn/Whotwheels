import { type Car } from '../data/cars'

// Placeholder car art — radial gradient + silhouette text
export default function CarArt({ car, className = '' }: { car: Car; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(ellipse at 30% 40%, ${car.accentColor}33 0%, transparent 70%)`,
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${car.imageColor} opacity-40`}
      />
      {/* Subtle spotlight */}
      <div
        className="absolute top-0 left-1/4 w-1/2 h-1/3 rounded-full blur-2xl opacity-20"
        style={{ backgroundColor: car.accentColor }}
      />
      {/* Car emoji / icon as placeholder */}
      <span className="relative text-7xl select-none" style={{ filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.6))' }}>
        🚗
      </span>
    </div>
  )
}
