export const shell=`<!doctype html><html lang="en"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Wedding • Admin</title><style>
*{box-sizing:border-box}body{margin:0;background:#f8f6ef;color:#243e36;font:16px/1.55 system-ui}
header,main{max-width:980px;margin:auto;padding:1rem}h1,h2{font:normal 2rem Georgia}
nav,.row{display:flex;flex-wrap:wrap;gap:.6rem;align-items:end}
a{color:inherit;padding:.35rem}a[aria-current]{border-bottom:2px solid #98613b}
article,fieldset{background:white;border:1px solid #d9d9ce;border-radius:10px;padding:1rem;margin:1rem 0;min-width:0;overflow-wrap:anywhere}
input,select,textarea,button{font:inherit;padding:.55rem;border:1px solid #abbab4;border-radius:6px;max-width:100%}
label{display:grid;gap:.25rem;min-width:0;flex:1 1 170px}button{cursor:pointer;background:#245343;color:white}button:disabled{opacity:.55}
summary{cursor:pointer}#message{position:sticky;top:0;background:#ffebcd;overflow-wrap:anywhere;z-index:1}
</style><header><h1>Wedding register</h1><nav></nav></header><main><div role=status id=message></div><section></section></main>
<script type=module src="/admin/app.js"></script></html>`
export function client(){
 const pages=['Dashboard','Guests','RSVPs','Email','Seating','Guestbook','Event settings']
 const section=document.querySelector('section'), message=document.querySelector('#message')
 const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
 let data,page
 async function api(path,body){
   const res=await fetch('/admin/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
   if(!res.ok)throw Error(res.status===409?'Changed elsewhere. Refresh before editing.':'Request rejected. Check fields and permissions.')
   return res.json()
 }
 const roster=h=>data.guests.filter(g=>g.house===h.id)
 const input=(key,label,v='',type='text')=>'<label>'+label+'<input type="'+type+'" name="'+key+'" value="'+esc(v)+'"></label>'
 const archive=v=>'<label>Visibility<select name="archived"><option value="">Active</option><option value="1" '+(v?'selected':'')+'>Archived</option></select></label>'
 function slot(g={}){
   return '<fieldset class="row" data-id="'+esc(g.id)+'" data-plus="'+Number(!!g.companion)+'">'+input('name',g.companion?'Plus-one':'Guest',g.name)+input('diet','Dietary notes',g.diet)+(g.id?archive(g.archived):'<button type=button data-remove>Remove</button>')+'</fieldset>'
 }
 function edit(h){
   return '<form data-save="'+esc(h.id)+'"><div class=row>'+input('label','Household',h.label)+input('email','Contact email',h.email,'email')+input('category','Group',h.category)+archive(h.archived)+'</div><div class=slots>'+
     (h.id?roster(h).map(slot).join(''):slot())+'</div><div class=row><button type=button data-add="0">Add guest</button><button type=button data-add="1">Add plus-one</button><button>Save household</button></div><p>Saving revokes existing links. Keep at least one active named guest.</p></form>'
 }
 const read=el=>Object.fromEntries(new FormData(el))
 const editor=()=>data.role==='editor'
 function review(h){
   const history=data.history.filter(r=>r.house===h.id)
   const log=history.map(r=>'<p>'+esc(new Date(r.created*1000).toLocaleString())+' · '+esc(r.actor)+'<br>'+JSON.parse(r.snapshot).map(g=>esc(g.name)+' '+esc(g.answer)).join(', ')+'<br>'+esc(r.note)+'</p>').join('')
   return '<details><summary>History & notes ('+history.length+')</summary>'+log+'</details>'+
    (editor()&&!h.archived?'<form data-override="'+h.id+'"><div class=row>'+roster(h).filter(g=>!g.archived).map(g=>
     '<label>'+esc(g.name)+'<select required name="'+g.id+'"><option value="">Choose</option>'+['accepted','declined'].map(a=>'<option '+(a===g.answer?'selected':'')+'>'+a+'</option>').join('')+'</select></label>').join('')+
     input('note','Note visible to guests',history[0]?.note)+'<button>Override RSVP</button></div></form>':'')
 }
 function directory(){
   section.innerHTML='<h2>'+page+'</h2><div class=row>'+input('search','Find a name, group or email')+'<label>Attendance<select name=answer><option value="">All</option><option>accepted</option><option>declined</option><option>pending</option></select></label><label>Households<select name=visibility><option value="0">Active</option><option value="1">Archived</option></select></label></div>'+
    (editor()&&page==='Guests'?'<article><details><summary>Add household</summary>'+edit({})+'</details></article>':'')+'<div id=results></div>'
   function render(){
     const value=k=>section.querySelector('[name='+k+']').value
     section.querySelector('#results').innerHTML=data.houses.filter(h=>String(h.archived)===value('visibility')&&
       [h.label,h.email,h.category,...roster(h).map(g=>g.name)].join(' ').toLowerCase().includes(value('search').toLowerCase())&&
       (!value('answer')||roster(h).some(g=>!g.archived&&g.answer===value('answer')))).map(h=>
         '<article><strong>'+esc(h.label)+'</strong> · '+esc(h.category)+' · '+esc(h.email)+'<p>'+roster(h).map(g=>esc(g.name)+' — '+(g.archived?'archived':g.answer)).join('<br>')+'</p>'+
         (editor()&&page==='Guests'?'<details><summary>Edit household</summary>'+edit(h)+'</details>'+(!h.archived?'<button data-link="'+h.id+'">'+(h.linked?'Replace':'Create')+' & copy invitation link</button>':''):'')+
         (page==='RSVPs'?review(h):'')+'</article>').join('')||'<p>No matching households.</p>'
   }
   section.querySelectorAll('[name=search],[name=visibility],[name=answer]').forEach(el=>el.oninput=render)
   render()
 }
 async function run(fn){
   message.textContent=''
   try{await fn();await show()}catch(e){message.textContent=e.message}
 }
 section.onclick=e=>{
   const t=e.target
   if(t.hasAttribute('data-remove'))t.closest('fieldset').remove()
   if(t.dataset.add)t.form.querySelector('.slots').insertAdjacentHTML('beforeend',slot({companion:+t.dataset.add,name:+t.dataset.add?'Plus-one':''}))
   if(t.dataset.link)run(async()=>{
     const {id,version}=data.houses.find(h=>h.id===t.dataset.link)
     const {token}=await api('link',{id,version})
     const url=location.origin+'/#invite='+token
     try{await navigator.clipboard.writeText(url);message.textContent='Invitation link copied.'}catch{message.textContent='Copy this private link '+url}
   })
 }
 section.onsubmit=e=>{
   e.preventDefault()
   const f=e.target,id=f.dataset.save
   if(f.dataset.override)return run(async()=>{
     const {id,version}=data.houses.find(h=>h.id===f.dataset.override)
     const {note,...fields}=read(f)
     await api('override',{id,version,note,answers:Object.entries(fields).map(([id,answer])=>({id,answer}))})
     message.textContent='Response saved.'
   })
   const guests=[...f.querySelectorAll('fieldset')].map(el=>({id:el.dataset.id,companion:+el.dataset.plus,...Object.fromEntries([...el.querySelectorAll('[name]')].map(i=>[i.name,i.value]))}))
   run(async()=>{
     await api('save',{...read(f),id,version:data.houses.find(h=>h.id===id)?.version,guests})
     message.textContent='Household saved.'
   })
 }
 async function show(){
   page=pages.find(p=>encodeURIComponent(p)===location.hash.slice(1))||pages[0]
   document.querySelector('nav').innerHTML=pages.map(p=>'<a '+(p===page?'aria-current="page"':'')+' href="#'+encodeURIComponent(p)+'">'+p+'</a>').join('')
   data=await api('data')
   if(page==='Email'){
     section.innerHTML='<h2>Email · capture only</h2>'+(editor()?['Invitation','Reminder'].map(t=>'<button data-mail="'+t+'">Queue '+t+'</button>').join(''):'')+
       data.jobs.map(j=>'<article>'+esc(j.template)+' · '+esc(j.house)+' · '+esc(j.state)+' / '+esc(j.delivery)+' · attempts '+j.attempts+(j.state==='retry'?' · '+new Date(j.due*1000).toISOString():'')+(editor()&&j.state==='failed'?'<button data-retry="'+j.id+'">Retry</button>':'')+'</article>').join('')
     section.onclick=e=>{
       const {mail,retry}=e.target.dataset
       if(mail&&confirm('Queue for eligible households?'))run(()=>api('mail',{template:mail,request:crypto.randomUUID()}))
       if(retry)run(()=>api('retry',{id:retry}))
     }
     return
   }
   if(page==='Guests'||page==='RSVPs')return directory()
   section.innerHTML='<h2>'+page+'</h2>'+(page===pages[0]?esc(data.title)+' · '+data.role:'Planned for a later release.')
 }
 function refresh(){show().catch(()=>message.textContent='Unable to load. Refresh to sign in again.')}
 window.onhashchange=refresh
 refresh()
}
