import { useEffect, useRef, useState } from 'react'
import type { StorybookPageItem } from '../data/storybookPages'

interface StorybookContentProps {
  page: StorybookPageItem
  isActive: boolean
  shouldLoad: boolean
  reducedMotion: boolean
}

export default function StorybookContent({
  page,
  isActive,
  shouldLoad,
  reducedMotion,
}: StorybookContentProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [mediaError, setMediaError] = useState(false)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid || page.mediaType !== 'video' || !shouldLoad) return

    if (isActive && !reducedMotion) {
      void vid.play().catch(() => {})
    } else {
      vid.pause()
    }
  }, [isActive, page.mediaType, reducedMotion, shouldLoad])

  const showPlaceholder =
    page.mediaType === 'placeholder' || mediaError || !page.src

  return (
    <div className="relative h-full w-full flex flex-col justify-between p-4 sm:p-6 md:p-7 select-none bg-[#17151A] text-ivory">
      {/* Subtle archival inner frame border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-champagne/20"
      />

      {/* Top Chapter & Date Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-ivory/10">
        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-champagne">
          {page.chapterLabel}
        </span>
        {page.dateLabel && (
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-ivory/45">
            {page.dateLabel}
          </span>
        )}
      </div>

      {/* Primary Visual Frame (Large Photograph, Lazy Video, or Honest Studio Placeholder) */}
      <div className="relative z-10 my-3 flex-1 min-h-0 w-full overflow-hidden bg-obsidian border border-ivory/10">
        {showPlaceholder ? (
          <div className="h-full w-full flex flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-[#161419] via-[#1C1820] to-[#121014]">
            <div className="h-10 w-10 border border-champagne/35 flex items-center justify-center mb-3">
              <div className="h-3 w-3 border border-champagne/60 rotate-45" />
            </div>
            <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-champagne/85">
              {page.chapterLabel} · {page.heading}
            </p>
            <p className="mt-2 font-sans text-[11px] sm:text-xs font-light text-ivory/50 max-w-[230px]">
              {page.placeholderLabel ?? 'Studio media placeholder'}
            </p>
          </div>
        ) : page.mediaType === 'video' ? (
          shouldLoad ? (
            <video
              ref={videoRef}
              src={page.src}
              poster={page.poster}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setMediaError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-obsidian" />
          )
        ) : shouldLoad ? (
          <img
            src={page.src}
            alt={page.alt}
            loading="lazy"
            decoding="async"
            onError={() => setMediaError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-obsidian" />
        )}

        {/* Soft print vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,15,18,0.08) 0%, rgba(16,15,18,0) 35%, rgba(16,15,18,0.35) 100%)',
          }}
        />
      </div>

      {/* Editorial Heading & Caption */}
      <div className="relative z-10 pt-1">
        <h3 className="font-editorial text-xl sm:text-2xl md:text-[1.7rem] font-light tracking-tight text-ivory leading-tight">
          {page.heading}
        </h3>
        <p className="mt-1.5 font-sans text-[11px] sm:text-xs font-light text-ivory/72 leading-relaxed line-clamp-3">
          {page.caption}
        </p>
      </div>
    </div>
  )
}
