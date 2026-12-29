type Attendee = {id:string, name:string, answer:string, companion:number}
type Invitation = {guests:Attendee[], note:string, version:number}

export async function connect(form:HTMLFormElement,token:string){
  const status=form.querySelector<HTMLElement>('#form-status')!
  const hint=form.querySelector<HTMLElement>('.preview-note')!
  const button=form.querySelector('button')!
  const note=form.querySelector('textarea')!
  const original=form.querySelectorAll('.field:not(:has(textarea)),fieldset')
  original.forEach(el=>el.remove())
  note.maxLength=1000
  hint.textContent='Checking your invitation…'
  button.disabled=true
  let invitation:Invitation
  async function request(path:string,body:object){
    const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,...body}),signal:AbortSignal.timeout(15000)})
    if(!res.ok)throw res.status
    return res.json()
  }
  function error(code:unknown){
    form.classList.add('has-error')
    status.textContent=code===410?'The RSVP deadline has passed. Please contact the couple.':
      code===403?'Please ask the couple for a current invitation link.':
      code===409?'The invitation changed. Reopen your private link to review the latest reply.':
      code===400?'Choose an answer for each person. A plus-one needs an attending guest.':
      'We couldn’t confirm your reply. Please try again.'
  }
  async function load(){
    button.disabled=true
    try{
      invitation=await request('invite',{})
      note.value=invitation.note
      const fragment=document.createDocumentFragment()
      for(const g of invitation.guests){
        const label=document.createElement('label')
        label.className='field wide'
        const title=document.createElement('span')
        title.textContent=g.name
        const select=document.createElement('select')
        select.name=g.id
        select.required=true
        select.add(new Option('Choose your reply',''))
        select.add(new Option('Accept','accepted'))
        select.add(new Option('Decline','declined'))
        select.value=g.answer==='pending'?'':g.answer
        label.append(title,select)
        fragment.append(label)
      }
      form.prepend(fragment)
      hint.textContent='Please reply for everyone on your invitation.'
      status.textContent=''
      button.textContent='Save RSVP ↗'
    }catch(e){
      hint.textContent=''
      button.textContent='Try again'
      error(e)
    }finally{button.disabled=false}
  }
  form.onsubmit=async e=>{
    e.preventDefault()
    if(button.disabled)return
    if(!invitation)return load()
    if(!form.reportValidity())return
    const fields=new FormData(form)
    const answers=invitation.guests.map(g=>({id:g.id,answer:fields.get(g.id)}))
    button.disabled=true
    status.textContent='Saving…'
    const controls=form.querySelectorAll<HTMLSelectElement|HTMLTextAreaElement>('select,textarea')
    controls.forEach(c=>c.disabled=true)
    try{
      const saved=await request('rsvp',{answers,note:note.value,version:invitation.version})
      if(saved.saved!==true)throw Error()
      invitation.version=saved.version
      form.classList.remove('has-error')
      status.textContent='Thank you! Your RSVP is saved. Attending: '+saved.attending+'.'
      button.textContent='Update RSVP ↗'
    }catch(e){error(e)}
    finally{button.disabled=false;controls.forEach(c=>c.disabled=false)}
  }
  form.oninput=()=>{status.textContent=''}
  await load()
}
