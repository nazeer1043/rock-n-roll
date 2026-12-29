import { useEffect, useRef, useState } from 'react'
import { NAV_ITEMS } from '../data/navigation'

interface NavigationProps {
  onNavigate: (href: string) => void
  ready: boolean
}

export default function Navigation({ onNavigate, ready }: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const topBarFillRef = useRef<HTMLDivElement>(null)
  const railFillRef = useRef<HTMLDivElement>(null)
  const railDotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max))
      const pctStr = `${(pct * 100).toFixed(2)}%`
      if (topBarFillRef.current) topBarFillRef.current.style.width = pctStr
      if (railFillRef.current) railFillRef.current.style.height = pctStr
      if (railDotRef.current) railDotRef.current.style.top = `calc(${pctStr} - 3px)`
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="flex items-center justify-between px-5 sm:px-8 md:px-14 py-4 md:py-5 backdrop-blur-[4px] transition-colors duration-300"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,15,18,0.92) 0%, rgba(16,15,18,0.58) 72%, rgba(16,15,18,0) 100%)',
          }}
        >
          <a
            href="#home"
            onClick={(e) => handleLink(e, '#home')}
            className="pointer-events-auto group flex items-baseline gap-3 focus:outline-none"
          >
            <span className="font-editorial text-xl md:text-2xl tracking-[0.06em] text-ivory font-medium">
              ROCK N ROLL
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/80 group-hover:text-champagne transition-colors">
              Rajahmundry
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden md:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="relative font-sans text-xs uppercase tracking-[0.26em] text-ivory/75 hover:text-ivory transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-champagne hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="pointer-events-auto md:hidden flex flex-col justify-center items-end gap-1.5 w-10 h-10 text-ivory"
          >
            <span
              className={`h-px bg-ivory transition-all duration-300 ${
                mobileOpen ? 'w-6 rotate-45 translate-y-[3.5px]' : 'w-6'
              }`}
            />
            <span
              className={`h-px bg-champagne transition-all duration-300 ${
                mobileOpen ? 'w-6 -rotate-45 -translate-y-[3.5px]' : 'w-4'
              }`}
            />
          </button>
        </div>

        <div className="h-[1px] w-full bg-ivory/5">
          <div
            ref={topBarFillRef}
            className="h-full bg-champagne/80"
            style={{ width: '0%' }}
          />
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-md flex flex-col justify-center px-8 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="flex items-baseline gap-4 border-b border-ivory/10 pb-4"
              >
                <span className="font-mono text-xs text-champagne/80">
                  0{idx + 1}
                </span>
                <span className="font-editorial text-4xl italic text-ivory">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.3em] text-ivory/50">
            One Passion. Two Expressions.
          </p>
        </div>
      )}

      <div
        aria-hidden="true"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 pointer-events-none"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-ivory/40 [writing-mode:vertical-rl]">
          Sequence
        </span>
        <div className="relative h-36 w-px bg-ivory/15">
          <div
            ref={railFillRef}
            className="absolute top-0 left-0 w-full bg-champagne"
            style={{ height: '0%' }}
          />
          <div
            ref={railDotRef}
            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-champagne"
            style={{ top: '-3px' }}
          />
        </div>
      </div>
    </>
  )
}
