import { setupMap } from './map'
import { albumMarkup, photos, setupAlbum } from './album'
import cluster from './assets/floral-cluster.svg?raw'
import meadow from './assets/floral-meadow.svg?raw'

// Keep the envelope foliage and timing, using its layered rosettes at each stem tip.
const invitationMeadow = meadow.replaceAll('#meadow-poppy"', '#meadow-rose"')
  .replaceAll('#meadow-silk"', '#meadow-cream"')
const meadowImage = 'data:image/svg+xml,' + encodeURIComponent(invitationMeadow)
import goldRose from './assets/foil-sprig.svg?raw'
import './style.css'
import './prints.css'
import './mobile.css'
import { animateFlowers } from './flowers'
import { invitation } from './content'

history.scrollRestoration = 'manual'
window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

const app = document.querySelector<HTMLDivElement>('#app')!
const { couple, event, rsvp, story, timeline, entourage, attire, giftNote, faqs, media } = invitation
const mapQuery = encodeURIComponent(`${event.venue}, ${event.address}, ${event.city}`)
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(event.coordinates)}`
const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(event.coordinates)}&z=16&output=embed`

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character] ?? character)

const initials = `${escapeHtml(couple.firstName.charAt(0))}<span>&</span>${escapeHtml(couple.secondName.charAt(0))}`
document.title = `${couple.firstName} & ${couple.secondName} | Wedding Invitation`

const galleryMarkup = media.prenupImages.map((image, index) => `<figure class="gallery-card gallery-card-${index + 1}"><img src="${image.src.replace("-1440","-480")}" srcset="${image.src.replace("-1440","-480")} 480w, ${image.src.replace("-1440","-960")} 960w, ${image.src} 1440w" sizes="(max-width:700px) min(95vw, 480px), 540px" alt="${escapeHtml(image.alt)}" loading="lazy"><button type="button" class="expand-photo" aria-label="Enlarge ${escapeHtml(image.caption)}"></button><figcaption><span>0${index + 1}</span>${escapeHtml(image.caption)}</figcaption></figure>`).join('')
const storySlides = media.storyImages.map((image, index) => `<img src="${image.src.replace("-1440","-480")}" srcset="${image.src.replace("-1440","-480")} 480w, ${image.src.replace("-1440","-960")} 960w, ${image.src} 1440w" sizes="(max-width:700px) min(95vw, 480px), 540px" alt="${escapeHtml(image.alt)}" loading="${index ? 'lazy' : 'eager'}" aria-roledescription="slide" aria-label="${index + 1} of ${media.storyImages.length}">`).join('')
const storyDots = media.storyImages.map((_, index) => `<button class="story-dot" type="button" data-slide="${index}" aria-label="Show photo ${index + 1}"${index ? '' : ' aria-current="true"'}></button>`).join('')
const petalShapes = '<span></span>'.repeat(10)
const timelineMarkup = timeline.map((item) => `<li><time>${escapeHtml(item.time)}</time><span class="timeline-dot" aria-hidden="true"></span><h4>${escapeHtml(item.title)}</h4><p>${escapeHtml(item.note)}</p></li>`).join('')
const entourageMarkup = entourage.map((row) => `<div class="entourage-row">${row.map((group) => `<div class="entourage-group${group.names.length > 6 ? ' is-long' : ''}"><h4>${escapeHtml(group.title)}</h4>${group.note ? `<p>${escapeHtml(group.note)}</p>` : ''}<ul>${group.names.map((name) => `<li>${escapeHtml(name)}</li>`).join('')}</ul></div>`).join('')}</div>`).join('')
const paletteMarkup = attire.palette.map((swatch) => `<li><span style="--swatch: ${escapeHtml(swatch.color)}"></span>${escapeHtml(swatch.name)}</li>`).join('')
const attireCards = attire.guests.map((guest) => `<div class="attire-card"><h4>${escapeHtml(guest.title)}</h4><p>${escapeHtml(guest.text)}</p></div>`).join('')
const faqMarkup = faqs.map((faq) => `<details class="faq"><summary>${escapeHtml(faq.question)}<span class="faq-icon" aria-hidden="true"></span></summary><p>${escapeHtml(faq.answer)}</p></details>`).join('')

app.innerHTML = `
  <main class="site-shell">
    <div class="falling-petals" aria-hidden="true">${petalShapes}</div>
    <section class="welcome" id="welcome" aria-labelledby="welcome-title">
      <div class="paper-grain"></div>
      <img class="welcome-floral welcome-floral-left" src="/assets/floral-corner.svg" alt="">
      <img class="welcome-floral welcome-floral-right" src="/assets/floral-corner.svg" alt="">
      <span class="line-bloom line-tl tone-clay" aria-hidden="true"></span>
      <span class="line-bloom line-br tone-clay" aria-hidden="true"></span>
      <p class="micro-label">An invitation to celebrate</p>
      <div class="envelope-stage">
        <div class="envelope-shadow"></div>
        <button class="envelope" id="open-invitation" type="button" aria-describedby="open-hint">
          <span class="envelope-botanical envelope-botanical-left" aria-hidden="true">${cluster}</span><span class="envelope-botanical envelope-botanical-right" aria-hidden="true">${meadow}</span>
          <span class="envelope-flap-wrap"><span class="envelope-flap"><span class="gold-rose" aria-hidden="true">${goldRose}</span><svg class="envelope-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="3,0 50,94 97,0"/><polyline points="8,0 50,84 92,0" stroke-dasharray="1 4" stroke-linecap="round"/></svg></span></span>
          <span class="envelope-back" aria-hidden="true"></span>
          <span class="envelope-front"><svg class="envelope-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,100 50,48 100,100"/></svg></span><span class="wax-seal" aria-hidden="true">${initials}</span><span class="sr-only">Open the wedding invitation</span>
        </button>
      </div>
      <h1 id="welcome-title">A beautiful day<br><em>is waiting.</em></h1><p class="open-hint" id="open-hint">Tap the envelope to open</p>
    </section>

    <div class="invitation" id="invitation" aria-hidden="true">
      <header class="hero" id="top" tabindex="-1">
        <div class="paper-grain"></div>
        <span class="line-bloom hero-line hero-line-left tone-clay" aria-hidden="true"></span>
        <span class="line-bloom hero-line hero-line-right tone-clay" aria-hidden="true"></span>
        <nav class="topbar" aria-label="Invitation navigation"><a class="monogram" href="#top" aria-label="Back to top">${initials}</a><a class="nav-link" href="#rsvp">RSVP <span aria-hidden="true">↗</span></a></nav>
        <div class="hero-stage">
          <img class="hero-floral hero-floral-left" src="/assets/floral-corner.svg" alt="">
          <img class="hero-floral hero-floral-right" src="/assets/floral-corner.svg" alt="">
          <img class="bloom arch-bloom-top" src="/assets/floral-cluster.svg" alt="">
          ${media.heroPhotos.map((photo, index) => `<button type="button" class="hero-photo hero-photo-${index + 1}" aria-label="View photo ${index + 1} of ${media.heroPhotos.length}"><img src="${photo.src.replace("-1440","-480")}" srcset="${photo.src.replace("-1440","-480")} 480w, ${photo.src} 1440w" sizes="150px" alt="${escapeHtml(photo.alt)}"></button>`).join('')}
          <p class="print-hint">Tap a photo to enlarge</p>
          <div class="letter-sprays" aria-hidden="true">
            <img src="${meadowImage}" alt="">
            <img src="/assets/floral-spray.svg" alt="">
            <img src="/assets/floral-cluster-soft.svg" alt="">
            <img src="/assets/floral-posy.svg" alt="">
            <img src="/assets/floral-sprig.svg" alt="">
            <img src="/assets/floral-bud.svg" alt="">
          </div>
          <div class="hero-arch">
            <p class="arch-side">Together with our families</p>
            <span class="arch-monogram" aria-hidden="true">${initials}</span>
            <h2><span>${escapeHtml(couple.firstName)}</span><small>and</small><span>${escapeHtml(couple.secondName)}</span></h2>
            <p class="arch-request">${escapeHtml(couple.shortLine)}</p>
            <p class="arch-date">${escapeHtml(event.dateLabel)}</p>
          </div>
          <div class="hero-pocket-wrap" aria-hidden="true"><div class="hero-pocket"><svg class="envelope-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,100 50,50 100,100"/><polyline points="3,4 50,47 97,4"/></svg></div></div>
          <span class="pocket-sprig" aria-hidden="true"></span>
          <div class="letter-sprays pocket-flowers" aria-hidden="true">
            <img src="/assets/floral-cluster.svg" alt="">
            <img src="/assets/floral-posy-soft.svg" alt="">
            <img src="/assets/floral-posy.svg" alt="">
            <img src="/assets/floral-sprig.svg" alt="">
            <img src="/assets/floral-bud.svg" alt="">
          </div>
          <img class="bloom arch-bloom-pocket" src="/assets/floral-posy.svg" alt="">
          <img class="bloom arch-bloom-bottom" src="${meadowImage}" alt="">
        </div>
      </header>

      <section class="countdown" aria-labelledby="countdown-title"><img class="bloom countdown-spray" src="/assets/floral-spray.svg" alt=""><h3 id="countdown-title">Counting the days until<br>we say <em>I do</em></h3><div class="countdown-grid"><p><span data-unit>00</span>Days</p><p><span data-unit>00</span>Hours</p><p><span data-unit>00</span>Minutes</p><p><span data-unit>00</span>Seconds</p></div></section>

      <section class="details section-grid" id="details"><span class="line-bloom line-bl tone-clay line-accent" aria-hidden="true"></span><span class="line-bloom line-tr tone-clay" aria-hidden="true"></span><div class="section-intro"><p class="eyebrow">Save the date</p><h3>Come as you are.<br><em>Stay for the magic.</em></h3></div><div class="detail-list"><div class="detail-row"><span class="detail-number">01</span><div><p class="detail-label">When</p><p class="detail-value">${escapeHtml(event.dateLabel)}<br><span>${escapeHtml(event.timeLabel)}</span></p></div></div><div class="detail-row"><span class="detail-number">02</span><div><p class="detail-label">Where</p><p class="detail-value">${escapeHtml(event.venue)}<br><span>${escapeHtml(event.address)}, ${escapeHtml(event.city)}</span></p></div></div><div class="detail-row"><span class="detail-number">03</span><div><p class="detail-label">Wear</p><p class="detail-value">${escapeHtml(event.dressCode)}<br><span>Come ready to dance.</span></p></div></div></div><div class="action-row"><button class="text-button" id="calendar-button" type="button"><span class="button-icon">＋</span> Add to calendar</button><a class="text-button" href="${mapUrl}" target="_blank" rel="noreferrer"><span class="button-icon">↗</span> Open in Google Maps</a></div></section>

      <section class="timeline-section" aria-labelledby="timeline-title"><span class="line-bloom line-tr tone-gold" aria-hidden="true"></span><span class="line-bloom line-tl tone-gold" aria-hidden="true"></span><div class="section-heading"><p class="eyebrow">The order of the day</p><h3 id="timeline-title">How the day<br><em>will unfold.</em></h3></div><ol class="timeline">${timelineMarkup}</ol></section>

      <section class="story section-grid"><span class="line-bloom line-br tone-clay line-accent" aria-hidden="true"></span><div class="story-photo" id="story-carousel" role="region" aria-roledescription="carousel" aria-label="Photos from our story"><div class="story-track" id="story-track" tabindex="0">${storySlides}</div><div class="photo-note">Our<br>favorite<br>chapter</div><div class="story-controls"><button class="story-arrow" id="story-prev" type="button" aria-label="Previous photo">←</button><span class="story-dots">${storyDots}</span><button class="story-arrow" id="story-next" type="button" aria-label="Next photo">→</button></div></div><div class="story-copy"><p class="eyebrow">${escapeHtml(story.eyebrow)}</p><h3>${escapeHtml(story.title)}</h3><p>${escapeHtml(story.message)}</p><span class="signature">${initials}<img class="signature-bloom" src="/assets/floral-bud.svg" alt=""></span></div></section>

      <section class="gallery-section" aria-labelledby="gallery-title"><img class="floral-sprig floral-sprig-top" src="/assets/floral-sprig.svg" alt=""><div class="gallery-heading"><p class="eyebrow">A few frames</p><h3 id="gallery-title">The two of us,<br><em>in between moments.</em></h3></div><div class="gallery-grid">${galleryMarkup}</div><img class="bloom corner-br" src="/assets/floral-cluster-soft.svg" alt=""></section>

      ${albumMarkup}
      <section class="entourage-section" aria-labelledby="entourage-title"><span class="line-bloom line-tl tone-clay" aria-hidden="true"></span><span class="line-bloom line-tr tone-clay" aria-hidden="true"></span><div class="section-heading"><img class="bloom heading-bloom heading-bloom-left" src="/assets/floral-bud.svg" alt=""><img class="bloom heading-bloom heading-bloom-right" src="/assets/floral-anemone.svg" alt=""><p class="eyebrow">Standing beside us</p><h3 id="entourage-title">The people<br><em>who shaped us.</em></h3></div>${entourageMarkup}</section>

      <section class="interlude" aria-label="A favorite photo of the couple"><img class="interlude-image" src="${media.interlude.src}" alt="${escapeHtml(media.interlude.alt)}" loading="lazy"><blockquote class="interlude-quote"><p>${escapeHtml(media.interlude.quote)}</p><cite>${escapeHtml(media.interlude.cite)}</cite></blockquote></section>

      <section class="attire-section section-grid" aria-labelledby="attire-title"><span class="line-bloom line-bl tone-clay line-accent" aria-hidden="true"></span><div class="section-intro"><p class="eyebrow">Attire guide</p><h3 id="attire-title">${escapeHtml(event.dressCode)},<br><em>in our colors.</em></h3><p class="attire-note">${escapeHtml(attire.note)}</p></div><div class="attire-body"><ul class="palette" aria-label="Our wedding palette">${paletteMarkup}</ul><div class="attire-cards"><img class="bloom card-bloom" src="/assets/floral-bud.svg" alt="">${attireCards}</div><button type="button" class="outfit-trigger" aria-haspopup="dialog">View outfit ideas</button>
<dialog class="outfits" aria-labelledby="outfit-title">
  <header><h4 id="outfit-title">Garden formal</h4><button type="button" aria-label="Close outfit ideas">×</button></header>
  <img loading="lazy" src="/outfits.webp" width="1254" height="1254" alt="Burgundy gown, dusty rose midi dress and mauve jumpsuit above a champagne Barong Tagalog with dark trousers, a sand suit and a burgundy suit.">
  <p>For the lawn, try block heels, flats or loafers.</p>
</dialog>
<p class="attire-avoid"><b>Kindly avoid</b>${escapeHtml(attire.avoid)}</p></div></section>

      <section class="location-section section-grid" aria-labelledby="location-title"><span class="line-bloom line-tr tone-clay line-accent" aria-hidden="true"></span><div class="location-map"><div class="location-frame"><iframe src="${mapEmbedUrl}" title="Map showing ${escapeHtml(event.venue)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div><img class="bloom location-bloom" src="/assets/floral-posy-soft.svg" alt=""></div><div class="location-copy"><p class="eyebrow">Location guide</p><h3 id="location-title">Finding your<br><em>way to us.</em></h3><p class="location-venue">${escapeHtml(event.venue)}</p><p class="location-address">${escapeHtml(event.address)}, ${escapeHtml(event.city)}</p><p class="location-note">${escapeHtml(event.directions)}</p><a class="text-button" href="${directionsUrl}" target="_blank" rel="noreferrer"><span class="button-icon">↗</span> Get directions</a></div></section>

      <section class="faq-section section-grid" aria-labelledby="faq-title"><span class="line-bloom line-bl tone-clay" aria-hidden="true"></span><div class="section-intro"><p class="eyebrow">Good to know</p><h3 id="faq-title">A few<br><em>little answers.</em></h3><div class="gift-card"><img class="bloom gift-bloom" src="/assets/floral-anemone.svg" alt=""><h4>A note on gifts</h4><p>${escapeHtml(giftNote)}</p></div></div><div class="faq-list">${faqMarkup}</div></section>

      <section class="rsvp-section section-grid" id="rsvp"><span class="line-bloom line-bl tone-gold" aria-hidden="true"></span><div class="rsvp-heading"><img class="bloom rsvp-spray" src="/assets/floral-garland.svg" alt=""><p class="eyebrow">Your seat is waiting</p><h3>Will we see<br><em>you there?</em></h3><p class="rsvp-deadline">${escapeHtml(rsvp.deadline)}<br><a href="${escapeHtml(rsvp.contactHref)}">${escapeHtml(rsvp.contactLabel)}</a></p><figure class="rsvp-photo"><img src="${media.rsvpPhoto.src}" srcset="${media.rsvpPhoto.src.replace("-1440","-480")} 480w, ${media.rsvpPhoto.src.replace("-1440","-960")} 960w" sizes="min(82vw, 320px)" alt="${escapeHtml(media.rsvpPhoto.alt)}" loading="lazy"></figure></div><form class="rsvp-form" id="rsvp-form" method="post" novalidate><label class="field wide"><span>Your name <b>*</b></span><input name="name" required autocomplete="off" maxlength="100" aria-describedby="name-help" placeholder="First or last name"></label><div class="wide guest-picker"><p id="name-help" aria-live="polite">Type two or more letters of your first or last name to see suggestions.</p><div id="guest-options"></div></div><fieldset class="attendance-field wide"><legend>Will you be joining us? <b>*</b></legend><label><input type="radio" name="attendance" value="accepted" required><span>Accept</span></label><label><input type="radio" name="attendance" value="declined"><span>Decline</span></label></fieldset><label class="field wide receipt"><span>Email for RSVP updates</span><input type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"></label><button class="submit-button wide" type="submit">Submit RSVP <span>↗</span></button><p class="preview-note wide"></p><p class="form-status wide" id="form-status" role="status"></p></form></section>

      <dialog class="photo-viewer" aria-label="Wedding photos">
        <button type="button" class="close-viewer" aria-label="Close photo">×</button>
        <figure class="viewer-print"><img alt=""><figcaption></figcaption></figure>
        <div class="viewer-controls">
          <button type="button" aria-label="Previous wedding photo">←</button>
          <span aria-live="polite"></span>
          <button type="button" aria-label="Next wedding photo">→</button>
        </div>
      </dialog>
      <footer class="footer"><div class="footer-mark">${escapeHtml(couple.firstName)} <span>&</span> ${escapeHtml(couple.secondName)}</div><p>Made with love for the people we love.</p></footer>
      <button class="vinyl" id="music-button" type="button" aria-label="Background music" aria-pressed="false"><svg class="vinyl-ring" viewBox="0 0 100 100" aria-hidden="true"><path id="vinyl-curve" d="M50 50m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" fill="none"/><text><textPath href="#vinyl-curve" textLength="262">Tap to play our song • Tap to play our song •</textPath></text></svg><span class="vinyl-disc" aria-hidden="true"></span></button>
      <audio id="background-audio" src="${media.audio}" loop preload="none"></audio>
    </div>
  </main>
`

// Balance existing corner drawings with complementary flowers along the margins.
const borders = {
  countdown: ['left high tulip','right low cosmos'],
  details: ['right low bells'],
  'timeline-section': ['left low cosmos gold','right middle tulip gold'],
  story: ['right high tulip'],
  'gallery-section': ['left high cosmos','right low bells'],
  keepsakes: ['right high bells','left low tulip'],
  'entourage-section': ['left middle bells','right low cosmos','right upper tulip','left lower cosmos','right lower bells','left low tulip'],
  'attire-section': ['right high cosmos'],
  'location-section': ['left low tulip'],
  'faq-section': ['right high bells'],
  'rsvp-section': ['right high cosmos gold']
}
for (const [section, sprays] of Object.entries(borders)) {
  const host = document.querySelector('.invitation .' + section)
  for (const spray of sprays) {
    const [side, position, flower, tone = ''] = spray.split(' ')
    const stem = document.createElement('span')
    stem.className = ['section-spray', side, position, tone].join(' ')
    stem.setAttribute('aria-hidden', 'true')
    stem.style.setProperty('--flower', flower)
    stem.style.setProperty('--art', 'url(/assets/floral-line-' + flower + '.svg)')
    host?.append(stem)
  }
}
animateFlowers()

setupMap(document.querySelector<HTMLIFrameElement>('.location-frame iframe')!, event.coordinates, event.venue)

const welcome = document.querySelector<HTMLElement>('#welcome')!
const invitationPage = document.querySelector<HTMLElement>('#invitation')!
const openButton = document.querySelector<HTMLButtonElement>('#open-invitation')!
const prints = Array.from(invitationPage.querySelectorAll<HTMLButtonElement>('.hero-photo'))
const viewer = document.querySelector<HTMLDialogElement>('.photo-viewer')!
const enlarged = viewer.querySelector('img')!
let album = media.heroPhotos
let photoIndex = 0
const viewerPrint = viewer.querySelector<HTMLElement>('.viewer-print')!
const updateStack = setupAlbum((index, card) => {
  const origin = card.getBoundingClientRect()
  album = photos
  showPrint(index)
  viewer.showModal()
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const dx = origin.left + origin.width / 2 - innerWidth / 2
    const dy = origin.top + origin.height / 2 - innerHeight / 2
    viewerPrint.animate([
      { transform: `translate(${dx}px,${dy}px) rotate(${getComputedStyle(card).rotate}) scale(.36)`, opacity: .45 },
      { transform: 'rotate(1deg) scale(1.015)', offset: .78, opacity: 1 },
      { transform: 'none' }
    ], { duration: 430, easing: 'cubic-bezier(.22,.72,.24,1)' })
  }
})
let requestedPhoto = 0
let viewerRevision = 0
const neighbors = new Map<number, Promise<HTMLImageElement>>()
function preparePrint(index: number) {
  const cached = neighbors.get(index)
  if (cached) return cached
  const image = new Image()
  image.src = photos[index].src
  const ready = image.decode().then(() => image).catch(() => {
    // The visible image can retry if speculative loading failed.
    if (neighbors.get(index) === ready) neighbors.delete(index)
    return image
  })
  neighbors.set(index, ready)
  return ready
}

viewer.addEventListener('close', () => {
  viewerRevision++
  neighbors.clear()
  if (album === photos) updateStack(photoIndex)
})

async function showPrint(index: number) {
  const revision = ++viewerRevision
  const direction = Math.sign(index - requestedPhoto)
  requestedPhoto = (index + album.length) % album.length
  const browsing = viewer.open && album === photos
  if (browsing) {
    await preparePrint(requestedPhoto)
    if (revision !== viewerRevision || !viewer.open) return
  }
  const sliding = browsing && requestedPhoto !== photoIndex && !matchMedia('(prefers-reduced-motion: reduce)').matches
  photoIndex = requestedPhoto
  const photo = album[photoIndex]
  if (album === photos) {
    const angle = [-1, 1.6, -2, .8, -1.5, 2][photoIndex % 6]
    viewerPrint.style.transform = `rotate(${angle}deg)`
    if (sliding) {
      viewerPrint.getAnimations().forEach(animation => animation.cancel())
      viewerPrint.animate([
        { transform: `translateX(${direction * 72}%) rotate(${direction * 9}deg)`, opacity: 0 },
        { transform: `translateX(${-direction * 2}%) rotate(${angle - direction}deg)`, opacity: 1, offset: .75 },
        { transform: viewerPrint.style.transform }
      ], { duration: 390, easing: 'cubic-bezier(.22,.7,.3,1)' })
    }
  } else {
    viewerPrint.style.transform = ''
  }
  viewer.classList.toggle('polaroid-view', album === photos)
  viewerPrint.querySelector('figcaption')!.textContent = album === photos ? photos[photoIndex].caption : ''
  enlarged.src = photo.src
  enlarged.alt = photo.alt
  if (album === photos) {
    const before = (photoIndex + photos.length - 1) % photos.length
    const after = (photoIndex + 1) % photos.length
    for (const key of neighbors.keys()) {
      if (key !== before && key !== after) neighbors.delete(key)
    }
    void preparePrint(after)
    void preparePrint(before)
  }
  viewer.querySelector('span')!.textContent = (photoIndex + 1) + ' / ' + album.length
}
prints.forEach((print, index) => print.addEventListener('click', () => {
  album = media.heroPhotos
  showPrint(index)
  viewer.showModal()
}))
document.querySelectorAll('.expand-photo').forEach((button, index) => {
  button.addEventListener('click', () => {
    album = media.prenupImages
    showPrint(index)
    viewer.showModal()
  })
})
const [closeViewer, previous, next] = Array.from(viewer.querySelectorAll('button'))
closeViewer.onclick = () => viewer.close()
previous.onclick = () => showPrint(requestedPhoto - 1)
next.onclick = () => showPrint(requestedPhoto + 1)
viewer.onkeydown = e => {
  if (e.key === 'ArrowLeft') previous.click()
  if (e.key === 'ArrowRight') next.click()
}
viewer.onclick = e => { if (e.target === viewer) viewer.close() }
let startX = 0
enlarged.ontouchstart = e => { startX = e.touches[0].clientX }
enlarged.ontouchend = e => {
  const distance = e.changedTouches[0].clientX - startX
  if (Math.abs(distance) > 45) showPrint(requestedPhoto - Math.sign(distance))
}

function releasePrints() {
  const pocket = invitationPage.querySelector('.hero-pocket-wrap')!.getBoundingClientRect()
  const phone = matchMedia('(max-width: 900px)').matches
  prints.forEach((print, i) => {
    const box = print.getBoundingClientRect()
    const x = pocket.left + pocket.width / 2 - box.left - box.width / 2
    const y = pocket.top + pocket.height * .57 - box.top - box.height / 2
    const side = Math.sign(x)
    print.animate([
      { translate: x + 'px ' + y + 'px', rotate: side * 15 + 'deg', scale: .46, opacity: 0 },
      { translate: x * .68 + 'px ' + (y - (phone ? 27 : 38)) + 'px', scale: .86, opacity: 1, offset: .27 },
      { translate: -side * 3 + 'px 4px', rotate: -side * 2 + 'deg', scale: 1, offset: .83 },
      { translate: '0 0', rotate: '0deg', scale: 1 }
    ], { duration: 870, delay: 90 + i * 125, easing: 'cubic-bezier(.32,.22,.25,1)', fill: 'backwards' })
  })
}

// OwlStorm, Page Turn (1), CC0. https://freesound.org/people/OwlStorm/sounds/151220/
const paper = document.createElement('audio')
paper.src = '/envelope.mp3'
document.body.append(paper)
paper.preload = 'auto'

const outfits = document.querySelector<HTMLDialogElement>('.outfits')!
document.querySelector<HTMLButtonElement>('.outfit-trigger')!.onclick = () => outfits.showModal()
outfits.querySelector('button')!.onclick = () => outfits.close()
outfits.onclick = event => {
  if (event.target === outfits) outfits.close()
}

const openInvitation = async () => {
  if (welcome.classList.contains('is-opening')) return
  window.scrollTo({ top: 0, behavior: 'instant' })
  welcome.classList.add('is-opening')
  playMusic()
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    paper.volume = .55
    void paper.play().catch(() => {})
  }
  // Keep the viewport width unchanged while the envelope is opening.
  const blockScroll = (event: Event) => event.preventDefault()
  const blockKeys = (event: KeyboardEvent) => {
    if ([' ', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(event.key)) blockScroll(event)
  }
  const lock = new AbortController()
  const options = { passive: false, signal: lock.signal }
  window.addEventListener('wheel', blockScroll, options)
  window.addEventListener('touchmove', blockScroll, options)
  window.addEventListener('keydown', blockKeys, options)
  try {
    if (!reduced) {
      // Level the envelope and release the seal before lifting the flap.
      await openButton.querySelector('.wax-seal')!.animate([
        { opacity: 1, translate: '0 0', rotate: '0deg' },
        { opacity: 1, translate: '3% -14%', rotate: '9deg', offset: .36 },
        { opacity: 0, translate: '117% 35%', rotate: '32deg' }
      ], { duration: 455, easing: 'ease-in-out', fill: 'forwards' }).finished

      const flap = openButton.querySelector<HTMLElement>('.envelope-flap-wrap')!
      const card = invitationPage.querySelector<HTMLElement>('.hero-arch')!
      const pocket = document.querySelector<HTMLElement>('.hero-pocket-wrap')!
      const box = openButton.getBoundingClientRect()
      const target = card.getBoundingClientRect()
      const fold = pocket.getBoundingClientRect()
      // Reuse the final typography and dimensions, including mobile line breaks.
      const insert = card.cloneNode(true) as HTMLElement
      insert.classList.add('sliding-card')
      insert.setAttribute('aria-hidden', 'true')
      insert.style.width = target.width + 'px'
      insert.style.height = target.height + 'px'
      insert.style.padding = getComputedStyle(card).padding
      // The sleeve clips in envelope coordinates, independently of the scaling paper.
      const sleeve = document.createElement('span')
      sleeve.className = 'card-sleeve'
      sleeve.append(insert)
      openButton.append(sleeve)
      const fit = Math.min(1, box.width * .9 / target.width)
      const tucked = 'translate(-50%, 4%) scale(' + fit + ')'
      insert.style.transform = tucked
      const lift = flap.firstElementChild!.animate(
        [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }],
        { duration: 650, easing: 'cubic-bezier(.4,0,.22,1)', fill: 'forwards' }
      )
      // Move behind the card as the flap passes through the vertical.
      await flap.animate([{ zIndex: 5 }, { zIndex: 1 }], {
        duration: 235, easing: 'steps(1, end)', fill: 'forwards'
      }).finished
      flap.classList.add('show-lining')
      // Place a temporary copy behind the moving paper in viewport coordinates.
      const sprays = invitationPage.querySelector<HTMLElement>('.letter-sprays')!.cloneNode(true) as HTMLElement
      sprays.style.cssText = 'position:fixed;left:' + target.left + 'px;top:' + target.top + 'px;width:' + target.width + 'px;height:' + target.height + 'px;z-index:0'
      // Only the transient layers need individually animated flower heads.
      function unfoldHeads(layer: HTMLElement, artwork: string, prefix: string) {
        const group = document.createElement('span')
        group.className = 'opening-stems'
        // Scope local SVG references separately from the closed envelope.
        group.innerHTML = artwork.replace(/(id="|href="#|url\(#)/g, '$1' + prefix)
        layer.firstElementChild!.replaceWith(group)
      }
      unfoldHeads(sprays, invitationMeadow, 'rear-')
      welcome.prepend(sprays)
      await lift.finished
      sprays.classList.add('unfold')
      const flowers = invitationPage.querySelector<HTMLElement>('.pocket-flowers')!.cloneNode(true) as HTMLElement
      flowers.style.cssText = sprays.style.cssText
      flowers.style.zIndex = '8'
      unfoldHeads(flowers, cluster, 'front-')
      welcome.append(flowers)
      flowers.classList.add('unfold')
      const motion = { duration: 940, easing: 'cubic-bezier(.42,0,.18,1)', fill: 'forwards' as const }
      const front = openButton.querySelector('.envelope-front')!
      const centerShift = target.left + target.width / 2 - (box.left + box.width / 2)
      // Both animations share the same document timeline, duration and easing.
      // Leave the cut inside the opaque part of the pocket, including its shadow.
      const edge = (bottom: number) => 'inset(-150vh -100vw ' + (box.bottom - bottom + 8) + 'px)'
      sleeve.animate([{ clipPath: edge(box.bottom) }, { clipPath: edge(fold.bottom) }], motion)
      front.animate([{ transform: 'none', clipPath: 'polygon(0 0,50% 53%,100% 0,100% 100%,0 100%)' }, {
        transform: 'translate(' + (fold.left - box.left) + 'px,' + (fold.top - box.top) + 'px) scale(' +
          fold.width / box.width + ',' + fold.height / box.height + ')',
        clipPath: 'polygon(0 0,50% 46%,100% 0,100% 100%,0 100%)'
      }], motion)
      for (const part of openButton.querySelectorAll('.envelope-back,.envelope-flap-wrap,.envelope-botanical')) {
        part.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 370, delay: 55, fill: 'forwards' })
      }
      // Reuse the tap-authorized player for a longer, lower paper slide.
      paper.currentTime = 0
      paper.preservesPitch = false
      paper.playbackRate = .68
      paper.volume = .34
      void paper.play().catch(() => {})
      await insert.animate([
        { transform: tucked },
        { transform: 'translate(calc(-50% + ' + centerShift + 'px), ' + (target.top - box.top) + 'px) scale(1)' }
      ], motion).finished
    }
    invitationPage.classList.add('is-open')
    invitationPage.setAttribute('aria-hidden', 'false')
    if (!reduced) {
      releasePrints()
      await welcome.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190 }).finished
    }
  } finally {
    welcome.querySelectorAll('.letter-sprays').forEach(layer => layer.remove())
    lock.abort()
    welcome.querySelector('.card-sleeve')?.remove()
    invitationPage.setAttribute('aria-hidden', 'false')
    welcome.hidden = true
    if(location.hash==='#rsvp'){
      document.getElementById('rsvp')?.scrollIntoView({behavior:'instant'})
      return
    }
    const cue = document.createElement('button')
    cue.type = 'button'
    cue.className = 'scroll-cue'
    cue.textContent = 'Scroll to explore'
    document.body.append(cue)
    function dismissCue() {
      window.removeEventListener('scroll', dismissCue)
      cue.classList.add('dismissed')
      window.setTimeout(() => cue.remove(), 280)
    }
    cue.onclick = () => {
      dismissCue()
      document.querySelector('.countdown')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
    }
    window.addEventListener('scroll', dismissCue, { passive: true })
    document.querySelector<HTMLElement>('#top')?.focus({ preventScroll: true })
  }
}
openButton.addEventListener('click', openInvitation)

document.querySelector<HTMLButtonElement>('#calendar-button')?.addEventListener('click', () => { const calendar = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding RSVP//EN', 'BEGIN:VEVENT', `DTSTART:${event.dateStart}`, `DTEND:${event.dateEnd}`, `SUMMARY:${couple.firstName} & ${couple.secondName} wedding`, `LOCATION:${event.venue}, ${event.address}, ${event.city}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'); const blob = new Blob([calendar], { type: 'text/calendar;charset=utf-8' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `${couple.firstName}-${couple.secondName}-wedding.ics`; link.click(); URL.revokeObjectURL(link.href) })

const storyTrack = document.querySelector<HTMLElement>('#story-track')!
const storyDotButtons = [...document.querySelectorAll<HTMLButtonElement>('.story-dot')]
const currentSlide = () => Math.round(storyTrack.scrollLeft / storyTrack.clientWidth)
const showSlide = (index: number) => storyTrack.scrollTo({ left: ((index + storyDotButtons.length) % storyDotButtons.length) * storyTrack.clientWidth })
document.querySelector('#story-prev')!.addEventListener('click', () => showSlide(currentSlide() - 1))
document.querySelector('#story-next')!.addEventListener('click', () => showSlide(currentSlide() + 1))
storyDotButtons.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)))

// Auto-advance, paused while the guest is hovering, touching or focused inside the carousel.
const storyCarousel = document.querySelector<HTMLElement>('#story-carousel')!
let storyTimer = 0
let storyVisible = false
const startStoryAutoplay = () => { window.clearInterval(storyTimer); if (storyVisible && !matchMedia('(prefers-reduced-motion: reduce)').matches) storyTimer = window.setInterval(() => showSlide(currentSlide() + 1), 5000) }
const stopStoryAutoplay = () => window.clearInterval(storyTimer)
storyCarousel.addEventListener('pointerenter', stopStoryAutoplay)
storyCarousel.addEventListener('pointerleave', startStoryAutoplay)
storyCarousel.addEventListener('focusin', stopStoryAutoplay)
storyCarousel.addEventListener('focusout', startStoryAutoplay)
new IntersectionObserver(([entry]) => {
  storyVisible = entry.isIntersecting
  if (storyVisible) startStoryAutoplay()
  else stopStoryAutoplay()
}).observe(storyCarousel)

// Decode the selected responsive source just ahead of the guest’s scroll.
const nearbyPhotos = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    nearbyPhotos.unobserve(entry.target)
    entry.target.querySelectorAll('img').forEach(image => {
      image.decoding = 'async'
      image.loading = 'eager'
      void image.decode().catch(() => {})
    })
  }
}, { rootMargin: '100% 0px' })
document.querySelectorAll('.gallery-card, .story-photo, .interlude, .rsvp-photo').forEach(section => nearbyPhotos.observe(section))
storyTrack.addEventListener('keydown', (keyEvent) => { if (keyEvent.key === 'ArrowLeft' || keyEvent.key === 'ArrowRight') { keyEvent.preventDefault(); showSlide(currentSlide() + (keyEvent.key === 'ArrowRight' ? 1 : -1)) } })
storyTrack.addEventListener('scroll', () => {
  const active = currentSlide()
  storyDotButtons.forEach((dot, index) => dot.toggleAttribute('aria-current', index === active))
}, { passive: true })

const audio = document.querySelector<HTMLAudioElement>('#background-audio')!
const musicButton = document.querySelector<HTMLButtonElement>('#music-button')!
const musicLabel = musicButton.querySelector('textPath')!
const setMusicState = (playing: boolean, label = playing ? 'Tap to pause our song' : 'Tap to play our song') => { musicButton.classList.toggle('is-playing', playing); musicButton.setAttribute('aria-pressed', String(playing)); musicLabel.textContent = `${label} • ${label} •` }
// Browsers only allow sound after a user gesture, so the envelope tap starts the music.
const playMusic = () => audio.play().then(() => setMusicState(true), () => setMusicState(false))
musicButton.addEventListener('click', () => { if (audio.paused) { playMusic() } else { audio.pause(); setMusicState(false) } })
audio.addEventListener('error', () => setMusicState(false, 'Add a music file'))

// ponytail: dateStart is floating local time (same as the .ics), so guests in other time zones count to their own 4pm; add a UTC offset if that matters.
const weddingTime = new Date(event.dateStart.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/, '$1-$2-$3T$4:$5:$6')).getTime()
const countdownUnits = [...document.querySelectorAll<HTMLElement>('[data-unit]')]
const updateCountdown = () => { const seconds = Math.max(0, Math.floor((weddingTime - Date.now()) / 1000)); [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60].forEach((value, index) => { countdownUnits[index].textContent = String(value).padStart(2, '0') }) }
updateCountdown()
window.setInterval(updateCountdown, 1000)

import { connect } from './reply'
const form = document.querySelector<HTMLFormElement>('#rsvp-form')!
connect(form)
// Keep the floating player outside the input area on small screens.
const rsvpSection = document.querySelector<HTMLElement>('#rsvp')!
new IntersectionObserver(([entry]) => {
  musicButton.classList.toggle('by-rsvp', entry.isIntersecting)
}).observe(rsvpSection)

const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('is-visible')
    revealObserver.unobserve(entry.target)
  }
}, matchMedia('(max-width: 760px), (pointer: coarse)').matches
  ? { rootMargin: '0px 0px 64px 0px' }
  : { threshold: .15 })
document.querySelectorAll('.section-intro, .section-heading, .interlude-quote, .detail-list, .timeline li, .story-photo, .story-copy, .gallery-heading, .gallery-card, .entourage-row, .attire-body, .location-map, .location-copy, .faq-list, .rsvp-heading, .rsvp-form').forEach((element) => { element.classList.add('reveal'); revealObserver.observe(element) })
