export type StorybookMediaType = 'image' | 'video' | 'placeholder'

export interface StorybookPageItem {
  id: string
  chapterLabel: string
  heading: string
  caption: string
  dateLabel?: string
  mediaType: StorybookMediaType
  src?: string
  poster?: string
  alt: string
  placeholderLabel?: string
  versoNote?: string
}

/**
 * EDITABLE STORYBOOK PAGES — ROCK N ROLL, RAJAHMUNDRY
 * Add, remove, or reorder entries freely; the 3D book page count and
 * GSAP scroll distance adapt automatically to any number of pages.
 *
 * Missing studio photography is marked honestly as `mediaType: 'placeholder'`
 * so no studio photos or achievements are fabricated.
 */
export const STORYBOOK_PAGES: StorybookPageItem[] = [
  {
    id: 'page-01',
    chapterLabel: 'PAGE 01',
    heading: 'THE STUDIO',
    caption:
      'A dedicated creative space in Rajahmundry built for focused rhythm, rehearsal, and quiet discipline.',
    dateLabel: 'Rajahmundry, India',
    mediaType: 'placeholder',
    alt: 'Placeholder for Rock N Roll studio interior photograph',
    placeholderLabel: 'Placeholder — Add studio interior photograph',
    versoNote: 'Where discipline meets open space.',
  },
  {
    id: 'page-02',
    chapterLabel: 'PAGE 02',
    heading: 'THE MOVEMENT',
    caption:
      'Posture, balance, and expressive choreography guided through personalised dance training.',
    dateLabel: 'Dance Discipline',
    mediaType: 'image',
    src: '/images/poster-dance.webp',
    alt: 'Dancer in dark studio lighting at Rock N Roll',
    versoNote: 'Every gesture carries intention.',
  },
  {
    id: 'page-03',
    chapterLabel: 'PAGE 03',
    heading: 'THE MUSIC',
    caption:
      'Listening, pulse, and instrumental fluency cultivated note by note with attentive mentorship.',
    dateLabel: 'Music Education',
    mediaType: 'image',
    src: '/images/poster-music.webp',
    alt: 'Musician playing acoustic guitar in dark studio lighting',
    versoNote: 'A single chord shifts the room.',
  },
  {
    id: 'page-04',
    chapterLabel: 'PAGE 04',
    heading: 'THE PEOPLE',
    caption:
      'One-on-one mentorship connecting dedicated instructors and learners across every stage.',
    dateLabel: 'Mentorship',
    mediaType: 'placeholder',
    alt: 'Placeholder for instructors and students portrait',
    placeholderLabel: 'Placeholder — Add instructors & students photograph',
    versoNote: 'Guided one-on-one, never lost in a crowd.',
  },
  {
    id: 'page-05',
    chapterLabel: 'PAGE 05',
    heading: 'THE EXPERIENCE',
    caption:
      'Where sound and movement meet in the same studio—practised together until both move as one.',
    dateLabel: 'Live Practice',
    mediaType: 'video',
    src: '/videos/duo-preview.mp4',
    poster: '/images/poster-duo.webp',
    alt: 'Dancer and acoustic guitarist performing together in studio',
    versoNote: 'Two expressions answering one another.',
  },
  {
    id: 'page-06',
    chapterLabel: 'PAGE 06',
    heading: 'THE COMMUNITY',
    caption:
      'Shared rehearsals, ensemble sessions, and supportive peer energy inside and beyond the studio.',
    dateLabel: 'Studio Life',
    mediaType: 'placeholder',
    alt: 'Placeholder for group rehearsal and student interactions',
    placeholderLabel: 'Placeholder — Add group session photograph',
    versoNote: 'Craft shared across every session.',
  },
  {
    id: 'page-07',
    chapterLabel: 'PAGE 07',
    heading: 'BEYOND BORDERS',
    caption:
      'Online and offline sessions connecting students from different countries into one studio culture.',
    dateLabel: 'Global Reach',
    mediaType: 'placeholder',
    alt: 'Placeholder for international online and studio learning',
    placeholderLabel: 'Placeholder — Add international learning photograph',
    versoNote: 'Rooted in Rajahmundry. Open worldwide.',
  },
  {
    id: 'page-08',
    chapterLabel: 'PAGE 08',
    heading: 'THE JOURNEY',
    caption:
      'Certified milestones, performance evenings, and the next chapter waiting to be written.',
    dateLabel: 'Milestones',
    mediaType: 'placeholder',
    alt: 'Placeholder for studio showcase and milestone photograph',
    placeholderLabel: 'Placeholder — Add event or milestone photograph',
    versoNote: 'Every ending invites a beginning.',
  },
]
