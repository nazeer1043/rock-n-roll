import type { CSSProperties } from 'react'
import BookCover from './BookCover'
import BookPage from './BookPage'
import type { BookMotionState } from './PageTurnController'
import type { StorybookPageItem } from '../data/storybookPages'

interface Book3DProps {
  pages: StorybookPageItem[]
  motion: BookMotionState
  reducedMotion: boolean
}

export default function Book3D({
  pages,
  motion,
  reducedMotion,
}: Book3DProps) {
  const total = pages.length

  // Front cover opens (0 -> -180deg) and closes (-180deg -> 0deg)
  const coverAngle =
    motion.bookClose > 0
      ? -180 * (1 - motion.bookClose)
      : -180 * motion.coverOpen

  const coverClosed = coverAngle > -90
  const coverZIndex = coverClosed ? 50 + total : 2
  const coverTranslateZ = coverClosed
    ? (total + 3) * 1.2
    : -2

  const openSpreadVisible = motion.coverOpen * (1 - motion.bookClose)

  const bookTransformStyle: CSSProperties = {
    transform: `translate3d(${motion.bookCenterOffsetPct.toFixed(2)}%, 0, 0) scale(${motion.bookScale.toFixed(3)}) rotateX(${motion.bookTiltX.toFixed(2)}deg) rotateY(${motion.bookTiltY.toFixed(2)}deg)`,
    transformStyle: 'preserve-3d',
  }

  return (
    <div
      className="relative w-full h-full flex items-center justify-center overflow-hidden"
      style={{ perspective: '2200px', perspectiveOrigin: '50% 48%' }}
    >
      {/* Dynamic studio shadow underneath the physical book */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[min(80vw,780px)] h-16 rounded-full blur-2xl"
        style={{
          bottom: '10%',
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.88) 0%, rgba(198,163,107,0.08) 55%, transparent 80%)',
          opacity: motion.bookOpacity,
          transform: `scale(${0.85 + openSpreadVisible * 0.2})`,
        }}
      />

      {/* 3D Book Assembly */}
      <div
        className="relative w-[min(170vw,660px)] md:w-[min(88vw,940px)] h-[min(64vh,500px)] md:h-[min(68vh,560px)]"
        style={{
          ...bookTransformStyle,
          opacity: motion.bookOpacity,
        }}
      >
        {/* RIGHT PAPER-EDGE THICKNESS BLOCK (Visible on closed right edge & beneath unturned pages) */}
        <div
          aria-hidden="true"
          className="absolute inset-y-1 left-1/2 w-1/2 pointer-events-none"
          style={{
            transform: 'translateZ(-7px)',
            background:
              'linear-gradient(90deg, #1b181d 88%, #cfc4b4 94%, #a89b89 100%)',
            boxShadow:
              '6px 8px 18px rgba(0,0,0,0.6), inset -4px 0 8px rgba(0,0,0,0.45)',
            borderRight: '4px solid #b5a895',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-2 left-1/2 w-1/2 pointer-events-none"
          style={{
            transform: 'translateZ(-11px)',
            borderRight: '3px solid #8c7f6e',
          }}
        />

        {/* LEFT PAPER-EDGE THICKNESS BLOCK (Appears under turned pages when open) */}
        {openSpreadVisible > 0.05 && (
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-1 left-0 w-1/2 pointer-events-none"
            style={{
              transform: 'translateZ(-7px)',
              opacity: openSpreadVisible,
              background:
                'linear-gradient(270deg, #19161b 88%, #cfc4b4 95%, #9c8f7d 100%)',
              borderLeft: '4px solid #a89b89',
              boxShadow: '-6px 8px 18px rgba(0,0,0,0.55)',
            }}
          />
        )}

        {/* BACK HARDCOVER BASE */}
        <BookCover
          angleDeg={0}
          zIndex={0}
          translateZ={-14}
          variant="back"
        />

        {/* CENTRAL LEATHER SPINE CREASE */}
        <div
          aria-hidden="true"
          className="absolute top-[-6px] bottom-[-6px] left-1/2 -translate-x-1/2 w-5 pointer-events-none"
          style={{
            transform: 'translateX(-50%) translateZ(2px)',
            zIndex: 60 + total,
            background:
              'linear-gradient(90deg, rgba(10,9,12,0.82) 0%, rgba(198,163,107,0.18) 42%, rgba(16,15,18,0.92) 55%, rgba(10,9,12,0.82) 100%)',
            opacity: 0.35 + openSpreadVisible * 0.65,
          }}
        />

        {/* INDIVIDUAL TURNABLE LEAVES */}
        {pages.map((page, index) => (
          <BookPage
            key={page.id}
            page={page}
            nextPage={pages[index + 1]}
            leafIndex={index}
            totalLeaves={total}
            turnProgress={motion.leafTurns[index] ?? 0}
            bookCloseProgress={motion.bookClose}
            isActive={
              motion.activePageIndex === index &&
              motion.coverOpen > 0.7 &&
              motion.bookClose < 0.3
            }
            shouldLoad={Math.abs(motion.activePageIndex - index) <= 1}
            reducedMotion={reducedMotion}
          />
        ))}

        {/* FRONT HARDCOVER (Embossed title, hinged on spine) */}
        <BookCover
          angleDeg={coverAngle}
          zIndex={coverZIndex}
          translateZ={coverTranslateZ}
          variant="front"
          isClosing={motion.bookClose > 0.1}
        />
      </div>
    </div>
  )
}
