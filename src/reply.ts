export function connect(form:HTMLFormElement){
  const name=form.querySelector<HTMLInputElement>('[name=name]')!
  const attendance=form.querySelector<HTMLFieldSetElement>('fieldset')!
  const email=form.querySelector<HTMLInputElement>('[type=email]')!
  const submit=form.querySelector<HTMLButtonElement>('button')!
  const hint=form.querySelector<HTMLElement>('.preview-note')!
  const status=form.querySelector<HTMLElement>('#form-status')!
  hint.textContent = 'Please reply for yourself only.'
  form.onsubmit = async event => {
    event.preventDefault()
    if (submit.disabled) return
    name.value = name.value.trim()
    if (!form.reportValidity()) return
    const answer = new FormData(form).get('attendance')
    const payload = {name:name.value, answer, receipt:email.value.trim()}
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
      form.reset()
      submit.hidden = true
      hint.textContent = 'Contact the couple if your plans change.'
      const another = document.createElement('button')
      another.type = 'button'
      another.className = 'wide find-again'
      another.textContent = 'Submit another RSVP'
      another.onclick = () => {
        another.remove()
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
