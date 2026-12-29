import { useEffect, useRef } from 'react'
import { FRAME_DIMENSIONS, type SequenceId } from '../lib/sequences'
import type { ImageSequenceHandle } from '../hooks/useImageSequence'

interface PerformanceStageProps {
  getFrame: ImageSequenceHandle['getFrame']
  prioritize: ImageSequenceHandle['prioritize']
  isMobile: boolean
  reducedMotion: boolean
}

// Set true to bring back the giant words; they cost smoothness.
const SHOW_BACKGROUND_WORDS: boolean = false

type ChapterAct = 'hero' | 'movement' | 'sound' | 'connection'
type RevealMode = 'none' | 'radialLight' | 'splitCurtain'

interface ComputedStage {
  act: ChapterAct
  actProgress: number
  primarySeq: SequenceId
  primaryProgress: number
  revealMode: RevealMode
  revealProgress: number // 0 = closed/dark, 1 = fully unveiled
  zoom: number
  darken: number
  warmth: number
  active: boolean
  bgWord: string
  bgAlpha: number
  bgParallaxX: number
  bgParallaxY: number
  bgScale: number
  bgTilt: number
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0))
  return t * t * (3 - 2 * t)
}

/**
 * Computes scroll-driven state with composition-aware scene transitions:
 * Instead of naive crossfades that cause double-exposure ghosting between
 * differently framed performers, each scene closes into controlled studio shadow
 * and the next chapter opens via a directional light / curtain reveal.
 */
function computeStageFromDOM(vh: number): ComputedStage {
  const heroEl = document.getElementById('home')
  const danceEl = document.getElementById('dance')
  const musicEl = document.getElementById('music')
  const duoEl = document.getElementById('connection')

  if (!heroEl || !danceEl || !musicEl || !duoEl) {
    return {
      act: 'hero',
      actProgress: 0,
      primarySeq: 'dance',
      primaryProgress: 0,
      revealMode: 'none',
      revealProgress: 1,
      zoom: 1.03,
      darken: 0.06,
      warmth: 0.12,
      active: true,
      bgWord: 'RHYTHM',
      bgAlpha: 1,
      bgParallaxX: 0,
      bgParallaxY: 0,
      bgScale: 1,
      bgTilt: 0,
    }
  }

  const heroTop = heroEl.getBoundingClientRect().top
  const danceTop = danceEl.getBoundingClientRect().top
  const musicTop = musicEl.getBoundingClientRect().top
  const duoRect = duoEl.getBoundingClientRect()
  const duoTop = duoRect.top
  const duoBottom = duoRect.bottom
  const active = duoBottom > -120

  // ACT 0: QUIET OPENING -> WARM SPOTLIGHT REVEAL (first ~100vh) -> DANCE BEGINS
  if (danceTop > 0) {
    const p = clamp01(-heroTop / Math.max(1, danceTop - heroTop))
    // First ~1 screen height (~48% of #home) opens the spotlight onto frame 0;
    // only after the reveal completes does her dance advance (0 -> 0.24).
    const revealEnd = 0.48
    const revealProgress = p <= 0.02 ? 0 : smoothstep(0.02, revealEnd, p)
    const danceAfterReveal = p > revealEnd ? (p - revealEnd) / (1 - revealEnd) : 0
    const wordFadeOut = p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1
    return {
      act: 'hero',
      actProgress: p,
      primarySeq: 'dance',
      primaryProgress: danceAfterReveal * 0.24,
      revealMode: revealProgress < 0.995 ? 'radialLight' : 'none',
      revealProgress,
      zoom: 1.02 + danceAfterReveal * 0.01,
      darken: (1 - revealProgress) * 0.15 + 0.04,
      warmth: 0.12 + revealProgress * 0.08,
      active,
      bgWord: 'RHYTHM',
      bgAlpha: wordFadeOut * revealProgress,
      bgParallaxX: (0.5 - p) * 34,
      bgParallaxY: (0.5 - p) * 40,
      bgScale: 0.96 + p * 0.07,
      bgTilt: -0.02 + p * 0.02,
    }
  }

  // ACT 1: THE MOVEMENT (Solo Dancer -> controlled studio shadow exit)
  if (musicTop > 0) {
    const p = clamp01(-danceTop / Math.max(1, musicTop - danceTop))
    // Scene exit: gently dims stage into obsidian blackout at p > 0.82
    const exitClose = p > 0.82 ? smoothstep(0.82, 0.99, p) : 0
    const wordAlpha = p < 0.12 ? smoothstep(0, 0.12, p) : 1 - exitClose
    return {
      act: 'movement',
      actProgress: p,
      primarySeq: 'dance',
      primaryProgress: 0.24 + Math.min(1, p / 0.9) * 0.76,
      revealMode: exitClose > 0 ? 'radialLight' : 'none',
      revealProgress: 1 - exitClose * 0.92,
      zoom: 1.02 + Math.sin(p * Math.PI) * 0.03 - exitClose * 0.03,
      darken: 0.06 + exitClose * 0.88,
      warmth: 0.16 + p * 0.14,
      active,
      bgWord: 'MOVEMENT',
      bgAlpha: wordAlpha,
      bgParallaxX: 68 - p * 136,
      bgParallaxY: 32 - p * 64,
      bgScale: 0.94 + p * 0.12,
      bgTilt: 0.025 - p * 0.05,
    }
  }

  // ACT 2: THE SOUND (Directional amber spotlight reveal -> Guitarist -> split-iris exit)
  if (duoTop > 0) {
    const p = clamp01(-musicTop / Math.max(1, duoTop - musicTop))
    const entryOpen = p < 0.2 ? smoothstep(0.01, 0.2, p) : 1
    const exitClose = p > 0.82 ? smoothstep(0.82, 0.99, p) : 0

    let revealMode: RevealMode = 'none'
    let revealProgress = 1
    if (p < 0.2) {
      revealMode = 'radialLight'
      revealProgress = entryOpen
    } else if (p > 0.82) {
      revealMode = 'splitCurtain'
      revealProgress = 1 - exitClose * 0.92
    }

    const darken =
      (p < 0.2 ? (1 - entryOpen) * 0.86 : 0.06) + exitClose * 0.86
    const wordAlpha = Math.min(entryOpen, 1 - exitClose)

    return {
      act: 'sound',
      actProgress: p,
      primarySeq: 'music',
      primaryProgress: Math.min(1, p / 0.92),
      revealMode,
      revealProgress,
      zoom: 1.0 + p * 0.045,
      darken,
      warmth: 0.42 + p * 0.28,
      active,
      bgWord: 'SOUND',
      bgAlpha: wordAlpha,
      bgParallaxX: -62 + p * 124,
      bgParallaxY: 30 - p * 60,
      bgScale: 0.95 + p * 0.11,
      bgTilt: -0.025 + p * 0.05,
    }
  }

  // ACT 3: THE CONNECTION (Center-outward split curtain opens onto Dancer + Guitarist)
  const duoRange = Math.max(1, duoRect.height - vh)
  const p = clamp01(-duoTop / duoRange)
  const entryOpen = p < 0.2 ? smoothstep(0.01, 0.2, p) : 1
  // Let performance conclude cleanly, then gradually fade to #100F12 before the Storybook spotlight
  const outroDarken = p > 0.84 ? smoothstep(0.84, 0.99, p) * 0.96 : 0
  const darken = (p < 0.2 ? (1 - entryOpen) * 0.82 : 0.05) + outroDarken

  return {
    act: 'connection',
    actProgress: p,
    primarySeq: 'duo',
    primaryProgress: Math.min(1, p / 0.92),
    revealMode: p < 0.2 ? 'splitCurtain' : 'none',
    revealProgress: entryOpen,
    zoom: 1.0 + p * 0.045,
    darken,
    warmth: 0.72,
    active,
    bgWord: 'CONNECTION',
    bgAlpha: entryOpen * (1 - outroDarken),
    bgParallaxX: 34 - p * 68,
    bgParallaxY: 22 - p * 44,
    bgScale: 0.95 + p * 0.1,
    bgTilt: 0.018 - p * 0.036,
  }
}

/**
 * Spatial dark-core protection strictly inside illuminated outer performer edges
 * so dark garments (maroon dress folds, guitarist's black shirt, guitar shadow rim)
 * never let background typography bleed through.
 */
function performerCoreProtection(seq: SequenceId, vx: number, vy: number): number {
  const plateau = (dx: number, dy: number, strength: number) => {
    const d2 = dx * dx + dy * dy
    if (d2 >= 1) return 0
    if (d2 <= 0.48) return strength
    return ((1 - d2) / 0.52) * strength
  }

  if (seq === 'dance') {
    return plateau((vx - 0.5) / 0.095, (vy - 0.48) / 0.32, 0.98)
  }
  if (seq === 'music') {
    // Broadened slightly left & down to cover dark upper-left guitar rim & forearm shadow
    const torso = plateau((vx - 0.485) / 0.148, (vy - 0.49) / 0.31, 0.99)
    const guitar = plateau((vx - 0.44) / 0.13, (vy - 0.53) / 0.16, 0.97)
    return Math.max(torso, guitar)
  }
  const cL = plateau((vx - 0.245) / 0.082, (vy - 0.48) / 0.28, 0.97)
  const cR = plateau((vx - 0.755) / 0.105, (vy - 0.47) / 0.27, 0.98)
  return Math.max(cL, cR)
}

function inPerformerBounds(seq: SequenceId, vx: number, vy: number): boolean {
  if (seq === 'dance') return vx > 0.26 && vx < 0.74 && vy > 0.07 && vy < 0.94
  if (seq === 'music') return vx > 0.27 && vx < 0.75 && vy > 0.08 && vy < 0.96
  return (
    (vx > 0.14 && vx < 0.44 && vy > 0.11 && vy < 0.92) ||
    (vx > 0.61 && vx < 0.89 && vy > 0.17 && vy < 0.94)
  )
}

export default function PerformanceStage({
  getFrame,
  prioritize,
  isMobile,
  reducedMotion,
}: PerformanceStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const dims = isMobile ? FRAME_DIMENSIONS.mobile : FRAME_DIMENSIONS.desktop
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)

    const MW = 160
    const MH = 90
    const matteCanvas = document.createElement('canvas')
    matteCanvas.width = MW
    matteCanvas.height = MH
    const matteCtx = matteCanvas.getContext('2d', { willReadFrequently: true })

    const textCanvas = document.createElement('canvas')
    const textCtx = textCanvas.getContext('2d')

    let w = 0
    let h = 0
    let raf = 0
    let ticks = 0
    let lastKey = ''
    let prioritizedMusic = false
    let prioritizedDuo = false
    let fontsReady = false
    document.fonts?.ready.then(() => {
      fontsReady = true
    })

    const smooth = {
      primarySeq: 'dance' as SequenceId,
      primaryProgress: 0,
      revealProgress: 0,
      zoom: 1.02,
      darken: 0.19,
      warmth: 0.12,
      bgAlpha: 0,
      bgParallaxX: 0,
      bgParallaxY: 0,
      bgScale: 1,
      bgTilt: 0,
    }

    const resize = () => {
      w = Math.max(1, window.innerWidth)
      h = Math.max(1, window.innerHeight)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      textCanvas.width = w
      textCanvas.height = h
    }

    resize()
    window.addEventListener('resize', resize)

    const getTransformRect = (
      img: HTMLImageElement,
      seq: SequenceId,
      zoom: number,
    ) => {
      const imgW = img.naturalWidth || dims.width
      const imgH = img.naturalHeight || dims.height
      const isPortraitViewport = w / h < 1.1
      // Share of the frame width the performers need; it must stay on screen.
      const span = seq === 'duo' ? 0.82 : seq === 'music' ? 0.44 : 0.56
      const coverScale = Math.max(w / imgW, h / imgH)
      const baseScale = isPortraitViewport ? Math.min(coverScale, w / (imgW * span)) : coverScale

      const scale = baseScale * zoom
      const dw = imgW * scale
      const dh = imgH * scale
      const dx = (w - dw) / 2
      const portraitShift = isPortraitViewport ? -h * 0.08 : 0
      const dy = (h - dh) / 2 + portraitShift
      return { dx, dy, dw, dh }
    }

    const drawGiantWord = (
      tCtx: CanvasRenderingContext2D,
      word: string,
      alpha: number,
      parallaxX: number,
      parallaxY: number,
      scale: number,
      tilt: number,
    ) => {
      if (alpha <= 0.005) return
      const fontFamily = fontsReady
        ? '"Cormorant Garamond", Georgia, serif'
        : 'Georgia, serif'

      // Dynamically fit ultra-long words like CONNECTION cleanly across wide stage
      const baseFactor = word.length >= 10 ? 0.142 : word.length >= 8 ? 0.172 : 0.21
      const baseSize =
        w < 640
          ? w * (word.length >= 10 ? 0.17 : 0.24)
          : Math.min(w * baseFactor, 290)

      tCtx.save()
      tCtx.translate(w / 2 + parallaxX, h * 0.44 + parallaxY)
      tCtx.transform(scale, tilt * 0.45, tilt, scale, 0, 0)
      tCtx.font = `300 ${Math.round(baseSize)}px ${fontFamily}`
      tCtx.textAlign = 'center'
      tCtx.textBaseline = 'middle'

      tCtx.fillStyle = `rgba(198, 163, 107, ${0.24 * alpha})`
      tCtx.fillText(word, 0, 0)

      tCtx.strokeStyle = `rgba(232, 224, 213, ${0.11 * alpha})`
      tCtx.lineWidth = 1
      tCtx.strokeText(word, 3, 2)
      tCtx.restore()
    }

    const buildPerformerOcclusionMatte = (
      activeImg: HTMLImageElement | null,
      seq: SequenceId,
      zoom: number,
    ) => {
      if (!matteCtx || !activeImg) return false

      const { dx, dy, dw, dh } = getTransformRect(activeImg, seq, zoom)
      const sx = (dx / w) * MW
      const sy = (dy / h) * MH
      const sw = (dw / w) * MW
      const sh = (dh / h) * MH

      matteCtx.clearRect(0, 0, MW, MH)
      matteCtx.drawImage(activeImg, sx, sy, sw, sh)

      const frameData = matteCtx.getImageData(0, 0, MW, MH)
      const data = frameData.data

      for (let py = 0; py < MH; py++) {
        const vy = (py - sy) / Math.max(1, sh)
        const rowOffset = py * MW
        for (let px = 0; px < MW; px++) {
          const vx = (px - sx) / Math.max(1, sw)
          const i = (rowOffset + px) * 4
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          const weightedR = r * 1.16
          const maxRGB = weightedR > g ? (weightedR > b ? weightedR : b) : g > b ? g : b

          let occ = 0
          if (inPerformerBounds(seq, vx, vy)) {
            const lumaOcc = smoothstep(22, 44, maxRGB)
            const coreOcc = performerCoreProtection(seq, vx, vy)
            occ = lumaOcc > coreOcc ? lumaOcc : coreOcc
          } else {
            occ = vy > 0.78 ? smoothstep(75, 130, maxRGB) * 0.45 : 0
          }

          data[i] = 0
          data[i + 1] = 0
          data[i + 2] = 0
          data[i + 3] = Math.round(occ * 255)
        }
      }

      matteCtx.putImageData(frameData, 0, 0)
      return true
    }

    const applyDirectionalMask = (
      mode: RevealMode,
      progress: number,
    ) => {
      if (mode === 'none' || progress >= 0.995) return

      if (mode === 'radialLight') {
        if (progress <= 0.005) {
          ctx.fillStyle = '#100F12'
          ctx.fillRect(0, 0, w, h)
          return
        }
        // Soft warm spotlight opening from the centre to reveal the dancer
        const isPortrait = w / h < 1.1
        const cx = w * 0.5
        const cy = h * (isPortrait ? 0.42 : 0.48)
        const maxR = Math.hypot(w, h) * 0.72
        const r = Math.max(2, maxR * progress)
        const grad = ctx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r)
        const warmGlow = 0.22 * (1 - progress * 0.75)
        grad.addColorStop(0, 'rgba(16, 15, 18, 0)')
        grad.addColorStop(0.55, `rgba(198, 163, 107, ${warmGlow.toFixed(3)})`)
        grad.addColorStop(0.82, 'rgba(16, 15, 18, 0.72)')
        grad.addColorStop(1, 'rgba(16, 15, 18, 1)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)
      } else if (mode === 'splitCurtain') {
        // Symmetrical center-outward stage curtain reveal for The Connection
        const halfOpen = (w * 0.52) * progress
        const leftEdge = Math.max(0, w * 0.5 - halfOpen)
        const rightEdge = Math.min(w, w * 0.5 + halfOpen)

        const feather = Math.max(24, w * 0.08)
        if (leftEdge > 0) {
          const gL = ctx.createLinearGradient(leftEdge - feather, 0, leftEdge + feather, 0)
          gL.addColorStop(0, 'rgba(16, 15, 18, 1)')
          gL.addColorStop(1, 'rgba(16, 15, 18, 0)')
          ctx.fillStyle = gL
          ctx.fillRect(0, 0, leftEdge + feather, h)
        }
        if (rightEdge < w) {
          const gR = ctx.createLinearGradient(rightEdge - feather, 0, rightEdge + feather, 0)
          gR.addColorStop(0, 'rgba(16, 15, 18, 0)')
          gR.addColorStop(1, 'rgba(16, 15, 18, 1)')
          ctx.fillStyle = gR
          ctx.fillRect(rightEdge - feather, 0, w - (rightEdge - feather), h)
        }
      }
    }

    const render = () => {
      const target = computeStageFromDOM(h || window.innerHeight || 1)

      if (!prioritizedMusic && target.act === 'movement' && target.actProgress > 0.35) {
        prioritizedMusic = true
        prioritize('music')
      }
      if (!prioritizedDuo && target.act === 'sound' && target.actProgress > 0.35) {
        prioritizedDuo = true
        prioritize('duo')
      }

      if (canvas.parentElement) {
        canvas.parentElement.style.visibility = target.active ? 'visible' : 'hidden'
      }

      if (target.primarySeq !== smooth.primarySeq) {
        smooth.primaryProgress = target.primaryProgress
        smooth.primarySeq = target.primarySeq
        smooth.revealProgress = target.revealProgress
      } else {
        smooth.primaryProgress = reducedMotion
          ? target.primaryProgress
          : lerp(smooth.primaryProgress, target.primaryProgress, 0.32)
        smooth.revealProgress = reducedMotion
          ? target.revealProgress
          : lerp(smooth.revealProgress, target.revealProgress, 0.28)
      }

      smooth.zoom = reducedMotion ? 1 : lerp(smooth.zoom, target.zoom, 0.18)
      smooth.darken = lerp(smooth.darken, target.darken, 0.24)
      smooth.warmth = lerp(smooth.warmth, target.warmth, 0.18)
      smooth.bgAlpha = lerp(smooth.bgAlpha, target.bgAlpha, 0.22)
      smooth.bgParallaxX = lerp(smooth.bgParallaxX, target.bgParallaxX, 0.14)
      smooth.bgParallaxY = lerp(smooth.bgParallaxY, target.bgParallaxY, 0.14)
      smooth.bgScale = lerp(smooth.bgScale, target.bgScale, 0.14)
      smooth.bgTilt = lerp(smooth.bgTilt, target.bgTilt, 0.14)

      ticks++
      canvas.dataset.seq = target.primarySeq
      canvas.dataset.progress = smooth.primaryProgress.toFixed(3)
      canvas.dataset.reveal = smooth.revealProgress.toFixed(2)
      canvas.dataset.ticks = String(ticks)
      canvas.dataset.bgword = target.bgWord

      const current = getFrame(target.primarySeq, smooth.primaryProgress)
      const key = [current?.src, w, h, canvas.width, fontsReady, target.bgWord, target.revealMode,
        ...Object.values(smooth).map((v) => (typeof v === 'number' ? v.toFixed(3) : v))].join()
      const changed = key !== lastKey
      lastKey = key

      if (target.active && changed) {
        ctx.fillStyle = '#100F12'
        ctx.fillRect(0, 0, w, h)

        const img = getFrame(target.primarySeq, smooth.primaryProgress)
        if (img) {
          const { dx, dy, dw, dh } = getTransformRect(img, target.primarySeq, smooth.zoom)
          ctx.drawImage(img, dx, dy, dw, dh)
          if (dy > 0) {
            for (const [edge, dir] of [[dy, 1], [dy + dh, -1]]) {
              const fade = ctx.createLinearGradient(0, edge, 0, edge + dir * dh * 0.18)
              fade.addColorStop(0, '#100F12')
              fade.addColorStop(1, 'rgba(16, 15, 18, 0)')
              ctx.fillStyle = fade
              ctx.fillRect(0, Math.min(edge, edge + dir * dh * 0.18) - 1, w, dh * 0.18 + 2)
            }
          }
        }

        // LAYER 1: Oversized Background Typography masked behind performers
        if (SHOW_BACKGROUND_WORDS && textCtx && !reducedMotion && smooth.bgAlpha > 0.01) {
          textCtx.clearRect(0, 0, w, h)
          drawGiantWord(
            textCtx,
            target.bgWord,
            smooth.bgAlpha,
            smooth.bgParallaxX,
            smooth.bgParallaxY,
            smooth.bgScale,
            smooth.bgTilt,
          )

          if (buildPerformerOcclusionMatte(img, target.primarySeq, smooth.zoom)) {
            textCtx.save()
            textCtx.globalCompositeOperation = 'destination-out'
            textCtx.imageSmoothingEnabled = true
            textCtx.drawImage(matteCanvas, 0, 0, w, h)
            textCtx.restore()
          }

          ctx.drawImage(textCanvas, 0, 0, w, h)
        }

        // Atmospheric warm studio spotlight tint
        if (smooth.warmth > 0.01) {
          const grad = ctx.createRadialGradient(
            w * 0.15,
            h * 0.18,
            w * 0.04,
            w * 0.45,
            h * 0.5,
            w * 0.85,
          )
          grad.addColorStop(0, `rgba(198, 163, 107, ${0.12 * smooth.warmth})`)
          grad.addColorStop(0.55, `rgba(119, 75, 92, ${0.06 * smooth.warmth})`)
          grad.addColorStop(1, 'rgba(16, 15, 18, 0)')
          ctx.fillStyle = grad
          ctx.fillRect(0, 0, w, h)
        }

        const edgeGrad = ctx.createLinearGradient(0, 0, 0, h)
        edgeGrad.addColorStop(0, 'rgba(16, 15, 18, 0.65)')
        edgeGrad.addColorStop(0.18, 'rgba(16, 15, 18, 0)')
        edgeGrad.addColorStop(0.82, 'rgba(16, 15, 18, 0)')
        edgeGrad.addColorStop(1, 'rgba(16, 15, 18, 0.82)')
        ctx.fillStyle = edgeGrad
        ctx.fillRect(0, 0, w, h)

        // Composition-aware directional mask reveal / lighting transition (zero ghosting)
        applyDirectionalMask(target.revealMode, smooth.revealProgress)

        if (smooth.darken > 0.002) {
          ctx.fillStyle = `rgba(16, 15, 18, ${smooth.darken})`
          ctx.fillRect(0, 0, w, h)
        }
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [getFrame, prioritize, isMobile, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full pointer-events-none"
    />
  )
}
