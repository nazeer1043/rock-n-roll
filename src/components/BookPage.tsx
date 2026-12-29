import type { CSSProperties } from 'react'
import StorybookContent from './StorybookContent'
import type { StorybookPageItem } from '../data/storybookPages'

interface BookPageProps {
  page: StorybookPageItem
  nextPage?: StorybookPageItem
  leafIndex: number
  totalLeaves: number
  /** 0 = flat on right stack, 1 = turned onto left stack (-180deg) */
  turnProgress: number
  /** When the whole book closes shut, turned leaves swing back smoothly with the front cover */
  bookCloseProgress: number
  isActive: boolean
  shouldLoad: boolean
  reducedMotion: boolean
}

export default function BookPage({
  page,
  nextPage,
  leafIndex,
  totalLeaves,
  turnProgress,
  bookCloseProgress,
  isActive,
  shouldLoad,
  reducedMotion,
}: BookPageProps) {
  // Normal reading angle: 0 -> -180deg.
  // During closing: leaves already turned onto the left stack (turnProgress > 0.5)
  // close smoothly from -180deg back to 0deg underneath the front cover.
  const isClosingTurnedLeaf = bookCloseProgress > 0 && turnProgress > 0.5
  const angleDeg = isClosingTurnedLeaf
    ? -180 * (1 - bookCloseProgress)
    : -180 * turnProgress

  const onLeftHalf = angleDeg < -90

  // Deterministic depth ordering so leaves never overlap or flicker across -90deg
  const zIndex = onLeftHalf
    ? 10 + leafIndex
    : 10 + (totalLeaves - leafIndex)

  const baseZ = onLeftHalf
    ? (leafIndex + 1) * 1.1
    : (totalLeaves - leafIndex) * 1.1

  const midTurnCurve = Math.sin(turnProgress * Math.PI)
  const liftZ = isClosingTurnedLeaf ? 0 : midTurnCurve * 16
  const liftTiltX = isClosingTurnedLeaf ? 0 : midTurnCurve * 3.2

  const leafStyle: CSSProperties = {
    transform: `translateZ(${(baseZ + liftZ).toFixed(2)}px) rotateY(${angleDeg.toFixed(2)}deg) rotateX(${liftTiltX.toFixed(2)}deg)`,
    transformOrigin: 'left center',
    transformStyle: 'preserve-3d',
    zIndex,
  }

  // Lighting & curvature shadow intensity peaks at 90deg mid-turn
  const spineShadowAlpha = 0.42 + midTurnCurve * 0.28
  const curlSheenAlpha = midTurnCurve * 0.16

  return (
    <div
      className="absolute inset-y-0 left-1/2 w-1/2 pointer-events-none"
      style={leafStyle}
    >
      {/* FRONT FACE (Right side of book before turn) */}
      <div
        className="absolute inset-0 overflow-hidden bg-[#17151A] border-y border-r border-champagne/20"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          boxShadow: 'inset 10px 0 22px rgba(0,0,0,0.65)',
        }}
      >
        <StorybookContent
          page={page}
          isActive={isActive}
          shouldLoad={shouldLoad}
          reducedMotion={reducedMotion}
        />

        {/* Spine gutter & dynamic page-flex shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(90deg, rgba(10,9,12,${spineShadowAlpha.toFixed(2)}) 0%, rgba(232,224,213,${curlSheenAlpha.toFixed(2)}) 28%, rgba(16,15,18,0) 65%, rgba(0,0,0,${(midTurnCurve * 0.28).toFixed(2)}) 100%)`,
          }}
        />
      </div>

      {/* BACK FACE (Left side of book after turn — archival verso plate) */}
      <div
        className="absolute inset-0 overflow-hidden bg-[#151318] border-y border-l border-champagne/20 flex flex-col justify-between p-5 sm:p-7 md:p-8 text-ivory"
        style={{
          transform: 'rotateY(180deg)',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          boxShadow: 'inset -10px 0 22px rgba(0,0,0,0.65)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-champagne/14"
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ivory/40">
            {page.chapterLabel} · Verso
          </span>
          {nextPage && (
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-champagne/70">
              Next · {nextPage.chapterLabel}
            </span>
          )}
        </div>

        <div className="relative z-10 my-auto text-center px-3">
          <div className="font-editorial italic text-6xl sm:text-7xl text-champagne/12 leading-none select-none">
            {String(leafIndex + 1).padStart(2, '0')}
          </div>
          {page.versoNote && (
            <p className="mt-4 font-editorial italic text-lg sm:text-xl md:text-2xl font-light text-ivory/80 leading-relaxed max-w-[260px] mx-auto">
              “{page.versoNote}”
            </p>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.28em] text-ivory/35">
          <span>Rock N Roll</span>
          <span>Rajahmundry</span>
        </div>

        {/* Dynamic verso spine & turn shading */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(270deg, rgba(10,9,12,${spineShadowAlpha.toFixed(2)}) 0%, rgba(232,224,213,${curlSheenAlpha.toFixed(2)}) 30%, rgba(16,15,18,0) 70%)`,
          }}
        />
      </div>
    </div>
  )
}
