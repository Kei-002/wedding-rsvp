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

export function findGuest(form:HTMLFormElement){
  const name=form.querySelector<HTMLInputElement>('[name=name]')!
  const attendance=form.querySelector<HTMLFieldSetElement>('fieldset')!
  const submit=form.querySelector<HTMLButtonElement>('button')!
  const hint=form.querySelector<HTMLElement>('.preview-note')!
  const status=form.querySelector<HTMLElement>('#form-status')!
  form.querySelector('.guest-count')!.remove()
  form.querySelector('textarea')!.closest('label')!.remove()
  name.maxLength=100
  const reset=document.createElement('button')
  reset.type='button'
  reset.className='wide find-again'
  form.append(reset)
  const party=document.createElement('fieldset')
  party.className='wide party'
  party.innerHTML='<legend>Also replying for</legend><div class="party-rows"></div><button type="button" class="more">+ Find another invited guest</button>'
  const receipt=document.createElement('label')
  receipt.className='field wide receipt'
  receipt.innerHTML='<span>Email me a confirmation <em>(optional)</em></span><input type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"><small>Only the replies you submit here will appear in your email.</small>'
  const email=receipt.querySelector('input')!
  submit.before(party,receipt)
  const rows=party.querySelector<HTMLElement>('.party-rows')!
  const add=party.querySelector<HTMLButtonElement>('.more')!
  function addRow(plus:boolean){
    const row=document.createElement('div')
    row.className='party-row'
    if(plus)row.dataset.plus='true'
    row.innerHTML='<label class="field"><span>'+(plus?'Plus-one’s full name':'Invited guest’s full name')+'</span><input maxlength="100" placeholder="First and last name"></label>'+
      '<label class="field"><span>Attendance</span><select required><option value="">Choose</option><option value="accepted">Accept</option><option value="declined">Decline</option></select></label>'+
      '<button type="button" aria-label="Remove guest">×</button>'
    const input=row.querySelector('input')!
    const select=row.querySelector('select')!
    const remove=row.querySelector('button')!
    remove.onclick=()=>{row.remove();status.textContent=''}
    if(plus){
      select.onchange=()=>{input.required=select.value==='accepted'}
    }else{
      input.required=true
      select.disabled=select.hidden=true
      select.parentElement!.querySelector('span')!.textContent='Search'
      const find=document.createElement('button')
      find.type='button'
      find.textContent='Find guest'
      select.before(find)
      find.onclick=async()=>{
        if(!match||!input.reportValidity())return
        const current=match
        find.disabled=input.readOnly=submit.disabled=reset.disabled=remove.disabled=add.disabled=true
        status.textContent='Checking your invitation…'
        try{
          const response=await fetch('/api/find',{method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({...current,member:input.value}),signal:AbortSignal.timeout(15000)})
          if(!response.ok)throw response.status
          const result=await response.json()
          if(typeof result.name!=='string')throw Error()
          input.value=result.name
          find.remove()
          select.disabled=select.hidden=false
          select.parentElement!.querySelector('span')!.textContent='Attendance'
          status.textContent='Guest found. Choose Accept or Decline.'
          select.focus()
        }catch(code){
          input.readOnly=false
          status.textContent=code===422?'No unique pending guest with that name on your invitation. Check the spelling or contact the couple.':
            code===429?'Please wait a minute and try again.':'Please search your own name again.'
        }finally{
          find.disabled=submit.disabled=reset.disabled=remove.disabled=add.disabled=false
        }
      }
      input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find.click()}}
    }
    rows.append(row)
    if(!plus)input.focus()
  }
  add.onclick=()=>addRow(false)
  let match:{name:string,version:number}|undefined
  function start(){
    match=undefined
    receipt.hidden=email.disabled=true
    party.hidden=true
    rows.replaceChildren()
    hint.hidden=false
    form.reset()
    form.classList.remove('has-error')
    attendance.disabled=attendance.hidden=true
    name.readOnly=false
    submit.hidden=false
    reset.hidden=true
    submit.textContent='Find my name ↗'
    status.textContent=''
    hint.textContent='Enter your full name as it appears on the guest list. You can also reply for guests on your invitation.'
  }
  start()
  reset.onclick=()=>{start();name.focus()}
  form.oninput=()=>{
    status.textContent=''
    form.classList.remove('has-error')
  }
  form.onsubmit=async event=>{
    event.preventDefault()
    if(submit.disabled||submit.hidden)return
    name.value=name.value.trim()
    if(!form.reportValidity())return
    const unchecked=rows.querySelector<HTMLInputElement>('.party-row:not([data-plus]) input:not([readonly])')
    if(unchecked){status.textContent='Select Find guest to check the name first.';unchecked.focus();return}
    const answer=new FormData(form).get('attendance')==='joyfully_accept'?'accepted':'declined'
    const others=Array.from(rows.children,row=>{
      const member=row.querySelector('input')!
      return {answer:row.querySelector('select')!.value,name:member.value,plus:row.hasAttribute('data-plus')}
    })
    const address=email.value.trim()
    const body=match?{...match,answer,others,receipt:address}:{name:name.value}
    email.readOnly=true
    party.disabled=submit.disabled=reset.disabled=attendance.disabled=name.readOnly=true
    status.textContent=match?'Saving your reply…':'Looking for your name…'
    try{
      const response=await fetch('/api/find',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})
      if(!response.ok)throw response.status
      const result=await response.json()
      if(!match){
        if(typeof result.name!=='string'||!Number.isSafeInteger(result.version))throw Error()
        match=result
        receipt.hidden=email.disabled=false
        party.hidden=!result.plus&&!result.household
        add.hidden=!result.household

        if(result.plus)addRow(true)
        hint.hidden=party.hidden
        name.value=result.name
        attendance.hidden=false
        hint.textContent='Remove anyone who will reply separately.'
        submit.textContent='Confirm RSVP ↗'
        reset.textContent='Search another name'
        reset.hidden=false
        status.textContent='Name found. Choose Accept or Decline.'
      }else{
        if(!result.saved)throw Error()
        hint.hidden=false
        receipt.hidden=email.disabled=true
        email.value=""
        party.hidden=attendance.hidden=submit.hidden=true
        hint.textContent='Contact the couple if your plans change.'
        status.textContent=others.length?'Thank you! Replies saved for '+(others.length+1)+' guests. Attending: '+[answer,...others.map(o=>o.answer)].filter(a=>a==='accepted').length+'.':answer==='accepted'?'Thank you! We’ll see you there.':'Thank you for letting us know. We’ll miss you!'
        reset.textContent='Reply for another guest'
      }
    }catch(code){
      if(code===409||code===410||code===412)start()
      if(code===412){
        status.textContent='Your RSVP has already been saved. Contact the couple if you need to make a change.'
        return
      }
      form.classList.add('has-error')
      status.textContent=code===422?'Check each guest’s full name. For a plus-one, enter a first and last name. Contact the couple if the name is already listed.':
        code===406?'Check your email address or leave it blank to continue.':
        code===400?'An attending guest must accompany a plus-one.':
        code===404?'We couldn’t find a unique match. Check your full name or contact the couple.':
        code===409?'The invitation changed. Search again or contact the couple.':
        code===410?'The RSVP deadline has passed. Please contact the couple.':
        code===429?'Please wait a minute before trying again.':
        'We couldn’t verify your request. Please try again.'
    }finally{
      email.readOnly=false
      party.disabled=submit.disabled=reset.disabled=false
      name.readOnly=!!match
      attendance.disabled=!!attendance.hidden
    }
  }
}
