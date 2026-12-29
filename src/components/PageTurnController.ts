export interface BookMotionState {
  spotlightOpacity: number
  bookOpacity: number
  bookScale: number
  bookTiltX: number
  bookTiltY: number
  /** Horizontal shift (%) so closed cover centers cleanly, then centers open 2-page spread */
  bookCenterOffsetPct: number
  /** 0 = closed (0deg), 1 = fully open (-180deg) */
  coverOpen: number
  /** 0 = resting flat open, 1 = closing back shut over the turned stack */
  bookClose: number
  /** Per-leaf turn progress 0..1 */
  leafTurns: number[]
  /** 0..1 pull-back & fade into darkness after closing */
  outroDarkness: number
  /** Index of currently featured page (for lazy media loading) */
  activePageIndex: number
  /** True during opening/closing cover showcase */
  phase: 'entering' | 'opening' | 'reading' | 'closing' | 'closed'
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / Math.max(0.0001, e1 - e0))
  return t * t * (3 - 2 * t)
}

/**
 * Computes deterministic 3D book motion from normalized scroll progress [0..1]
 * across any variable number of pages (`pageCount >= 1`).
 */
export function computeBookMotion(
  rawProgress: number,
  pageCount: number,
  isMobile: boolean,
): BookMotionState {
  const p = clamp01(rawProgress)
  const safeCount = Math.max(1, pageCount)
  const turnCount = Math.max(0, safeCount - 1)

  // Normalized timeline segments:
  // 0.00 - 0.10 : Spotlight reveals closed hardcover book
  // 0.10 - 0.21 : Front hardcover opens (-180deg), revealing Page 01
  // 0.21 - 0.80 : Sequential page turns (variable count)
  // 0.80 - 0.84 : Brief pause on final spread
  // 0.84 - 0.93 : Hardcover closes smoothly over the book, showing embossed title
  // 0.93 - 1.00 : Camera slowly pulls back & fades into obsidian darkness
  const enterEnd = 0.1
  const openEnd = 0.21
  const turnsEnd = 0.8
  const pauseEnd = 0.84
  const closeEnd = 0.93

  const spotlightOpacity =
    p < enterEnd
      ? smoothstep(0.01, enterEnd, p)
      : p > closeEnd
        ? 1 - smoothstep(closeEnd, 1.0, p)
        : 1

  const bookOpacity =
    p < 0.08
      ? smoothstep(0.005, 0.08, p)
      : p > 0.94
        ? 1 - smoothstep(0.94, 1.0, p)
        : 1

  const coverOpen =
    p <= enterEnd ? 0 : p >= openEnd ? 1 : smoothstep(enterEnd, openEnd, p)

  const leafTurns = new Array<number>(safeCount).fill(0)
  if (turnCount > 0 && p > openEnd) {
    const turnSpan = turnsEnd - openEnd
    const perTurn = turnSpan / turnCount
    for (let i = 0; i < turnCount; i++) {
      const start = openEnd + i * perTurn
      // Leave a gentle settle dwell inside each chapter before the next page lifts
      const activeStart = start + perTurn * 0.18
      const activeEnd = start + perTurn * 0.92
      leafTurns[i] = smoothstep(activeStart, activeEnd, p)
    }
  }

  const bookClose =
    p <= pauseEnd ? 0 : p >= closeEnd ? 1 : smoothstep(pauseEnd, closeEnd, p)

  const outroDarkness = p <= closeEnd ? 0 : smoothstep(closeEnd, 1.0, p)

  // Openness factor (0 when closed, 1 when open) smoothly shifts the book center
  const openness = coverOpen * (1 - bookClose)

  // On desktop, closed cover sits on the right half of the spine (shift left -25% to center);
  // when open, the 2-page spread centers at 0%.
  // On mobile, we frame the right-hand active page cleanly centered (-25% when open? Wait:
  // the open container shows right-page at x: 50%..100%, so -25% centers the right page on mobile!).
  const bookCenterOffsetPct = isMobile
    ? -25
    : -25 + openness * 25

  // Camera scale & gentle perspective tilt
  const enterScale = p < enterEnd ? 0.88 + smoothstep(0, enterEnd, p) * 0.08 : 0.96
  const readingScale = 0.96 + openness * 0.04
  const closeScale =
    p > pauseEnd
      ? readingScale - smoothstep(pauseEnd, 1.0, p) * 0.16
      : readingScale
  const bookScale = p < enterEnd ? enterScale : closeScale

  const bookTiltX = 14 - openness * 6 + outroDarkness * 6
  const bookTiltY = -8 * (1 - openness) + outroDarkness * 5

  // Active page index for lazy media loading & chapter indicator
  let activePageIndex = 0
  for (let i = 0; i < turnCount; i++) {
    if (leafTurns[i] > 0.5) activePageIndex = i + 1
  }

  let phase: BookMotionState['phase'] = 'reading'
  if (p < enterEnd) phase = 'entering'
  else if (p < openEnd) phase = 'opening'
  else if (p >= pauseEnd && p < closeEnd) phase = 'closing'
  else if (p >= closeEnd) phase = 'closed'

  return {
    spotlightOpacity,
    bookOpacity,
    bookScale,
    bookTiltX,
    bookTiltY,
    bookCenterOffsetPct,
    coverOpen,
    bookClose,
    leafTurns,
    outroDarkness,
    activePageIndex,
    phase,
  }
}
