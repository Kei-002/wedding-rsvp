export function connect(form:HTMLFormElement,token=''){
  const name=form.querySelector<HTMLInputElement>('[name=name]')!
  const code=form.querySelector<HTMLInputElement>('[name=code]')!
  const attendance=form.querySelector<HTMLFieldSetElement>('fieldset')!
  const email=form.querySelector<HTMLInputElement>('[type=email]')!
  const submit=form.querySelector<HTMLButtonElement>('button')!
  const hint=form.querySelector<HTMLElement>('.preview-note')!
  const status=form.querySelector<HTMLElement>('#form-status')!
  const reset=document.createElement('button')
  reset.type='button'
  reset.className='wide find-again'
  reset.textContent='Search another name'
  form.append(reset)
  let version:number|undefined
  let privateLink=!!token

  function stage(state:'search'|'reply'|'saved'){
    const show=state==='reply'
    attendance.hidden=attendance.disabled=!show
    email.disabled=email.closest('label')!.hidden=!show
    code.disabled=code.closest('label')!.hidden=state!=='search'||privateLink
    name.readOnly=state!=='search'||privateLink
    name.closest('label')!.hidden=privateLink&&state==='search'
    submit.hidden=state==='saved'
    submit.textContent=show?'Confirm RSVP ↗':privateLink?'Check invitation':'Find my name ↗'
    reset.hidden=state==='search'&&!privateLink
    hint.textContent=state==='search'?(privateLink?'Checking your invitation…':'Enter your full name and the code on your invitation.'):
      state==='saved'?'Contact the couple if your plans change.':'Please reply for yourself only.'
  }
  reset.onclick=()=>{
    privateLink=false
    reset.textContent='Search another name'
    history.replaceState(null,'',location.pathname+location.search+'#rsvp')
    version=undefined
    form.reset()
    name.value=code.value=email.value=status.textContent=''
    form.classList.remove('has-error')
    stage('search')
    name.focus()
  }
  form.oninput=()=>{status.textContent='';form.classList.remove('has-error')}
  async function send(){
    if(submit.hidden||submit.disabled)return
    name.value=name.value.trim()
    code.value=code.value.trim()
    if(!form.reportValidity())return
    const saving=version!==undefined
    const answer=new FormData(form).get('attendance')==='accepted'?'accepted':'declined'
    const identity=privateLink?{token}:{name:name.value.trim(),code:code.value.trim()}
    const path=privateLink?(saving?'rsvp':'invite'):'find'
    const payload=saving?{...identity,answer,version,receipt:email.value.trim()}:identity
    submit.disabled=reset.disabled=name.readOnly=code.readOnly=email.readOnly=attendance.disabled=true
    status.textContent=saving?'Saving your reply…':'Checking your invitation…'
    try{
      const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)})
      if(!res.ok)throw res.status
      const result=await res.json()
      if(!saving){
        if(result.answer&&result.answer!=='pending')throw 412
        if(typeof result.name!=='string'||!Number.isSafeInteger(result.version))throw Error()
        name.value=result.name
        version=result.version
        stage('reply')
        status.textContent=''
      }else{
        if(!result.saved)throw Error()
        stage('saved')
        status.textContent=answer==='accepted'?'Thank you! We’ll see you there.':'Thank you for letting us know. We’ll miss you!'
        reset.textContent='Return to name search'
        email.value=code.value=''
      }
    }catch(error){
      if(error===412){
        stage('saved')
        status.textContent='Your RSVP has already been saved. Contact the couple to make a change.'
        return
      }
      if(error===409||error===403||error===404){
        version=undefined
        stage('search')
      }
      form.classList.add('has-error')
      status.textContent=error===404?'Check your full name and invitation code, or contact the couple.':
        error===403?'Please ask the couple for a current invitation.':
        error===409?'Your invitation changed. Check it again.':
        error===410?'The RSVP deadline has passed. Please contact the couple.':
        error===406?'Check the email address or leave it blank.':
        error===429?'Please wait a minute before trying again.':'Please try again or contact the couple.'
    }finally{
      submit.disabled=reset.disabled=code.readOnly=email.readOnly=false
      attendance.disabled=!!attendance.hidden
      name.readOnly=privateLink||version!==undefined
    }
  }
  form.onsubmit=e=>{e.preventDefault();void send()}
  stage('search')
  if(privateLink)void send()
}
