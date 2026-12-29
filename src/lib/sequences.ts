export type SequenceId = 'dance' | 'music' | 'duo'

export interface SequenceSpec {
  id: SequenceId
  label: string
  desktopCount: number
  mobileCount: number
  desktopFolder: string
  mobileFolder: string
  poster: string
}

export const FRAME_DIMENSIONS = {
  desktop: { width: 1600, height: 900 },
  mobile: { width: 960, height: 540 },
} as const

export const SEQUENCES: Record<SequenceId, SequenceSpec> = {
  dance: {
    id: 'dance',
    label: 'The Movement',
    desktopCount: 160,
    mobileCount: 96,
    desktopFolder: '/frames/dance',
    mobileFolder: '/frames-mobile/dance',
    poster: '/images/poster-dance.webp',
  },
  music: {
    id: 'music',
    label: 'The Sound',
    desktopCount: 160,
    mobileCount: 96,
    desktopFolder: '/frames/music',
    mobileFolder: '/frames-mobile/music',
    poster: '/images/poster-music.webp',
  },
  duo: {
    id: 'duo',
    label: 'The Connection',
    desktopCount: 160,
    mobileCount: 96,
    desktopFolder: '/frames/duo',
    mobileFolder: '/frames-mobile/duo',
    poster: '/images/poster-duo.webp',
  },
}

export function getSequenceCount(id: SequenceId, isMobile: boolean): number {
  return isMobile ? SEQUENCES[id].mobileCount : SEQUENCES[id].desktopCount
}

export function getFrameUrl(id: SequenceId, oneBasedIndex: number, isMobile: boolean): string {
  const folder = isMobile ? SEQUENCES[id].mobileFolder : SEQUENCES[id].desktopFolder
  const padded = String(oneBasedIndex).padStart(4, '0')
  return `${folder}/frame_${padded}.webp`
}
