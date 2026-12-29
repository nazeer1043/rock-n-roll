import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  children: string
  id?: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  mode?: 'lines' | 'words'
  delay?: number
  scrubbed?: boolean
  reducedMotion?: boolean
}

export default function TextReveal({
  children,
  id,
  as: Tag = 'h2',
  className = '',
  mode = 'words',
  delay = 0,
  scrubbed = false,
  reducedMotion = false,
}: TextRevealProps) {
  const elRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null)

  useEffect(() => {
    const el = elRef.current
    if (!el || reducedMotion) return

    const split = new SplitType(el, { types: mode })
    const targets = mode === 'lines' ? split.lines : split.words
    if (!targets || targets.length === 0) {
      split.revert()
      return
    }

    gsap.set(targets, { yPercent: 36, opacity: 0 })

    const anim = gsap.to(targets, {
      yPercent: 0,
      opacity: 1,
      duration: 0.55,
      delay,
      stagger: 0.03,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: scrubbed ? 'top 90%' : 'top 90%',
        end: scrubbed ? 'top 42%' : undefined,
        scrub: scrubbed ? 0.6 : false,
        toggleActions: scrubbed ? undefined : 'play none none reverse',
      },
    })

    return () => {
      anim.scrollTrigger?.kill()
      anim.kill()
      split.revert()
    }
  }, [children, mode, delay, scrubbed, reducedMotion])

  return (
    <Tag id={id} ref={elRef} className={className}>
      {children}
    </Tag>
  )
}
