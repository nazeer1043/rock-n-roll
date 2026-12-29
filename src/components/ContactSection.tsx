import TextReveal from './TextReveal'
import { STUDIO_CONTENT } from '../data/studioContent'
import { CONTACT_DETAILS, buildWhatsAppUrl } from '../data/contactDetails'
import { SEQUENCES } from '../lib/sequences'

interface ContactSectionProps {
  reducedMotion: boolean
}

export default function ContactSection({ reducedMotion }: ContactSectionProps) {
  const { contact } = STUDIO_CONTENT
  const whatsappUrl = buildWhatsAppUrl(CONTACT_DETAILS)

  return (
    <section
      id="contact"
      className="relative z-20 bg-obsidian text-ivory pt-28 pb-24 md:pt-40 md:pb-32 px-5 sm:px-8 md:px-14 overflow-hidden"
    >
      {/* Film-finale atmospheric backdrop linking back to the combined performance */}
      <img
        src={SEQUENCES.duo.poster}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.18]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 68% 58% at 50% 38%, rgba(119,75,92,0.16) 0%, rgba(16,15,18,0.88) 60%, rgba(16,15,18,0.98) 100%)',
            'linear-gradient(180deg, rgba(16,15,18,0.92) 0%, rgba(16,15,18,0.45) 45%, rgba(16,15,18,0.98) 100%)',
          ].join(', '),
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.38em] text-champagne mb-6">
            {contact.index} · Finale &amp; Admission
          </p>
          <TextReveal
            as="h2"
            className="font-editorial text-5xl sm:text-6xl md:text-7xl lg:text-[5.75rem] font-light leading-[0.9] tracking-[-0.02em] text-ivory drop-shadow-[0_6px_32px_rgba(0,0,0,0.9)]"
            reducedMotion={reducedMotion}
          >
            {contact.headline}
          </TextReveal>
          <p className="mt-7 text-base md:text-lg font-light text-ivory/82 max-w-xl mx-auto leading-relaxed">
            {contact.subcopy}
          </p>

          {/* Primary Film-Curtain CTAs */}
          <div className="mt-11 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-4 bg-champagne text-obsidian px-9 py-4 font-mono text-xs uppercase tracking-[0.28em] font-medium hover:bg-ivory transition-colors"
            >
              <span>{contact.joinCta}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-champagne/45 hover:border-champagne px-8 py-4 font-mono text-xs uppercase tracking-[0.26em] text-champagne hover:text-ivory transition-colors"
            >
              <span>{contact.whatsappCta}</span>
            </a>

            <a
              href={CONTACT_DETAILS.phoneHref}
              className="inline-flex items-center justify-center gap-3 border border-ivory/30 hover:border-champagne px-8 py-4 font-mono text-xs uppercase tracking-[0.26em] text-ivory hover:text-champagne transition-colors"
            >
              <span>{contact.callCta}</span>
            </a>
          </div>
        </div>

        {/* Closing Studio Credits & Details Strip */}
        <div className="mt-24 pt-12 border-t border-ivory/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/85 mb-3">
              Telephone &amp; WhatsApp
            </p>
            <a
              href={CONTACT_DETAILS.phoneHref}
              className="block text-sm font-light text-ivory hover:text-champagne transition-colors"
            >
              {CONTACT_DETAILS.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/60 hover:text-champagne transition-colors"
            >
              Open WhatsApp Chat →
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/85 mb-3">
              Studio Address
            </p>
            <p className="text-sm font-light text-ivory/85 leading-relaxed">
              {CONTACT_DETAILS.addressLine1}
              <br />
              {CONTACT_DETAILS.addressLine2}
            </p>
            <a
              href={CONTACT_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/60 hover:text-champagne transition-colors"
            >
              View on Google Maps →
            </a>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/85 mb-3">
              Sessions
            </p>
            <p className="text-sm font-light text-ivory/85 leading-relaxed">
              {CONTACT_DETAILS.timings}
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-champagne/85 mb-3">
              Social
            </p>
            <a
              href={CONTACT_DETAILS.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="block text-sm font-light text-ivory hover:text-champagne transition-colors"
            >
              Instagram · {CONTACT_DETAILS.instagramHandle}
            </a>
            {CONTACT_DETAILS.youtubeUrl && (
              <a
                href={CONTACT_DETAILS.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-sm font-light text-ivory/70 hover:text-champagne transition-colors"
              >
                {CONTACT_DETAILS.youtubeLabel} →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
