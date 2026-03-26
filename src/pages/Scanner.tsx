import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { cars } from '../data/cars'
import RarityBadge from '../components/RarityBadge'

type Phase = 'idle' | 'scanning' | 'found'

export default function Scanner() {
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [foundCar, setFoundCar] = useState(cars[0]!)
  const navigate = useNavigate()

  const startScan = () => {
    setPhase('scanning')
    setProgress(0)
  }

  useEffect(() => {
    if (phase !== 'scanning') return
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          // Pick a random car
          const car = cars[Math.floor(Math.random() * cars.length)]!
          setFoundCar(car)
          setPhase('found')
          return 100
        }
        return p + 2
      })
    }, 40)
    return () => clearInterval(interval)
  }, [phase])

  const reset = () => {
    setPhase('idle')
    setProgress(0)
  }

  return (
    <div className="min-h-screen bg-surface-lowest flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <div>
          <h1 className="font-display-italic text-2xl text-on-surface">Car Scanner 🔍</h1>
          <p className="font-label text-sm text-on-surface-var">Point at any Hot Wheels car!</p>
        </div>
        <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-base">
          <span className="w-2 h-2 rounded-full bg-secondary-dark animate-pulse" />
          <span className="font-label text-xs font-bold text-secondary">Ready</span>
        </div>
      </div>

      {/* Scanner viewport */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
        <div className="relative w-72 h-72">
          {/* Camera feed placeholder */}
          <div className="absolute inset-0 rounded-2xl bg-surface-high overflow-hidden">
            <div className="absolute inset-0 carbon-texture opacity-60" />
            {phase === 'scanning' && (
              <div
                className="absolute left-0 right-0 h-0.5 animate-scan-line"
                style={{ background: 'linear-gradient(90deg, transparent, #1E95F2, transparent)' }}
              />
            )}
            {phase === 'found' && (
              <div className="absolute inset-0 bg-secondary-dark/10 animate-reveal flex items-center justify-center">
                <span className="text-8xl">🚗</span>
              </div>
            )}
            {phase === 'idle' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-icons-round text-on-surface-var" style={{ fontSize: '64px' }}>
                  photo_camera
                </span>
              </div>
            )}
          </div>

          {/* Corner brackets */}
          <div className="absolute top-2 left-2 w-7 h-7 border-t-2 border-l-2 border-secondary-dark rounded-tl-lg" />
          <div className="absolute top-2 right-2 w-7 h-7 border-t-2 border-r-2 border-secondary-dark rounded-tr-lg" />
          <div className="absolute bottom-2 left-2 w-7 h-7 border-b-2 border-l-2 border-secondary-dark rounded-bl-lg" />
          <div className="absolute bottom-2 right-2 w-7 h-7 border-b-2 border-r-2 border-secondary-dark rounded-br-lg" />

          {/* Pulse rings when scanning */}
          {phase === 'scanning' && (
            <>
              <div className="absolute inset-0 rounded-2xl border border-secondary-dark/40 animate-pulse-ring" />
              <div className="absolute inset-0 rounded-2xl border border-secondary-dark/20 animate-pulse-ring [animation-delay:0.5s]" />
            </>
          )}
        </div>

        {/* Progress bar */}
        {phase === 'scanning' && (
          <div className="w-72 space-y-2 animate-fade-up">
            <div className="flex justify-between">
              <span className="font-label text-sm font-bold text-secondary">Looking for your car...</span>
              <span className="font-label text-xs font-bold text-secondary">{progress}%</span>
            </div>
            <div className="h-1 bg-surface-high rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-secondary-dark transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-label text-xs text-on-surface-var text-center">Almost there... 🚗</p>
          </div>
        )}

        {/* Found state */}
        {phase === 'found' && (
          <div className="w-72 bg-surface-base rounded-2xl p-4 space-y-3 animate-fade-up"
            style={{ boxShadow: `0 0 32px ${foundCar.accentColor}33` }}>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <RarityBadge rarity={foundCar.rarity} />
                <p className="font-display-italic text-lg text-on-surface leading-tight">{foundCar.name}</p>
                <p className="font-label text-xs text-on-surface-var">{foundCar.series}</p>
              </div>
              <div className="text-right">
                <p className="font-label text-xs text-on-surface-var">Worth</p>
                <p className="font-display-italic text-xl" style={{ color: foundCar.accentColor }}>
                  ${foundCar.value}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <span className="font-label text-[10px] px-2 py-1 rounded-full bg-surface-high text-on-surface-var uppercase tracking-wider">
                {foundCar.condition}
              </span>
              <span className="font-label text-[10px] px-2 py-1 rounded-full bg-surface-high text-on-surface-var uppercase tracking-wider">
                {foundCar.year}
              </span>
            </div>
            <button
              onClick={() => navigate(`/car/${foundCar.id}`)}
              className="btn-turbo w-full py-3 text-sm tracking-widest uppercase"
            >
              View Full Profile
            </button>
          </div>
        )}

        {/* Idle hint */}
        {phase === 'idle' && (
          <p className="font-body text-base text-on-surface-var text-center max-w-xs animate-fade-up">
            Point at any Hot Wheels car and tap Scan Now!
          </p>
        )}
      </div>

      {/* Previous scan chip */}
      {phase === 'idle' && (
        <div className="px-5 pb-4">
          <button
            onClick={() => navigate(`/car/${cars[5]!.id}`)}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-surface-base"
          >
            <span className="w-10 h-10 rounded-lg bg-surface-high flex items-center justify-center text-xl">🚗</span>
            <div className="flex-1 text-left">
              <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-var">Previous Scan</p>
              <p className="font-display-italic text-sm text-on-surface">{cars[5]!.name}</p>
            </div>
            <RarityBadge rarity={cars[5]!.rarity} />
          </button>
        </div>
      )}

      {/* Scan / Reset button */}
      <div className="px-5 pb-24 pt-2">
        {phase === 'found' ? (
          <button onClick={reset} className="w-full py-4 rounded-xl bg-surface-high font-label font-bold text-base text-on-surface-var">
            Scan Another Car 🔄
          </button>
        ) : (
          <button
            onClick={startScan}
            disabled={phase === 'scanning'}
            className="btn-turbo w-full py-4 text-base tracking-widest uppercase disabled:opacity-50"
          >
            {phase === 'scanning' ? 'Scanning...' : 'Scan Now'}
          </button>
        )}
      </div>
    </div>
  )
}
