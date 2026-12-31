export function connect(form:HTMLFormElement){
  const name=form.querySelector<HTMLInputElement>('[name=name]')!
  const attendance=form.querySelector<HTMLFieldSetElement>('fieldset')!
  const email=form.querySelector<HTMLInputElement>('[type=email]')!
  const submit=form.querySelector<HTMLButtonElement>('button')!
  const hint=form.querySelector<HTMLElement>('.preview-note')!
  const status=form.querySelector<HTMLElement>('#form-status')!
  hint.textContent = 'Please reply for yourself only.'
  const help = form.querySelector<HTMLElement>('#name-help')!
  const options = form.querySelector<HTMLElement>('#guest-options')!
  const initial = help.textContent
  let timer = 0
  let request: AbortController | undefined

  const icons = {
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
    guest:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
    check:'M4 12l5 5L20 6',
    arrow:'M9 5l7 7-7 7'
  }
  function icon(key: keyof typeof icons) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24')
    svg.setAttribute('aria-hidden','true')
    const path = document.createElementNS(svg.namespaceURI,'path')
    path.setAttribute('d',icons[key])
    svg.append(path)
    return svg
  }
  const field = document.createElement('span')
  name.before(field)
  field.append(name)
  const marker = document.createElement('span')
  marker.className = 'guest-marker'
  field.append(marker)
  field.classList.add('guest-field')
  function mark(key: keyof typeof icons) {
    marker.replaceChildren(icon(key))
    marker.dataset.state = key
  }
  mark('search')
  const list = document.createElement('div')
  options.before(list)
  list.className = 'guest-list'
  list.append(options)
  new ResizeObserver(() => {
    list.style.height = options.offsetHeight + 'px'
  }).observe(options)

  function clearOptions() {
    if (marker.dataset.state !== 'search') mark('search')
    clearTimeout(timer)
    request?.abort()
    options.replaceChildren()
    help.textContent = initial
  }

  function choice(label: string, select: () => void) {
    const button = document.createElement('button')
    button.type = 'button'

    button.append(icon('guest'), document.createTextNode(label), icon('arrow'))
    button.onclick = select
    return button
  }

  name.oninput = () => {
    clearOptions()
    const query = name.value.trim()

    if (!query) return
    if (query.replace(/[^\p{L}\p{N}]/gu,'').length < 2) return
    const controller = new AbortController()
    request = controller
    help.textContent = 'Looking for matches…'
    timer = window.setTimeout(async () => {
      try {
        const res = await fetch('/api/suggest', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name:query}), signal:controller.signal
        })
        if (res.status === 429) {
          if (!controller.signal.aborted) help.textContent = 'Too many searches. Wait a minute or enter your full name for review.'
          return
        }
        if (!res.ok) throw Error()
        const names: string[] = await res.json()
        if (controller.signal.aborted) return
        help.textContent = names.length ? 'Select your name or keep typing to narrow the list.'
          : 'No matches yet. Enter your full name and submit your RSVP for the couple to review.'
        for (const fullName of names) {
          options.append(choice(fullName, () => {
            clearOptions()
            mark('check')
            name.value = fullName
            help.textContent = 'Name selected. Edit the name to search again.'
            attendance.querySelector('input')?.focus({preventScroll:true})
          }))
        }
      } catch {
        if (!controller.signal.aborted) help.textContent = 'We couldn’t load the guest list. Check your connection or enter your full name for review.'
      }
    }, 300)
  }
  form.onsubmit = async event => {
    event.preventDefault()
    if (submit.disabled) return
    name.value = name.value.trim()
    if (!form.reportValidity()) return
    const answer = new FormData(form).get('attendance')
    const payload = {name:name.value, answer, receipt:email.value.trim()}
    clearOptions()
    form.classList.remove('has-error')
    submit.disabled = attendance.disabled = name.readOnly = email.readOnly = true
    status.textContent = 'Saving your reply…'
    try {
      const response = await fetch('/api/respond', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload), signal:AbortSignal.timeout(15000)
      })
      if (!response.ok) throw response.status
      const result = await response.json()
      if (!result.saved) throw Error()
      status.textContent = result.review
        ? 'Thank you! We received your reply. The couple will review your details before confirming.'
        : 'Thank you! Your reply has been recorded.'
      help.textContent = ''
      form.reset()
      submit.hidden = true
      hint.textContent = 'Contact the couple if your plans change.'
      const another = document.createElement('button')
      another.type = 'button'
      another.className = 'wide find-again'
      another.textContent = 'Submit another RSVP'
      another.onclick = () => {
        another.remove()
        clearOptions()
        submit.hidden = submit.disabled = attendance.disabled = name.readOnly = email.readOnly = false
        hint.textContent = 'Please reply for yourself only.'
        status.textContent = ''
        name.focus()
      }
      form.append(another)
    } catch (error) {
      submit.disabled = attendance.disabled = name.readOnly = email.readOnly = false
      form.classList.add('has-error')
      status.textContent = error === 412 ? 'A reply is already recorded. Contact the couple to make a change.'
        : error === 410 ? 'The RSVP deadline has passed. Please contact the couple.'
        : error === 406 ? 'Check the email address or leave it blank.'
        : error === 429 ? 'Please wait a minute before trying again.'
        : 'Please try again or contact the couple.'
    }
  }
}
