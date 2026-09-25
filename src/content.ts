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
    dateLabel: 'Saturday, October 18, 2026',
    dateStart: '20261018T160000',
    dateEnd: '20261018T220000',
    timeLabel: '4:00 in the afternoon',
    venue: 'The Glasshouse Garden',
    address: '18 Garden Lane',
    city: 'Taguig City, Metro Manila',
    dressCode: 'Garden formal',
    coordinates: '14.5509,121.0503',
    directions: 'Free parking is available beside the garden entrance, and ride-hailing drop-off is at the main gate on Garden Lane.',
  },
  rsvp: {
    deadline: 'Please reply by September 1, 2026',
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
    { question: 'Can I bring a plus one?', answer: 'Seats are reserved for the guests named on your invitation. If a plus one is included, it will be noted there.' },
    { question: 'What time should I arrive?', answer: 'Guests may arrive from 3:00 PM. The ceremony begins promptly at 4:00 PM.' },
    { question: 'Are children welcome?', answer: 'We adore your little ones, but our celebration is adults only, apart from the children in our entourage.' },
    { question: 'Can I take photos during the ceremony?', answer: 'We are having an unplugged ceremony, so please keep phones away until the reception. Our photographers have it covered.' },
    { question: 'Is there parking at the venue?', answer: 'Yes. Free parking is available beside the garden entrance.' },
  ],
  media: {
    // Placeholder photos: swap for the couple's own images (e.g. '/assets/our-photo.jpg').
    storyImages: [
      { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85', alt: 'Two hands with wedding rings resting on a bouquet' },
      { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85', alt: 'A pair of gold wedding bands' },
      { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85', alt: 'Two decorated chairs on a lawn by the water' },
      { src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85', alt: 'A reception table set with flowers and glassware' },
    ],
    heroPhotos: [
      { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=500&h=620&q=80', alt: 'The couple smiling together by the water' },
      { src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=500&h=620&q=80', alt: 'A black and white photo of the couple beneath a veil' },
      { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=500&h=620&q=80', alt: 'The couple sharing a kiss under falling petals' },
      { src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=500&h=620&q=80', alt: 'The couple walking together beneath the palms' },
    ],
    rsvpPhoto: { src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=700&h=880&q=80', alt: 'The couple embracing on a pebble beach' },
    interlude: {
      src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=2000&h=1100&q=80',
      alt: 'The couple walking hand in hand across the hills',
      quote: 'Whatever our souls are made of, his and mine are the same.',
      cite: 'Emily Brontë',
    },
    audio: '/assets/wedding-music.mp3',
    prenupImages: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
        alt: 'A couple walking together outdoors',
        caption: 'The beginning',
      },
      {
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
        alt: 'A couple holding hands in a garden',
        caption: 'In every season',
      },
      {
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
        alt: 'A couple celebrating together',
        caption: 'Our favorite yes',
      },
    ],
  },
}
