import type { CSSProperties } from 'react'

interface BookCoverProps {
  /** Angle in degrees: 0 = shut on right, -180 = resting open on left */
  angleDeg: number
  zIndex: number
  translateZ: number
  variant: 'front' | 'back'
  isClosing?: boolean
}

export default function BookCover({
  angleDeg,
  zIndex,
  translateZ,
  variant,
  isClosing = false,
}: BookCoverProps) {
  const style: CSSProperties = {
    transform: `translateZ(${translateZ}px) rotateY(${angleDeg.toFixed(2)}deg)`,
    transformOrigin: 'left center',
    transformStyle: 'preserve-3d',
    zIndex,
  }

  if (variant === 'back') {
    return (
      <div
        aria-hidden="true"
        className="absolute top-[-6px] bottom-[-6px] left-1/2 w-[calc(50%+6px)] rounded-r-md pointer-events-none"
        style={{
          ...style,
          background: 'linear-gradient(135deg, #16141A 0%, #0D0C0F 100%)',
          boxShadow:
            'inset 4px 0 12px rgba(0,0,0,0.85), 0 28px 60px rgba(0,0,0,0.85)',
          border: '1px solid rgba(198,163,107,0.22)',
        }}
      />
    )
  }

  return (
    <div
      className="absolute top-[-6px] bottom-[-6px] left-1/2 w-[calc(50%+6px)] pointer-events-none"
      style={style}
    >
      {/* FRONT EXTERIOR HARDCOVER (Visible when closed & during closing) */}
      <div
        className="absolute inset-0 rounded-r-md flex flex-col justify-between p-6 sm:p-8 md:p-10 overflow-hidden"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          background:
            'radial-gradient(circle at 28% 22%, #242029 0%, #151318 55%, #0D0C0F 100%)',
          border: '1px solid rgba(198,163,107,0.34)',
          boxShadow: [
            'inset 14px 0 24px rgba(0,0,0,0.75)',
            'inset -2px 0 6px rgba(198,163,107,0.12)',
            '0 22px 50px rgba(0,0,0,0.78)',
          ].join(', '),
        }}
      >
        {/* Subtle leather-grain texture overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'><filter id='l'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23l)'/></svg>\")",
          }}
        />

        {/* Recessed spine hinge groove */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-3 sm:left-4 w-px bg-gradient-to-b from-transparent via-champagne/35 to-transparent"
        />

        {/* Champagne-gold embossed frame */}
        <div
          aria-hidden="true"
          className="absolute inset-4 sm:inset-6 border border-champagne/30 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-5 sm:inset-7 border border-champagne/12 pointer-events-none"
        />

        {/* Top Studio Stamp */}
        <div className="relative z-10 flex items-center justify-between pt-2 px-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.34em] text-champagne/75">
            Rajahmundry
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ivory/40">
            Vol. I
          </span>
        </div>

        {/* Center Embossed Title */}
        <div className="relative z-10 text-center px-3">
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.42em] text-champagne/80 mb-3">
            {isClosing ? 'Rock N Roll' : 'Studio Archive'}
          </p>
          <h2
            className="font-editorial text-2xl sm:text-4xl md:text-[2.65rem] font-light leading-[1.02] tracking-[0.04em] text-champagne"
            style={{
              textShadow:
                '0 1px 0 rgba(255,235,195,0.22), 0 -1px 1px rgba(0,0,0,0.9)',
            }}
          >
            THE ROCK N ROLL
            <span className="block italic text-ivory/95 mt-1">STORYBOOK</span>
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-champagne/65 to-transparent" />
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.32em] text-ivory/50">
            Where Music Finds Movement
          </p>
        </div>

        {/* Bottom Foil Detail */}
        <div className="relative z-10 flex items-center justify-center pb-2">
          <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.38em] text-champagne/60">
            Dance · Music · Expression
          </span>
        </div>
      </div>

      {/* INSIDE FRONT COVER (Visible on left once book opens) */}
      <div
        className="absolute inset-0 rounded-l-md flex flex-col justify-between p-6 sm:p-8 md:p-10 bg-[#141217] text-ivory overflow-hidden"
        style={{
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          border: '1px solid rgba(198,163,107,0.22)',
          boxShadow: 'inset -18px 0 32px rgba(0,0,0,0.75)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-champagne/18 pointer-events-none"
        />
        <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-champagne/70">
          Ex Libris · Rock N Roll
        </span>
        <div className="my-auto text-center px-4">
          <p className="font-editorial italic text-xl sm:text-2xl md:text-3xl font-light text-ivory/90 leading-snug">
            “One passion. Two expressions. Infinite possibilities.”
          </p>
          <div className="mx-auto mt-5 h-px w-12 bg-champagne/45" />
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.3em] text-ivory/45">
            Rajahmundry, Andhra Pradesh
          </p>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ivory/35 text-center">
          Scroll to turn each chapter
        </span>
      </div>
    </div>
  )
}
