import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Book3D from './Book3D'
import { computeBookMotion, type BookMotionState } from './PageTurnController'
import { STORYBOOK_PAGES } from '../data/storybookPages'
import StorybookContent from './StorybookContent'

gsap.registerPlugin(ScrollTrigger)

interface StorybookSectionProps {
  reducedMotion: boolean
  isMobile: boolean
}

export default function StorybookSection({
  reducedMotion,
  isMobile,
}: StorybookSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const pages = STORYBOOK_PAGES
  const lastProgressRef = useRef(-1)

  const [motion, setMotion] = useState<BookMotionState>(() =>
    computeBookMotion(0, pages.length, isMobile),
  )

  // Scale scroll length dynamically for any variable number of pages
  const totalVh = useMemo(
    () => Math.max(360, 240 + pages.length * 75),
    [pages.length],
  )

  useEffect(() => {
    if (reducedMotion) return
    const el = sectionRef.current
    if (!el) return

    const updateFromProgress = (p: number) => {
      if (Math.abs(p - lastProgressRef.current) < 0.0005) return
      lastProgressRef.current = p
      setMotion(computeBookMotion(p, pages.length, isMobile))
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.25,
      onUpdate: (self) => updateFromProgress(self.progress),
    })

    updateFromProgress(st.progress)

    return () => {
      st.kill()
    }
  }, [isMobile, pages.length, reducedMotion])

  if (reducedMotion) {
    return (
      <section
        id="storybook"
        aria-label="The Rock N Roll Storybook"
        className="relative z-20 bg-obsidian text-ivory py-24 px-5 sm:px-8 md:px-14 border-t border-ivory/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-mono text-[11px] uppercase tracking-[0.36em] text-champagne mb-4">
              Studio Archive
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light text-ivory">
              THE ROCK N ROLL <span className="italic text-champagne">STORYBOOK</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pages.map((page) => (
              <div key={page.id} className="h-[460px] border border-champagne/20">
                <StorybookContent
                  page={page}
                  isActive={false}
                  shouldLoad={true}
                  reducedMotion={true}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const activePage = pages[motion.activePageIndex] ?? pages[0]
  const statusLabel =
    motion.phase === 'entering'
      ? 'The Storybook'
      : motion.phase === 'opening'
        ? 'Opening Cover'
        : motion.phase === 'closing' || motion.phase === 'closed'
          ? 'Chapter Complete'
          : `${activePage.chapterLabel} · ${activePage.heading}`

  return (
    <section
      id="storybook"
      ref={sectionRef}
      data-phase={motion.phase}
      data-page={motion.activePageIndex + 1}
      aria-label="The Rock N Roll Storybook"
      className="relative z-20 bg-obsidian text-ivory"
      style={{ height: `${totalVh}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Cinematic Studio Spotlight behind the Book */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: motion.spotlightOpacity,
            background: [
              'radial-gradient(ellipse 58% 54% at 50% 45%, rgba(198,163,107,0.16) 0%, rgba(119,75,92,0.08) 38%, rgba(16,15,18,0.96) 76%)',
              'radial-gradient(circle at 50% 15%, rgba(232,224,213,0.08) 0%, transparent 50%)',
            ].join(', '),
          }}
        />

        {/* Top Chapter Telemetry Bar */}
        <div className="relative z-30 pt-20 sm:pt-24 px-5 sm:px-8 md:px-14 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-champagne/85">
            {statusLabel}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ivory/45 tabular-nums">
            {String(motion.activePageIndex + 1).padStart(2, '0')} /{' '}
            {String(pages.length).padStart(2, '0')}
          </span>
        </div>

        {/* Central 3D Hardcover Book Stage */}
        <div className="relative z-20 flex-1 min-h-0 w-full flex items-center justify-center px-2 sm:px-6">
          <Book3D
            pages={pages}
            motion={motion}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Subtle Bottom Scroll Prompt */}
        <div className="relative z-30 pb-6 sm:pb-8 px-5 sm:px-8 md:px-14 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-ivory/45">
            {motion.phase === 'closed'
              ? 'Your Story Awaits'
              : 'Scroll to Turn Pages'}
          </span>
          <div className="flex items-center gap-1.5">
            {pages.map((p, idx) => (
              <span
                key={p.id}
                className={`h-1 transition-all duration-300 ${
                  idx === motion.activePageIndex &&
                  motion.coverOpen > 0.5 &&
                  motion.bookClose < 0.5
                    ? 'w-5 bg-champagne'
                    : 'w-1.5 bg-ivory/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Outro transition veil into darkness after closing */}
        {motion.outroDarkness > 0.005 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 bg-obsidian"
            style={{ opacity: motion.outroDarkness }}
          />
        )}
      </div>
    </section>
  )
}
