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
  media: {
    video: string
    image: string
    audio: string
    prenupImages: Array<{ src: string; alt: string; caption: string }>
  }
}

// Replace these values with the couple's real wedding details.
export const invitation: InvitationContent = {
  couple: {
    firstName: 'Denise',
    secondName: 'John Paul',
    shortLine: 'Together with their families, invite you to celebrate their beginning.',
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
  media: {
    video: '/assets/wedding-video.mp4',
    image: '/assets/wedding-image.jpg',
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
