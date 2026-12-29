import TextReveal from './TextReveal'
import { STUDIO_CONTENT } from '../data/studioContent'

interface RecognitionSectionProps {
  reducedMotion: boolean
}

export default function RecognitionSection({
  reducedMotion,
}: RecognitionSectionProps) {
  const { recognition } = STUDIO_CONTENT
  const primaryCredentials = recognition.highlights.slice(0, 3)
  const learningPillars = recognition.highlights.slice(3, 6)

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-20 bg-velvet text-ivory py-24 md:py-36 px-5 sm:px-8 md:px-14"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Editorial Credentials Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end pb-14 md:pb-20 border-b border-ivory/12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-champagne mb-4">
              {recognition.index} · {recognition.eyebrow}
            </p>
            <TextReveal
              id="about-heading"
              as="h2"
              className="font-editorial text-4xl sm:text-5xl md:text-6xl font-light leading-[0.96] tracking-tight text-ivory"
              reducedMotion={reducedMotion}
            >
              {recognition.headline}
            </TextReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base font-light text-ivory/78 leading-relaxed">
              {recognition.intro}
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/80">
              <span className="h-px w-8 bg-champagne/60" />
              <span>Verified Credentials &amp; Global Access</span>
            </div>
          </div>
        </div>

        {/* Tier 1: Core Studio Recognition & Certification Pathways */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ivory/12 border-b border-ivory/12">
          {primaryCredentials.map((item) => (
            <div
              key={item.code}
              className="py-10 md:py-14 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[11px] tracking-[0.32em] text-champagne">
                    {item.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-light leading-[1.12] text-ivory">
                  {item.title}
                </h3>
              </div>
              <p className="mt-5 text-sm font-light text-ivory/72 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Tier 2: Mentorship, Format & International Reach */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-ivory/12">
          {learningPillars.map((item) => (
            <div
              key={item.code}
              className="py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.32em] text-ivory/45 mb-3">
                {item.code} · Studio Standard
              </span>
              <h3 className="font-editorial italic text-2xl sm:text-[1.7rem] font-light text-champagne/95">
                {item.title}
              </h3>
              <p className="mt-3 text-sm font-light text-ivory/72 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent Editable Verification Note */}
        <div className="mt-8 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[10px] leading-relaxed text-ivory/45 max-w-3xl">
            {recognition.verificationDisclaimer}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-champagne/70 shrink-0">
            Rajahmundry · Worldwide
          </span>
        </div>
      </div>
    </section>
  )
}
