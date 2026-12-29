import { useEffect, useState } from 'react'
import { STUDIO_CONTENT } from '../data/studioContent'

interface PreloaderProps {
  progress: number
  ready: boolean
}

export default function Preloader({ progress, ready }: PreloaderProps) {
  const [hidden, setHidden] = useState(false)
  const pct = Math.min(100, Math.round(progress * 100))

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setHidden(true), 700)
    return () => window.clearTimeout(timer)
  }, [ready])

  if (hidden) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Rock N Roll stage experience"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian text-ivory px-6 py-8 md:px-14 md:py-12 transition-opacity duration-700 ease-out ${
        ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle poster preview behind preloader so the studio presence is immediate */}
      <img
        src="/images/poster-dance.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-20 scale-105 pointer-events-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(16,15,18,0.55) 0%, rgba(16,15,18,0.96) 72%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.32em] text-ivory/65">
        <span>{STUDIO_CONTENT.brand.name}</span>
        <span>Rajahmundry</span>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.38em] text-champagne/90 mb-4">
          Preparing Stage Sequence
        </p>
        <div className="font-editorial text-6xl sm:text-7xl md:text-8xl font-light tracking-tight tabular-nums text-ivory">
          {String(pct).padStart(3, '0')}
          <span className="text-2xl md:text-3xl text-champagne/80 ml-1">%</span>
        </div>
        <div className="mt-7 h-px w-60 sm:w-80 bg-ivory/15 overflow-hidden">
          <div
            className="h-full bg-champagne transition-[width] duration-150 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.28em] text-ivory/45">
        <span>Where Music Finds Movement</span>
        <span>03 Chapters</span>
      </div>
    </div>
  )
}
