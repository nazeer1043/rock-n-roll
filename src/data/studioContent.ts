/**
 * EDITABLE EDITORIAL CONTENT — ROCK N ROLL
 * All unconfirmed programme specifics, certifications, and affiliation names
 * are kept purposefully general and editable until verified by the client.
 */
export const STUDIO_CONTENT = {
  brand: {
    name: 'ROCK N ROLL',
    location: 'Rajahmundry, Andhra Pradesh',
    mainConcept: 'WHERE MUSIC FINDS MOVEMENT.',
    tagline: 'ONE PASSION. TWO EXPRESSIONS. INFINITE POSSIBILITIES.',
  },

  hero: {
    kicker: 'Rock N Roll · Dance & Music Studio · Rajahmundry',
    headlineTop: 'WHERE MUSIC',
    headlineBottom: 'FINDS MOVEMENT.',
    supporting: 'Two expressions. One passion. A world of possibilities.',
    scrollLabel: 'Scroll to begin the performance',
  },

  chapters: {
    movement: {
      index: '01',
      label: 'Chapter 01 · The Movement',
      headline: 'EVERY MOVEMENT HAS A STORY.',
      body: 'Before a word is spoken, posture and gesture carry meaning. Dance at Rock N Roll is cultivated as an expressive discipline—where creativity, precision, and quiet confidence shape every step.',
      note: 'Creativity · Discipline · Presence',
    },
    sound: {
      index: '02',
      label: 'Chapter 02 · The Sound',
      headline: 'EVERY SOUND HAS A SOUL.',
      body: 'A single chord shifts the room. Our music training nurtures pulse, phrasing, and attentive listening—turning technical practice into living musical expression.',
      note: 'Rhythm · Resonance · Expression',
    },
    connection: {
      index: '03',
      label: 'Chapter 03 · The Connection',
      headline: 'WHERE MUSIC FINDS MOVEMENT.',
      body: 'When melody meets motion in the same room, two art forms stop performing separately and begin answering one another. This is the heart of Rock N Roll.',
      note: 'One Passion · Two Expressions · Infinite Possibilities',
    },
  },

  programmes: {
    index: '04',
    eyebrow: 'Explore Your Passion',
    headline: 'Two disciplines. Guided with intention.',
    intro:
      'Every learner arrives with a different rhythm. Our programmes pair structured technique with individual attention across both studio and online sessions.',
    disciplines: [
      {
        id: 'dance',
        numeral: 'I',
        title: 'DANCE',
        subtitle: 'Expressive body craft & choreography',
        summary:
          'Foundational posture, musicality, and expressive movement tailored to each student’s pace and goals.',
        pillars: [
          'Structured dance training',
          'Multiple dance styles',
          'Personalised one-on-one & guided learning',
          'Online and offline studio training',
        ],
        editableNote: 'Add confirmed dance styles & batches in src/data/studioContent.ts',
      },
      {
        id: 'music',
        numeral: 'II',
        title: 'MUSIC',
        subtitle: 'Instrumental craft, ear & rhythm',
        summary:
          'Deliberate instrumental and musical study built around tone, timing, and expressive confidence.',
        pillars: [
          'Comprehensive music education',
          'Instrumental & musical training',
          'Personalised learning pathways',
          'Online and offline studio training',
        ],
        editableNote: 'Add confirmed instruments & vocal offerings in src/data/studioContent.ts',
      },
    ],
  },

  recognition: {
    index: '05',
    eyebrow: 'More Than a Studio',
    headline: 'Rooted in Rajahmundry. Open to the world.',
    intro:
      'Rock N Roll brings structured arts education, attentive mentorship, and recognised learning pathways into one focused creative space.',
    highlights: [
      {
        code: '01',
        title: 'First Certified Studio in Rajahmundry',
        description:
          'Pioneering formalised dance and music studio standards within Rajahmundry.',
      },
      {
        code: '02',
        title: 'University Certificate Availability',
        description:
          'Structured pathways offering university certificate availability for eligible learners.',
      },
      {
        code: '03',
        title: 'Cambridge Affiliation Pathway',
        description:
          'Structured arts curriculum aligned with our Cambridge-affiliated learning pathway. Exact affiliation scope and certificate details are shared directly upon enquiry.',
      },
      {
        code: '04',
        title: 'One-on-One Mentorship',
        description:
          'Dedicated individual interaction and personalised coaching calibrated to how each student learns.',
      },
      {
        code: '05',
        title: 'Online & Offline Learning',
        description:
          'Attend in person at our Rajahmundry studio or join live interactive sessions from anywhere.',
      },
      {
        code: '06',
        title: 'International Student Community',
        description:
          'Welcoming students across different countries into a shared culture of movement and sound.',
      },
    ],
    verificationDisclaimer:
      'Note: Specific certification boards, university certificate criteria, and exact Cambridge affiliation titles are maintained in editable studio records and shared transparently during admission.',
  },

  contact: {
    index: '06',
    eyebrow: 'Be Part of Rock N Roll',
    headline: 'YOUR STORY STARTS HERE.',
    subcopy:
      'BE PART OF ROCK N ROLL. Step into our Rajahmundry studio or join live online sessions tailored to your rhythm.',
    joinCta: 'Join Now',
    whatsappCta: 'Message on WhatsApp',
    callCta: 'Call Studio',
  },
} as const
