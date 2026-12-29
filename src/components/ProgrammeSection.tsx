import TextReveal from './TextReveal'
import { STUDIO_CONTENT } from '../data/studioContent'

interface ProgrammeSectionProps {
  reducedMotion: boolean
  onNavigate: (href: string) => void
}

export default function ProgrammeSection({
  reducedMotion,
  onNavigate,
}: ProgrammeSectionProps) {
  const { programmes } = STUDIO_CONTENT

  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="relative z-20 bg-obsidian text-ivory pt-24 pb-28 md:pt-32 md:pb-36 px-5 sm:px-8 md:px-14"
    >
      <div className="editorial-rule mb-16 md:mb-24" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 md:mb-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-champagne mb-4">
              {programmes.index} · {programmes.eyebrow}
            </p>
            <TextReveal
              id="explore-heading"
              as="h2"
              className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[0.98] tracking-tight text-ivory"
              reducedMotion={reducedMotion}
            >
              {programmes.headline}
            </TextReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-light text-ivory/75 leading-relaxed">
              {programmes.intro}
            </p>
          </div>
        </div>

        {/* Pure typographic asymmetric discipline study — zero boxed photo cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16 lg:gap-24">
          {programmes.disciplines.map((item, idx) => (
            <article
              key={item.id}
              className={`group border-t border-ivory/15 pt-8 md:pt-10 ${
                idx === 1 ? 'md:mt-14' : ''
              }`}
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-editorial italic text-4xl md:text-5xl text-champagne/80">
                  {item.numeral}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ivory/45">
                  {item.subtitle}
                </span>
              </div>

              <h3
                className={`font-editorial text-4xl sm:text-5xl font-light tracking-tight text-ivory group-hover:text-champagne transition-colors duration-300 ${
                  idx === 1 ? 'italic' : ''
                }`}
              >
                {item.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base font-light text-ivory/75 leading-relaxed max-w-md">
                {item.summary}
              </p>

              <ul className="mt-8 space-y-3.5 border-t border-ivory/10 pt-6">
                {item.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="flex items-center gap-4 text-sm font-light text-ivory/88"
                  >
                    <span className="h-px w-5 bg-champagne/65 shrink-0" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('#contact')
                  }}
                  className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-champagne hover:text-ivory border-b border-champagne/40 hover:border-ivory pb-1 transition-colors"
                >
                  <span>Enquire for {item.title.toLowerCase()}</span>
                  <span aria-hidden="true">→</span>
                </a>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory/45">
                  In-Studio &amp; Online
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
