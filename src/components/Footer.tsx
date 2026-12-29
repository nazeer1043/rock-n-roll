import { NAV_ITEMS } from '../data/navigation'
import { STUDIO_CONTENT } from '../data/studioContent'
import { CONTACT_DETAILS } from '../data/contactDetails'

interface FooterProps {
  onNavigate: (href: string) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-20 bg-obsidian border-t border-ivory/10 text-ivory/70 px-5 sm:px-8 md:px-14 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-editorial text-xl tracking-[0.08em] text-ivory">
            {STUDIO_CONTENT.brand.name}
          </div>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.26em] text-champagne/80">
            {STUDIO_CONTENT.brand.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(item.href)
              }}
              className="font-mono text-[10px] uppercase tracking-[0.26em] text-ivory/60 hover:text-champagne transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-ivory/45">
          {CONTACT_DETAILS.city}, {CONTACT_DETAILS.state} · {CONTACT_DETAILS.country}
        </div>
      </div>
    </footer>
  )
}
