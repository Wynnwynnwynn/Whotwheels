import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const slides = [
  {
    step: '01 / 03',
    icon: 'qr_code_scanner',
    iconColor: '#1E95F2',
    title: 'Point Your Camera',
    subtitle: "It's Like Magic!",
    body: "Aim your camera at any Hot Wheels car and we'll tell you exactly what it is — even the super rare ones!",
    accent: '#1E95F2',
    bg: 'from-blue-950 via-surface-lowest to-surface-lowest',
  },
  {
    step: '02 / 03',
    icon: 'garage',
    iconColor: '#FFB4A8',
    title: 'Build Your Collection',
    subtitle: 'My Garage',
    body: "Every car you scan gets saved to your garage. See how many you have, what they're worth, and show them off!",
    accent: '#E62117',
    bg: 'from-red-950 via-surface-lowest to-surface-lowest',
  },
  {
    step: '03 / 03',
    icon: 'family_restroom',
    iconColor: '#FFB77A',
    title: 'Family Catalogue',
    subtitle: 'Private & Safe',
    body: 'Your collection stays private — just for you and your family. No accounts needed, no strangers, just your cars.',
    accent: '#FFB77A',
    bg: 'from-orange-950 via-surface-lowest to-surface-lowest',
  },
]

export default function Onboarding() {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()
  const slide = slides[current]!

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1)
    } else {
      navigate('/scanner')
    }
  }

  return (
    <div className={`min-h-screen flex flex-col bg-gradient-to-b ${slide.bg} transition-all duration-500`}>
      {/* Skip */}
      <div className="flex justify-end px-6 pt-12">
        <button
          onClick={() => navigate('/scanner')}
          className="font-label text-xs font-bold tracking-widest uppercase text-on-surface-var"
        >
          Skip
        </button>
      </div>

      {/* Icon */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center gap-8">
        <div
          className="w-28 h-28 rounded-3xl flex items-center justify-center relative"
          style={{
            background: `radial-gradient(circle, ${slide.accent}33 0%, transparent 70%)`,
            boxShadow: `0 0 40px ${slide.accent}33`,
          }}
        >
          <span
            className="material-icons-round"
            style={{ fontSize: '56px', color: slide.iconColor }}
          >
            {slide.icon}
          </span>
          {/* Pulse rings */}
          <span
            className="absolute inset-0 rounded-3xl animate-pulse-ring opacity-30"
            style={{ border: `2px solid ${slide.accent}` }}
          />
        </div>

        {/* Step */}
        <p className="font-label text-xs font-bold tracking-[0.2em] uppercase text-on-surface-var">
          {slide.step}
        </p>

        {/* Headline */}
        <div className="space-y-2">
          <p className="font-label text-sm font-bold tracking-widest uppercase" style={{ color: slide.accent }}>
            {slide.subtitle}
          </p>
          <h1 className="font-display-italic text-4xl text-on-surface leading-tight">
            {slide.title}
          </h1>
        </div>

        {/* Body */}
        <p className="font-body text-base text-on-surface-var leading-relaxed max-w-xs">
          {slide.body}
        </p>

        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: i === current ? '24px' : '6px',
                backgroundColor: i === current ? slide.accent : '#5E3F3B',
              }}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-12 space-y-3">
        <button
          onClick={next}
          className="btn-turbo w-full py-4 text-base tracking-widest uppercase"
        >
          {current < slides.length - 1 ? 'Next' : "Let's Go"}
        </button>
      </div>
    </div>
  )
}
