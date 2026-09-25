import './style.css'
import { invitation } from './content'

history.scrollRestoration = 'manual'
window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

const app = document.querySelector<HTMLDivElement>('#app')!
const { couple, event, rsvp, story, media } = invitation
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.address}, ${event.city}`)}`

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character] ?? character)

const galleryMarkup = media.prenupImages.map((image, index) => `<figure class="gallery-card gallery-card-${index + 1}"><img src="${image.src}" alt="${escapeHtml(image.alt)}" loading="lazy"><figcaption><span>0${index + 1}</span>${escapeHtml(image.caption)}</figcaption></figure>`).join('')

app.innerHTML = `
  <main class="site-shell">
    <section class="welcome" id="welcome" aria-labelledby="welcome-title">
      <div class="welcome-grain"></div>
      <div class="section-petals welcome-petals" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <img class="welcome-floral welcome-floral-left" src="/assets/floral-corner.svg" alt="">
      <img class="welcome-floral welcome-floral-right" src="/assets/floral-corner.svg" alt="">
      <p class="micro-label">An invitation to celebrate</p>
      <div class="envelope-stage">
        <div class="envelope-shadow"></div>
        <button class="envelope" id="open-invitation" type="button" aria-describedby="open-hint">
          <span class="envelope-botanical envelope-botanical-left" aria-hidden="true"></span><span class="envelope-botanical envelope-botanical-right" aria-hidden="true"></span>
          <span class="envelope-flap"></span>
          <span class="envelope-paper"><span class="paper-label">You are warmly invited</span><strong>${escapeHtml(couple.firstName)} <i>&</i> ${escapeHtml(couple.secondName)}</strong><span class="paper-date">${escapeHtml(event.dateLabel)}</span></span>
          <span class="envelope-front"></span><span class="wax-seal" aria-hidden="true">A<span>&</span>E</span><span class="sr-only">Open the wedding invitation</span>
        </button>
      </div>
      <h1 id="welcome-title">A beautiful day<br><em>is waiting.</em></h1><p class="open-hint" id="open-hint">Tap the envelope to open</p>
    </section>

    <div class="invitation" id="invitation" aria-hidden="true">
      <header class="hero" id="top" tabindex="-1">
        <div class="hero-media"><video class="hero-video" autoplay muted loop playsinline poster="${media.image}" aria-label="A moving scene from the couple's story"><source src="${media.video}" type="video/mp4"></video><div class="hero-wash"></div></div>
        <div class="hero-frame" aria-hidden="true"></div>
        <div class="hero-petals" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <img class="hero-floral hero-floral-left" src="/assets/floral-corner.svg" alt="">
        <img class="hero-floral hero-floral-right" src="/assets/floral-sprig.svg" alt="">
        <img class="hero-floral hero-floral-bloom" src="/assets/floral-corner.svg" alt="">
        <nav class="topbar" aria-label="Invitation navigation"><a class="monogram" href="#top" aria-label="Back to top">${escapeHtml(couple.firstName.charAt(0))}<span>&</span>${escapeHtml(couple.secondName.charAt(0))}</a><a class="nav-link" href="#rsvp">RSVP <span aria-hidden="true">↗</span></a></nav>
        <div class="hero-copy"><div class="hero-kicker"><span></span> The beginning of forever <span></span></div><p class="eyebrow">${escapeHtml(couple.shortLine)}</p><h2>${escapeHtml(couple.firstName)} <span>&</span><br>${escapeHtml(couple.secondName)}</h2><div class="hero-date"><span>${escapeHtml(event.dateLabel)}</span><i></i><span>${escapeHtml(event.city)}</span></div></div>
        <figure class="hero-portrait"><img src="${media.prenupImages[0].src}" alt="${escapeHtml(media.prenupImages[0].alt)}"><figcaption><span>01</span> A glimpse of us</figcaption></figure>
        <a class="scroll-cue" href="#details"><span class="scroll-line"></span>Scroll to explore</a>
      </header>

      <section class="details section-grid" id="details"><div class="section-petals" aria-hidden="true"><span></span><span></span><span></span><span></span></div><img class="details-floral" src="/assets/floral-sprig.svg" alt=""><div class="section-intro"><p class="eyebrow">Save the date</p><h3>Come as you are.<br><em>Stay for the magic.</em></h3></div><div class="detail-list"><div class="detail-row"><span class="detail-number">01</span><div><p class="detail-label">When</p><p class="detail-value">${escapeHtml(event.dateLabel)}<br><span>${escapeHtml(event.timeLabel)}</span></p></div></div><div class="detail-row"><span class="detail-number">02</span><div><p class="detail-label">Where</p><p class="detail-value">${escapeHtml(event.venue)}<br><span>${escapeHtml(event.address)}, ${escapeHtml(event.city)}</span></p></div></div><div class="detail-row"><span class="detail-number">03</span><div><p class="detail-label">Wear</p><p class="detail-value">${escapeHtml(event.dressCode)}<br><span>Come ready to dance.</span></p></div></div></div><div class="action-row"><button class="text-button" id="calendar-button" type="button"><span class="button-icon">＋</span> Add to calendar</button><a class="text-button" href="${mapUrl}" target="_blank" rel="noreferrer"><span class="button-icon">↗</span> Open in Google Maps</a></div></section>

      <section class="story section-grid"><div class="section-petals" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div class="story-photo" style="background-image: url('${media.image}')"><div class="photo-note">Our<br>favorite<br>chapter</div></div><div class="story-copy"><p class="eyebrow">${escapeHtml(story.eyebrow)}</p><h3>${escapeHtml(story.title)}</h3><p>${escapeHtml(story.message)}</p><span class="signature">A <i>&</i> E</span></div></section>

      <section class="gallery-section" aria-labelledby="gallery-title"><div class="section-petals" aria-hidden="true"><span></span><span></span><span></span><span></span></div><img class="floral-sprig floral-sprig-top" src="/assets/floral-sprig.svg" alt=""><div class="gallery-heading"><p class="eyebrow">A few frames</p><h3 id="gallery-title">The two of us,<br><em>in between moments.</em></h3></div><div class="gallery-grid">${galleryMarkup}</div><img class="floral-corner floral-corner-bottom" src="/assets/floral-corner.svg" alt=""></section>

      <section class="rsvp-section section-grid" id="rsvp"><div class="section-petals" aria-hidden="true"><span></span><span></span><span></span><span></span></div><img class="rsvp-floral" src="/assets/floral-corner.svg" alt=""><div class="rsvp-heading"><p class="eyebrow">Your seat is waiting</p><h3>Will we see<br><em>you there?</em></h3><p class="rsvp-deadline">${escapeHtml(rsvp.deadline)}<br><a href="${escapeHtml(rsvp.contactHref)}">${escapeHtml(rsvp.contactLabel)}</a></p></div><form class="rsvp-form" id="rsvp-form" novalidate><label class="field wide"><span>Your name <b>*</b></span><input name="name" required autocomplete="name" placeholder="First and last name"></label><fieldset class="attendance-field"><legend>Will you be joining us? <b>*</b></legend><label><input type="radio" name="attendance" value="joyfully_accept" required><span>Joyfully accept</span></label><label><input type="radio" name="attendance" value="regretfully_decline"><span>Regretfully decline</span></label></fieldset><label class="field"><span>Number attending</span><select name="guests"><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option></select></label><label class="field"><span>Dietary notes</span><input name="dietary" placeholder="Optional"></label><label class="field wide"><span>A note for the couple</span><textarea name="message" rows="3" placeholder="Leave us a little love..."></textarea></label><button class="submit-button wide" type="submit">Send our RSVP <span>↗</span></button><p class="form-status wide" id="form-status" role="status"></p></form></section>

      <footer class="footer"><div class="footer-mark">${escapeHtml(couple.firstName)} <span>&</span> ${escapeHtml(couple.secondName)}</div><p>Made with love for the people we love.</p><button class="music-player" id="music-button" type="button" aria-label="Play background music" aria-pressed="false"><span class="disc" aria-hidden="true"><span>♪</span></span><span class="music-label">Play our song</span></button><audio id="background-audio" loop preload="none"><source src="${media.audio}" type="audio/mpeg"></audio></footer>
    </div>
  </main>
`

const welcome = document.querySelector<HTMLElement>('#welcome')!
const invitationPage = document.querySelector<HTMLElement>('#invitation')!
const openButton = document.querySelector<HTMLButtonElement>('#open-invitation')!
const openInvitation = () => { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); welcome.classList.add('is-opening'); invitationPage.setAttribute('aria-hidden', 'false'); window.setTimeout(() => { welcome.hidden = true; window.scrollTo({ top: 0, left: 0, behavior: 'auto' }); document.querySelector<HTMLElement>('#top')?.focus({ preventScroll: true }) }, 1450) }
openButton.addEventListener('click', openInvitation)

document.querySelector<HTMLButtonElement>('#calendar-button')?.addEventListener('click', () => { const calendar = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding RSVP//EN', 'BEGIN:VEVENT', `DTSTART:${event.dateStart}`, `DTEND:${event.dateEnd}`, `SUMMARY:${couple.firstName} & ${couple.secondName} wedding`, `LOCATION:${event.venue}, ${event.address}, ${event.city}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'); const blob = new Blob([calendar], { type: 'text/calendar;charset=utf-8' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `${couple.firstName}-${couple.secondName}-wedding.ics`; link.click(); URL.revokeObjectURL(link.href) })

const audio = document.querySelector<HTMLAudioElement>('#background-audio')!
const musicButton = document.querySelector<HTMLButtonElement>('#music-button')!
musicButton.addEventListener('click', async () => { if (audio.paused) { try { await audio.play(); musicButton.classList.add('is-playing'); musicButton.setAttribute('aria-pressed', 'true'); musicButton.setAttribute('aria-label', 'Pause background music') } catch { musicButton.querySelector<HTMLElement>('.music-label')!.textContent = 'Add music file' } } else { audio.pause(); musicButton.classList.remove('is-playing'); musicButton.setAttribute('aria-pressed', 'false'); musicButton.setAttribute('aria-label', 'Play background music') } })
audio.addEventListener('error', () => { musicButton.querySelector<HTMLElement>('.music-label')!.textContent = 'Add music file' })

document.querySelector<HTMLFormElement>('#rsvp-form')?.addEventListener('submit', (submitEvent) => { submitEvent.preventDefault(); const form = submitEvent.currentTarget as HTMLFormElement; const status = document.querySelector<HTMLElement>('#form-status')!; if (!form.checkValidity()) { form.classList.add('has-error'); status.textContent = 'Please complete your name and attendance choice.'; form.reportValidity(); return }; form.classList.remove('has-error'); form.reset(); status.textContent = 'Thank you. Your RSVP is noted with us.' })
