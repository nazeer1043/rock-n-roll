import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PerformanceStage from './PerformanceStage'
import type { ImageSequenceHandle } from '../hooks/useImageSequence'
import { STUDIO_CONTENT } from '../data/studioContent'
import { SEQUENCES } from '../lib/sequences'

gsap.registerPlugin(ScrollTrigger)

interface StorySectionProps {
  sequenceHandle: ImageSequenceHandle
  reducedMotion: boolean
  onNavigate: (href: string) => void
}

export default function StorySection({
  sequenceHandle,
  reducedMotion,
}: StorySectionProps) {
  const { getFrame, isMobile, prioritize } = sequenceHandle

  const heroRef = useRef<HTMLElement>(null)
  const danceRef = useRef<HTMLElement>(null)
  const musicRef = useRef<HTMLElement>(null)
  const duoRef = useRef<HTMLElement>(null)

  const openingRef = useRef<HTMLDivElement>(null)

  const danceMidRef = useRef<HTMLDivElement>(null)
  const danceSupportRef = useRef<HTMLDivElement>(null)
  const danceFgRef = useRef<HTMLDivElement>(null)
  const danceRuleRef = useRef<HTMLDivElement>(null)

  const musicMidRef = useRef<HTMLDivElement>(null)
  const musicSupportRef = useRef<HTMLDivElement>(null)
  const musicFgRef = useRef<HTMLDivElement>(null)
  const musicRuleRef = useRef<HTMLDivElement>(null)

  const duoMidRef = useRef<HTMLDivElement>(null)
  const duoFgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return

    const heroEl = heroRef.current
    const danceEl = danceRef.current
    const musicEl = musicRef.current
    const duoEl = duoRef.current
    if (!heroEl || !danceEl || !musicEl || !duoEl) return

    const triggers: ScrollTrigger[] = []

    // QUIET OPENING: headline & "Scroll to begin" fade out during the ~100vh spotlight reveal
    if (openingRef.current) {
      const openingTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: '+=100%',
          scrub: 0.35,
        },
      })
      openingTl.to(
        openingRef.current,
        { opacity: 0, y: -24, scale: 0.985, ease: 'power1.out' },
        0,
      )
      if (openingTl.scrollTrigger) triggers.push(openingTl.scrollTrigger)
    }

    const buildChapterDepth = (
      sectionEl: HTMLElement,
      midEl: HTMLDivElement | null,
      supportEl: HTMLDivElement | null,
      fgEl: HTMLDivElement | null,
      ruleEl: HTMLDivElement | null,
      direction: 'left' | 'right' | 'center',
    ) => {
      if (!midEl) return
      const enterX = direction === 'left' ? -38 : direction === 'right' ? 38 : 0
      const enterRotY = direction === 'left' ? 7 : direction === 'right' ? -7 : 0
      const exitX = direction === 'left' ? -18 : direction === 'right' ? 18 : 0

      gsap.set(midEl, {
        opacity: 0,
        x: enterX,
        y: 26,
        rotateY: enterRotY,
        rotateX: 7,
        scale: 0.96,
        transformPerspective: 1200,
        transformOrigin: direction === 'right' ? 'right center' : 'left center',
      })

      if (supportEl) {
        gsap.set(supportEl, {
          opacity: 0,
          x: direction === 'left' ? 28 : -28,
          y: 36,
        })
      }
      if (fgEl) {
        gsap.set(fgEl, { opacity: 0, y: 24 })
      }
      if (ruleEl) {
        gsap.set(ruleEl, {
          scaleX: 0,
          transformOrigin: direction === 'right' ? 'right center' : 'left center',
        })
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 60%',
          end: 'bottom 24%',
          scrub: 0.5,
        },
      })

      // Midground headline reveal & slow scale glide
      tl.to(
        midEl,
        {
          opacity: 1,
          x: 0,
          y: 6,
          rotateY: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.22,
          ease: 'power2.out',
        },
        0,
      )
        .to(midEl, { y: -6, scale: 1.02, duration: 0.52, ease: 'none' }, 0.22)
        .to(
          midEl,
          {
            opacity: 0,
            x: exitX,
            y: -12,
            rotateX: -4,
            duration: 0.2,
            ease: 'power2.in',
          },
          0.74,
        )

      // Opposite-side supporting prose enters slightly offset in time for editorial balance
      if (supportEl) {
        tl.to(supportEl, { opacity: 1, x: 0, y: 8, duration: 0.22, ease: 'power2.out' }, 0.08)
          .to(supportEl, { y: -14, duration: 0.46, ease: 'none' }, 0.3)
          .to(supportEl, { opacity: 0, y: -26, duration: 0.18, ease: 'power2.in' }, 0.76)
      }

      // Foreground layer moves faster across the frame while staying cleanly below navbar
      if (fgEl) {
        tl.to(fgEl, { opacity: 1, y: 6, duration: 0.2, ease: 'power2.out' }, 0.02)
          .to(fgEl, { y: -4, duration: 0.52, ease: 'none' }, 0.22)
          .to(fgEl, { opacity: 0, y: -14, duration: 0.2, ease: 'power2.in' }, 0.74)
      }

      if (ruleEl) {
        tl.to(ruleEl, { scaleX: 1, duration: 0.24, ease: 'power2.out' }, 0.06)
          .to(ruleEl, { scaleX: 0.3, opacity: 0.2, duration: 0.2, ease: 'power2.in' }, 0.74)
      }

      if (tl.scrollTrigger) triggers.push(tl.scrollTrigger)
    }

    buildChapterDepth(
      danceEl,
      danceMidRef.current,
      danceSupportRef.current,
      danceFgRef.current,
      danceRuleRef.current,
      'left',
    )
    buildChapterDepth(
      musicEl,
      musicMidRef.current,
      musicSupportRef.current,
      musicFgRef.current,
      musicRuleRef.current,
      'right',
    )
    buildChapterDepth(duoEl, duoMidRef.current, null, duoFgRef.current, null, 'center')

    return () => {
      triggers.forEach((st) => st.kill())
    }
  }, [reducedMotion])

  if (reducedMotion) {
    return (
      <div>
        {[
          {
            id: 'home',
            poster: SEQUENCES.dance.poster,
            kicker: STUDIO_CONTENT.hero.kicker,
            title: 'Where music finds movement.',
            body: STUDIO_CONTENT.hero.supporting,
            isHero: true,
          },
          {
            id: 'dance',
            poster: SEQUENCES.dance.poster,
            kicker: STUDIO_CONTENT.chapters.movement.label,
            title: STUDIO_CONTENT.chapters.movement.headline,
            body: STUDIO_CONTENT.chapters.movement.body,
          },
          {
            id: 'music',
            poster: SEQUENCES.music.poster,
            kicker: STUDIO_CONTENT.chapters.sound.label,
            title: STUDIO_CONTENT.chapters.sound.headline,
            body: STUDIO_CONTENT.chapters.sound.body,
          },
          {
            id: 'connection',
            poster: SEQUENCES.duo.poster,
            kicker: STUDIO_CONTENT.chapters.connection.label,
            title: STUDIO_CONTENT.chapters.connection.headline,
            body: STUDIO_CONTENT.chapters.connection.body,
          },
        ].map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="relative min-h-[85vh] flex items-end px-6 sm:px-10 md:px-16 py-20 overflow-hidden bg-obsidian"
          >
            <img
              src={item.poster}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,15,18,0.45) 0%, rgba(16,15,18,0.85) 100%)',
              }}
            />
            <div className="relative z-10 max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-champagne mb-4">
                {item.kicker}
              </p>
              {item.isHero ? (
                <h1 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-light leading-[0.95] tracking-tight text-ivory">
                  {item.title}
                </h1>
              ) : (
                <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[0.98] tracking-tight text-ivory">
                  {item.title}
                </h2>
              )}
              <p className="mt-5 text-base md:text-lg font-light text-ivory/80 max-w-xl leading-relaxed">
                {item.body}
              </p>
            </div>
          </section>
        ))}
      </div>
    )
  }

  return (
    <div className="relative bg-obsidian">
      {/* Persistent Fixed Stage Canvas (Layer 0 Footage + Layer 1 Occluded Giant Background Typography) */}
      <div className="fixed inset-0 h-screen w-full overflow-hidden pointer-events-none z-0">
        <PerformanceStage
          getFrame={getFrame}
          prioritize={prioritize}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              'radial-gradient(ellipse 70% 70% at 10% 88%, rgba(16,15,18,0.72) 0%, rgba(16,15,18,0.28) 45%, transparent 75%)',
              'radial-gradient(ellipse 60% 60% at 90% 50%, rgba(16,15,18,0.52) 0%, transparent 65%)',
            ].join(', '),
          }}
        />
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Overlay Scroll Chapters (Layer 2 Midground 3D Headlines + Layer 3 Foreground Parallax) */}
      <div className="relative z-10">
        {/* SECTION 01 — QUIET OPENING & REVEAL (no repeated headline after reveal) */}
        <section
          id="home"
          ref={heroRef}
          className="relative min-h-[210vh]"
        >
          <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 text-center pointer-events-none">
            <div ref={openingRef} className="max-w-4xl flex flex-col items-center">
              <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-light leading-[1.02] tracking-[-0.02em] text-ivory">
                Where music finds{' '}
                <span className="italic text-champagne">movement.</span>
              </h1>
              <p className="mt-8 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-ivory/65">
                Scroll to begin
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 02 — THE MOVEMENT (Left headline + Right-aligned supporting copy) */}
        <section id="dance" ref={danceRef} className="relative min-h-[215vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-between px-5 sm:px-8 md:px-14 pt-24 pb-10 pointer-events-none">
            <div ref={danceFgRef} className="flex items-center justify-between">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-champagne/90">
                01 · The Art of Movement
              </span>
              <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.32em] text-ivory/45">
                Rajahmundry, India
              </span>
            </div>

            <div className="mt-auto mb-6 md:my-auto grid grid-cols-1 md:grid-cols-12 items-end gap-8">
              {/* Left Midground Sculptural Headline */}
              <div ref={danceMidRef} className="md:col-span-6 max-w-lg">
                <div ref={danceRuleRef} className="h-px w-28 bg-champagne/65 mb-5" />
                <h2 className="font-editorial text-4xl sm:text-5xl md:text-[4.4rem] font-light leading-[0.9] tracking-[-0.02em] text-ivory drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
                  <span className="block">EVERY</span>
                  <span className="block pl-5 sm:pl-10 italic text-champagne/95">
                    MOVEMENT
                  </span>
                  <span className="block">HAS A STORY.</span>
                </h2>
                <p className="mt-5 md:hidden text-sm font-light text-ivory/82 leading-relaxed max-w-xs drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  {STUDIO_CONTENT.chapters.movement.body}
                </p>
              </div>

              {/* Right-aligned supporting editorial prose on Desktop (opposing balance across dancer) */}
              <div
                ref={danceSupportRef}
                className="hidden md:flex md:col-span-6 flex-col items-end text-right pb-2"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-champagne/75 mb-3">
                  {STUDIO_CONTENT.chapters.movement.note}
                </span>
                <p className="text-sm lg:text-base font-light text-ivory/82 leading-relaxed max-w-xs drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                  {STUDIO_CONTENT.chapters.movement.body}
                </p>
              </div>
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-ivory/45">
              Dance / Discipline / Presence
            </div>
          </div>
        </section>

        {/* SECTION 03 — THE SOUND (Right-aligned headline + Left-aligned supporting copy) */}
        <section id="music" ref={musicRef} className="relative min-h-[225vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-between px-5 sm:px-8 md:px-14 pt-24 pb-10 pointer-events-none">
            <div ref={musicFgRef} className="flex items-center justify-between">
              <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.34em] text-ivory/45">
                Dance / Music / Expression
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-champagne/90 md:ml-auto">
                02 · The Language of Music
              </span>
            </div>

            <div className="mt-auto mb-6 md:my-auto grid grid-cols-1 md:grid-cols-12 items-end gap-8">
              {/* Left-aligned supporting prose on Desktop (balances seated guitarist in center) */}
              <div
                ref={musicSupportRef}
                className="hidden md:flex md:col-span-4 flex-col items-start text-left pb-2"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-champagne/75 mb-3">
                  {STUDIO_CONTENT.chapters.sound.note}
                </span>
                <p className="text-sm lg:text-base font-light text-ivory/82 leading-relaxed max-w-xs drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                  {STUDIO_CONTENT.chapters.sound.body}
                </p>
              </div>

              {/* Right-aligned sculptural headline */}
              <div
                ref={musicMidRef}
                className="md:col-span-8 md:ml-auto max-w-md md:text-right flex flex-col md:items-end"
              >
                <div ref={musicRuleRef} className="h-px w-28 bg-champagne/65 mb-5" />
                <h2 className="font-editorial text-4xl sm:text-5xl md:text-[4.15rem] font-light leading-[0.9] tracking-[-0.02em] text-ivory drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]">
                  <span className="block">EVERY SOUND</span>
                  <span className="block md:pr-6">
                    HAS A <span className="italic text-champagne">SOUL.</span>
                  </span>
                </h2>
                <p className="mt-5 md:hidden text-sm font-light text-ivory/82 leading-relaxed max-w-xs drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                  {STUDIO_CONTENT.chapters.sound.body}
                </p>
              </div>
            </div>

            <div className="flex justify-end font-mono text-[10px] uppercase tracking-[0.32em] text-ivory/45">
              Rhythm · Resonance · Expression
            </div>
          </div>
        </section>

        {/* SECTION 04 — THE CONNECTION (Bridges the dark cathedral gap between dancer & guitarist) */}
        <section id="connection" ref={duoRef} className="relative min-h-[245vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-between px-5 sm:px-8 md:px-14 pt-24 pb-10 pointer-events-none">
            <div ref={duoFgRef} className="text-center">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.38em] text-champagne/90">
                03 · The Connection — Dance / Music / Expression
              </span>
            </div>

            <div
              ref={duoMidRef}
              className="mb-auto mt-4 md:my-auto max-w-md md:max-w-lg mx-auto text-center"
            >
              <h2 className="font-editorial text-4xl sm:text-5xl md:text-[4.25rem] font-light leading-[0.9] tracking-[-0.02em] text-ivory drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)]">
                <span className="block">WHERE MUSIC</span>
                <span className="block italic text-champagne mt-1">
                  FINDS MOVEMENT.
                </span>
              </h2>
              <p className="mt-5 text-xs sm:text-sm md:text-base font-light text-ivory/82 leading-relaxed max-w-xs sm:max-w-sm mx-auto drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
                {STUDIO_CONTENT.chapters.connection.body}
              </p>
            </div>

            <div className="text-center font-mono text-[10px] uppercase tracking-[0.34em] text-champagne/85">
              {STUDIO_CONTENT.brand.tagline}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
