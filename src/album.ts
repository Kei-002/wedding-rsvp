import './album.css'

const captions = [
  'Very us', 'Lead the way', 'I trust you',
  'Somewhere in Tanay', 'How do we look?', 'Table for two',
  'Come here, you', 'You made me laugh', 'Let’s stay',
  'I said yes', 'That’s my guy', 'Just a bit longer',
  'You & me', 'What?', 'Again!',
  'Best seat here', 'Comfy?', 'Somewhere in here',
  'Wait for me', 'Our quiet spot', 'Five more minutes',
  'We clean up well', 'A little shy', 'See you over there',
  'My favorite hug', 'Trying to be cool', 'Save me a seat',
  'Hi, you', 'The long way home', 'Worth the fuss',
  'Time out', 'One for the frame', 'Cool, right?',
  'Just passing by', 'Look at us go', 'No rush',
  'There he is', 'For you', 'There she is',
  'A little closer', 'You first', 'Let’s come back',
  'Remember this?', 'Same pace', 'There’s that smile',
]
export const photos = [
  'Resting together on the grass', 'Dancing on the hill', 'A dip beneath a tree',
  'The stone villa framed by bright flowers', 'Walking past a courtyard planter in formalwear', 'Sharing a laugh at the rustic café',
  'Denise embracing Jhon Paul as he kneels beneath a window', 'Denise smiling with an orange flower beside her chin', 'An embrace against the mountain skyline',
  'Rings and an orange flower', 'Jhon Paul in a cream suit against the mountains', 'An embrace beneath a wide blue sky',
  'Standing on the hillside beside orange flowers', 'A smile over the shoulder', 'A twirl among wildflowers',
  'Posing together on a picnic bench', 'Leaning back against each other in the sunshine', 'An aerial view of the couple among green hills',
  'Reaching back for a hand', 'In the shade of a garden path', 'Overhead portrait on the lawn',
  'Standing together in formalwear against a stone wall', 'Looking down through the railing at the couple', 'Standing apart between two stone arches',
  'An embrace in the shadows', 'Glimpsed through yellow flowers', 'On the stone staircase',
  'Denise looking over Jhon Paul’s shoulder', 'Leaving the garden', 'Overhead portrait with the burgundy gown spread out',
  'Resting beside the stone wall', 'At the doorway in cream', 'Back to back in sunglasses by the fountain',
  'A bird’s-eye view of the courtyard', 'Walking across the courtyard casting long shadows', 'Walking beside a garden wall',
  'Jhon Paul outside the café in his cream suit', 'Orange wildflowers in sunlight', 'Denise in white against the mountains',
  'The hem of a burgundy gown beside a dark suit', 'Denise and Jhon Paul touching foreheads', 'Green hills stretching to distant mountain ridges',
  'Walking among tall orange flowers', 'A white dress and cream suit in motion seen from above', 'A sunlit close-up of Denise',
].map((alt,i)=>({alt,caption:captions[i],src:'/photos/album-'+(i+1)+'-1440.webp'}))

const spreadSize = 9
export const albumMarkup = `
<section class="keepsakes" aria-label="Photo album">
  <p class="eyebrow">Our photo album</p>
  <h3>More of <em>us</em></h3>
  <div class="album-stage"><div class="spread">
    ${photos.slice(0, spreadSize).map(() => '<button type="button"><img loading="lazy" draggable="false" alt=""><span aria-hidden="true"></span></button>').join('')}
  </div>
  </div><div class="stack-nav">
    <button type="button" aria-label="Previous album page">←</button>
    <span aria-live="polite"></span>
    <button type="button" aria-label="Next album page">→</button>
  </div>
  <p>Swipe to browse · Tap a photo to enlarge</p>
</section>`

export function setupAlbum(open: (i: number, card: HTMLButtonElement) => void) {
  const spread = document.querySelector<HTMLElement>('.spread')!
  const cards = Array.from(spread.querySelectorAll('button'))
  const count = document.querySelector('.stack-nav span')!
  const [prev, next] = document.querySelectorAll<HTMLButtonElement>('.stack-nav button')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const tilts = [
    [],
    [9, -12, 6, -6, 11, -10, 13, -4, 7],
    [-5, 13, -9, 12, 3, -13, -4, -10, 11],
    [12, -4, -14, -9, 7, 12, -12, 5, -3],
    [-8, 9, -6, 5, -12, 10, -3, 7, -10],
  ]
  let start = -1
  let outgoing: HTMLElement | undefined
  let arrivals: Animation[] = []
  let requested = 0
  let revision = 0
  const previews = new Map<number, Promise<HTMLImageElement[]>>()
  function prepare(first: number) {
    const cached = previews.get(first)
    if (cached) return cached
    const ready = Promise.all(photos.slice(first, first + spreadSize).map(async photo => {
      const image = new Image()
      image.draggable = false
      image.alt = photo.alt
      image.src = photo.src.replace('-1440', '-480')
      try {
        await image.decode()
      } catch {
        // Keep the accessible description if a download fails.
        image.removeAttribute('src')
      }
      return image
    }))
    previews.set(first, ready)
    return ready
  }

  async function render(index: number) {
    const target = Math.floor(((index + photos.length) % photos.length) / spreadSize) * spreadSize
    requested = target
    const request = ++revision
    if (target === start) return
    const incoming = await prepare(target)
    if (request !== revision) return
    previews.delete(target)
    const direction = index < start ? -1 : 1
    const animate = start >= 0 && !reduced.matches
    const page = target / spreadSize
    outgoing?.remove()
    arrivals.forEach(animation => animation.cancel())
    arrivals = []
    if (animate) {
      const old = spread.cloneNode(true) as HTMLElement
      old.inert = true
      old.classList.add('departing')
      old.style.translate = ''
      spread.before(old)
      outgoing = old
      old.animate([
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: `translateX(${-direction * 22}%) rotate(${-direction * 6}deg) scale(.92)` },
      ], { duration: 290, easing: 'ease-in', fill: 'forwards' }).onfinish = () => old.remove()
    }
    start = target
    spread.dataset.layout = String(page)
    cards.forEach((card, n) => {
      const photo = photos[start + n]
      card.disabled = false
      card.hidden = !photo
      if (!photo) return
      const tilt = tilts[page]?.[n]
      card.style.setProperty('--tilt', tilt == null ? '' : tilt + 'deg')
      if (animate) {
        const order = direction > 0 ? n : cards.length - n - 1
        const lift = [18, -32, 28, -14, 22][page % tilts.length]
        const twist = direction * (n % 2 ? -12 : 16)
        arrivals.push(card.animate([
          { opacity: 0, transform: `translate(${direction * 65}%, ${lift}%) rotate(${twist}deg) scale(.86)` },
          { opacity: 1, transform: 'translateY(-3%) scale(1.035)', offset: .74 },
          { opacity: 1, transform: 'none' },
        ], { duration: 420, delay: 100 + order * 27, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.3,1)' }))
      }
      card.querySelector('img')!.replaceWith(incoming[n])


      card.querySelector('span')!.textContent = photo.caption
    })
    const upcoming = (start + spreadSize) % photos.length
    const previous = start === 0 ? Math.floor((photos.length - 1) / spreadSize) * spreadSize : start - spreadSize
    for (const key of previews.keys()) {
      if (key !== upcoming && key !== previous) previews.delete(key)
    }
    void prepare(direction > 0 ? upcoming : previous)
    count.textContent = (start + 1) + '–' + Math.min(start + spreadSize, photos.length) + ' / ' + photos.length
  }
  cards.forEach(card => { card.disabled = true })
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect()
      if (start === -1 && revision === 0) void render(0)
    }
  }, { rootMargin: '800px' })
  observer.observe(spread)
  prev.onclick = () => render(requested === 0 ? photos.length - 1 : requested - spreadSize)
  next.onclick = () => render(requested + spreadSize)
  spread.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click()
    if (e.key === 'ArrowRight') next.click()
  }
  let origin = 0, dragged = false
  cards.forEach((card, n) => {
    card.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return
      card.setPointerCapture(e.pointerId)
      origin = e.clientX
      dragged = false
    }
    card.onpointermove = e => {
      if (!card.hasPointerCapture(e.pointerId)) return
      const dx = e.clientX - origin
      dragged ||= Math.abs(dx) > 9
      if (dragged) spread.style.translate = dx / 3 + 'px'
    }
    card.onlostpointercapture = () => { spread.style.translate = '' }
    card.onpointerup = e => {
      if (!card.hasPointerCapture(e.pointerId)) return
      const dx = e.clientX - origin
      if (Math.abs(dx) > 42) {
        dragged = true
        if (dx < 0) next.click()
        else prev.click()
      }
    }
    card.onclick = e => { if (!dragged || !e.detail) open(start + n, card) }
  })
  return render
}
