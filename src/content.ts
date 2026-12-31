export type InvitationContent = {
  couple: {
    firstName: string
    secondName: string
    shortLine: string
  }
  event: {
    dateLabel: string
    dateStart: string
    dateEnd: string
    timeLabel: string
    venue: string
    address: string
    city: string
    dressCode: string
    directions: string
    // "latitude,longitude" for the map pin. In Google Maps, right-click the venue to copy its coordinates.
    coordinates: string
  }
  rsvp: {
    deadline: string
    contactLabel: string
    contactHref: string
  }
  story: {
    eyebrow: string
    title: string
    message: string
  }
  timeline: Array<{ time: string; title: string; note: string }>
  // Each inner array is one centered row of roles on the page.
  entourage: Array<Array<{ title: string; note?: string; names: string[] }>>
  attire: {
    note: string
    palette: Array<{ name: string; color: string }>
    guests: Array<{ title: string; text: string }>
    avoid: string
  }
  giftNote: string
  faqs: Array<{ question: string; answer: string }>
  media: {
    storyImages: Array<{ src: string; alt: string }>
    heroPhotos: Array<{ src: string; alt: string }>
    rsvpPhoto: { src: string; alt: string }
    interlude: { src: string; alt: string; quote: string; cite: string }
    audio: string
    prenupImages: Array<{ src: string; alt: string; caption: string }>
  }
}

// Replace these values with the couple's real wedding details.
export const invitation: InvitationContent = {
  couple: {
    firstName: 'Denise',
    secondName: 'Jhon Paul',
    shortLine: 'Joyfully request the honor of your presence as we celebrate our union.',
  },
  event: {
    dateLabel: 'Saturday, March 6, 2027',
    dateStart: '20270306T160000',
    dateEnd: '20270306T220000',
    timeLabel: '4:00 in the afternoon',
    venue: 'The Glasshouse Garden',
    address: '18 Garden Lane',
    city: 'Taguig City, Metro Manila',
    dressCode: 'Garden formal',
    coordinates: '14.5509,121.0503',
    directions: 'Free parking is available beside the garden entrance, and ride-hailing drop-off is at the main gate on Garden Lane.',
  },
  rsvp: {
    deadline: 'Please reply by January 15, 2027',
    contactLabel: 'hello@example.com',
    contactHref: 'mailto:hello@example.com',
  },
  story: {
    eyebrow: 'A little note',
    title: 'The best things are better shared.',
    message:
      'We would love to have you with us as we gather our favorite people, make a little room for joy, and begin this next chapter together.',
  },
  timeline: [
    { time: '3:00 PM', title: 'Guest arrival', note: 'Find your seat and settle in with a cool drink.' },
    { time: '4:00 PM', title: 'Ceremony', note: 'We say our vows beneath the garden arch.' },
    { time: '5:00 PM', title: 'Cocktails & photos', note: 'Canapés, music, and portraits with you.' },
    { time: '6:30 PM', title: 'Dinner reception', note: 'A long table, good food, and a few toasts.' },
    { time: '8:00 PM', title: 'First dance', note: 'Then the dance floor is all yours.' },
    { time: '10:00 PM', title: 'Send-off', note: 'Sparklers and one last goodbye.' },
  ],
  // Placeholder names: replace with the real entourage.
  entourage: [
    [
      { title: 'Parents of the Groom', names: ['Mr. Ramon Reyes', 'Mrs. Teresa Reyes'] },
      { title: 'Parents of the Bride', names: ['Mr. Antonio Cruz', 'Mrs. Liza Cruz'] },
    ],
    [
      {
        title: 'Principal Sponsors',
        names: [
          'Mr. & Mrs. Eduardo Santos',
          'Mr. & Mrs. Victor Mendoza',
          'Mr. & Mrs. Rafael Aquino',
          'Mr. & Mrs. Jose Navarro',
          'Mr. & Mrs. Daniel Ramos',
          'Mr. & Mrs. Gabriel Torres',
          'Mr. & Mrs. Manuel Castillo',
          'Mr. & Mrs. Luis Fernandez',
        ],
      },
    ],
    [
      { title: 'Best Man', names: ['Miguel Reyes'] },
      { title: 'Maid of Honor', names: ['Andrea Cruz'] },
    ],
    [
      { title: 'Candle', note: 'To light our path', names: ['Paolo Garcia', 'Bea Lim'] },
      { title: 'Veil', note: 'To clothe us as one', names: ['Carlo Tan', 'Joanna Uy'] },
      { title: 'Cord', note: 'To bind us together', names: ['Enzo Villanueva', 'Kim Bautista'] },
    ],
    [
      { title: 'Groomsmen', names: ['Marco Dela Cruz', 'Nico Salazar', 'Iggy Robles', 'JM Pascual'] },
      { title: 'Bridesmaids', names: ['Camille Ortiz', 'Trish Valdez', 'Nina Soriano', 'Ella Marquez'] },
    ],
    [
      { title: 'Ring Bearer', names: ['Lucas Reyes'] },
      { title: 'Coin Bearer', names: ['Gabby Cruz'] },
      { title: 'Bible Bearer', names: ['Theo Santos'] },
      { title: 'Flower Girls', names: ['Sofia Cruz', 'Mia Reyes'] },
    ],
  ],
  attire: {
    note: 'Think garden party at golden hour: flowing fabrics, soft structure, and shoes that can handle a lawn.',
    palette: [
      { name: 'Burgundy', color: '#7d2f3f' },
      { name: 'Mauve', color: '#9d6b7a' },
      { name: 'Dusty rose', color: '#c48b8f' },
      { name: 'Champagne', color: '#e3c39c' },
      { name: 'Sand', color: '#d7c0a2' },
    ],
    guests: [
      { title: 'Ladies', text: 'Long or midi dresses, or an elegant jumpsuit, in any shade from our palette.' },
      { title: 'Gentlemen', text: 'Barong Tagalog or a suit in cream, beige, or a deeper tone. Ties are optional.' },
    ],
    avoid: 'White and ivory (saved for the bride), denim, and sneakers.',
  },
  giftNote: 'Your presence is the greatest gift. If you would like to bless us further, a monetary gift toward our first home would be warmly appreciated.',
  faqs: [
    { question: 'How do I RSVP?', answer: 'Type part of your name and select it from the list. If your name is missing, enter your full name for review. Then accept or decline and submit your RSVP. Please reply for yourself only. Each invited guest has one seat.' },
    { question: 'What time should I arrive?', answer: 'Guests may arrive from 3:00 PM. The ceremony begins promptly at 4:00 PM.' },
    { question: 'Are children welcome?', answer: 'We adore your little ones, but our celebration is adults only, apart from the children in our entourage.' },
    { question: 'Can I take photos during the ceremony?', answer: 'We are having an unplugged ceremony, so please keep phones away until the reception. Our photographers have it covered.' },
    { question: 'Is there parking at the venue?', answer: 'Yes. Free parking is available beside the garden entrance.' },
  ],
  media: {
    // Placeholder photos: swap for the couple's own images (e.g. '/assets/our-photo.jpg').
    storyImages: [
      { src: '/photos/story-01-1440.webp', alt: 'Holding hands at a stone arch' },
      { src: '/photos/story-02-1440.webp', alt: 'A close-up of their rings' },
      { src: '/photos/story-03-1440.webp', alt: 'Running together across the grass' },
      { src: '/photos/story-04-1440.webp', alt: 'An embrace in the sunshine' },
    ],
    heroPhotos: [
      { src: '/photos/hero-01-1440.webp', alt: 'Denise and Jhon Paul smiling together' },
      { src: '/photos/hero-02-1440.webp', alt: 'Laughing in front of the stone fountain' },
      { src: '/photos/hero-03-1440.webp', alt: 'A burgundy gown in the garden' },
      { src: '/photos/hero-04-1440.webp', alt: 'A sunny garden selfie' },
    ],
    rsvpPhoto: { src: '/photos/rsvp-portrait-1440.webp', alt: 'Standing beneath a stone arch in evening wear' },
    interlude: {
      src: '/photos/interlude-wide-1440.webp', alt: 'The couple beneath a tree overlooking the hills',
      quote: 'Whatever our souls are made of, his and mine are the same.',
      cite: 'Emily Brontë',
    },
    audio: '/assets/wedding-music.mp3',
    prenupImages: [
      {
        src: '/photos/gallery-01-1440.webp', alt: 'Seated together behind wildflowers',
        caption: 'The beginning',
      },
      {
        src: '/photos/gallery-02-1440.webp', alt: 'A quiet moment on the lawn',
        caption: 'In every season',
      },
      {
        src: '/photos/gallery-03-1440.webp', alt: 'Denise and Jhon Paul in formalwear on the hillside',
        caption: 'Our favorite yes',
      },
    ],
  },
}
