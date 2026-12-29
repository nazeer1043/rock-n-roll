import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './components/Navigation'
import Preloader from './components/Preloader'
import StorySection from './components/StorySection'
import StorybookSection from './components/StorybookSection'
import ProgrammeSection from './components/ProgrammeSection'
import RecognitionSection from './components/RecognitionSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import SoundToggle from './components/SoundToggle'
import { useImageSequence } from './hooks/useImageSequence'
import { useReducedMotion } from './hooks/useScrollProgress'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export default function App() {
  const reducedMotion = useReducedMotion()
  const sequenceHandle = useImageSequence(reducedMotion)
  const lenisRef = useRef<Lenis | null>(null)
  const { prioritize, ready } = sequenceHandle

  useEffect(() => {
    if (reducedMotion || !ready) return

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 200)

    return () => {
      window.clearTimeout(refreshId)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion, ready])

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === '#music') prioritize('music')
      const target = document.querySelector<HTMLElement>(href)
      if (!target) return

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.2 })
      } else {
        target.scrollIntoView({ behavior: 'auto' })
      }
    },
    [prioritize],
  )

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <Preloader progress={sequenceHandle.progress} ready={sequenceHandle.ready} />
      <Navigation onNavigate={handleNavigate} ready={sequenceHandle.ready} />

      <main>
        <StorySection
          sequenceHandle={sequenceHandle}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />
        <StorybookSection
          reducedMotion={reducedMotion}
          isMobile={sequenceHandle.isMobile}
        />
        <ProgrammeSection
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />
        <RecognitionSection reducedMotion={reducedMotion} />
        <ContactSection reducedMotion={reducedMotion} />
      </main>

      <Footer onNavigate={handleNavigate} />
      <SoundToggle />
    </div>
  )
}
