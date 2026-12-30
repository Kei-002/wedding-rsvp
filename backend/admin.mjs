import {forms} from './forms.mjs'
export const shell=`<!doctype html><html lang="en"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Wedding • Admin</title><style>${forms}

*{box-sizing:border-box}
body{margin:0;background:#f8f9f6;color:#213e35;font:15px/1.5 system-ui;display:grid;grid-template-columns:232px minmax(0,1fr)}
header{background:#183e34;color:white;padding:32px 18px;min-height:100vh}
h1,h2,h3,p{margin:0}
h1{font:26px Georgia;padding:0 12px 40px}
h1 span{color:#edc598}
nav{display:grid;gap:6px;position:sticky;top:24px}
a{color:#21634e;text-decoration:none;font-weight:550}
nav a{color:#d6e4dc;padding:13px 16px;border-radius:12px;display:flex;gap:13px;align-items:center}
nav a:hover{background:#275244}
nav a[aria-current]{background:#daeddf;color:#183e34}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
main{padding:36px 5%;max-width:1400px;width:100%;margin:auto;margin-top:0;overflow-wrap:anywhere}
.top,.between,.person{display:flex;align-items:center;justify-content:space-between;gap:12px}
.top{margin-bottom:28px}
h2{font:36px Georgia;letter-spacing:-1px}
h3{font-size:19px}
.hero{background:#f3ebdc url(/assets/floral-posy.svg) no-repeat right 6% center;background-size:auto 95%;padding:34px;border-radius:22px;margin-bottom:22px}
.hero h3{font:38px Georgia;margin:8px 0 22px;max-width:68%}
small{font-size:12px;font-weight:650;letter-spacing:.05em}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
article,fieldset,.stats a{background:white;border:1px solid #e0e6df;border-radius:17px;padding:21px;margin:14px 0;min-width:0;box-shadow:0 3px 10px #14332704}
.stats a{margin:0;color:inherit}
.stats b{display:block;font-size:32px;font-weight:600}
.stats a:hover,article:has(summary:hover){border-color:#8cae9f}
.person{padding:14px 0;border-bottom:1px solid #edf0ec}
.person:last-child{border:0;padding-bottom:0}
.person strong{flex:1}
.avatar{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#eee7f7;color:#6a4e82;font-weight:600;flex:none}
.person:nth-child(even) .avatar{background:#f6e7d7;color:#814623}
.badge{display:inline-block;background:#e9eeec;padding:5px 12px;border-radius:22px;font-size:13px;text-transform:capitalize;white-space:nowrap}
.accepted,.sent,.delivered{background:#def3e6;color:#18623d}
.pending,.queued,.retry{background:#fff0d1;color:#87530d}
.declined,.failed,.bounced,.uncertain{background:#fce4e3;color:#983840}
.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin:16px 0}
label{display:grid;gap:5px;font-size:13px;font-weight:550;flex:1 1 155px;min-width:0}
input,select,button,.cta{font:normal 15px system-ui;border:1px solid #cedad3;border-radius:10px;background:white;color:inherit;padding:11px 14px;min-width:0;max-width:100%}
button,.cta{display:inline-block;cursor:pointer;background:#215943;color:white;border:0;margin:4px 6px 4px 0;font-weight:550}
button:hover,.cta:hover{background:#153e30}
summary{cursor:pointer;color:#26634e;font-weight:600;padding:9px 0}
p{color:#52685f;margin:10px 0}
#message:not(:empty){position:sticky;top:6px;background:#fff0d1;padding:14px;z-index:2;border-radius:12px}
@media(max-width:950px){
body{display:block}header{min-height:auto;padding:14px}h1{padding:0 6px 12px;font-size:22px}
nav{display:flex;overflow:auto;white-space:nowrap}nav a{padding:10px 7px;gap:4px;font-size:14px}nav svg{width:16px}
main{padding:24px 4%}.stats{grid-template-columns:1fr 1fr;gap:10px}
.hero{padding:20px;background-size:34% auto;background-position:right 4% center}
.hero h3,h2{font-size:28px}article,.stats a{padding:15px}.person{gap:8px}.badge{padding:4px 8px}
}
body{background:#faf9f8;color:#32282a;font:15px/1.5 "Segoe UI",Arial,sans-serif;grid-template-columns:222px minmax(0,1fr)}
header{background:white;border-right:1px solid #ece6e3;color:#752e40;padding:34px 16px}
h1{font:24px Georgia;padding:0 4px 48px;white-space:nowrap}
h1 span,a,summary{color:#943d50}
nav a{color:#62595a;font-weight:500}
nav a:hover,.person:hover,summary.house:hover{background:#faf5f4}
nav a[aria-current]{background:#f8e8e9;color:#872941;font-weight:650}
main{padding:32px 5%}
.top{margin-bottom:23px}
.top .badge{background:white;border:1px solid #e9e3df}
h2{font:38px Georgia;letter-spacing:-1.3px}
.hero{background:#f7e6e2 url(/assets/floral-garland.svg) no-repeat right center;background-size:38% auto;padding:32px;color:#622337;border-radius:18px;margin:0}
.hero h3{font:34px Georgia;letter-spacing:-.7px;margin:9px 0 15px}
small{letter-spacing:.14em}
progress{appearance:none;border:0;width:45%;height:9px;vertical-align:middle;margin-right:12px;background:#fff;border-radius:10px;overflow:hidden}
progress::-webkit-progress-bar{background:white}
progress::-webkit-progress-value{background:#993e54;border-radius:10px}
progress::-moz-progress-bar{background:#993e54}
article,.stats,fieldset{border:1px solid #eae4e1;border-radius:16px;background:white;box-shadow:0 3px 8px #50262204}
.stats{gap:0;margin:20px 0;padding:20px 0}
.stats a{border:0;border-radius:0;box-shadow:none;padding:0 24px;font-weight:500;color:#64595b;font-size:14px}
.stats a+a{border-left:1px solid #eee6e3}
.stats a:hover span{text-decoration:underline}
.stats b{font:600 30px system-ui;color:#302528}
.stats span:before,.badge:before{content:"";display:inline-block;width:8px;height:8px;background:currentColor;border-radius:50%;margin-right:7px;vertical-align:2px}
.stats span:before{background:#96748a}
.stats a:nth-child(2) span:before{background:#438464}
.stats a:nth-child(3) span:before{background:#e4a032}
.stats a:nth-child(4) span:before{background:#ca6260}
.between{padding:4px 0 14px;border-bottom:1px solid #eee9e6}
.person{color:inherit;font-size:15px;padding:12px 0}
.person strong,.house strong{font-weight:600}
.group{color:#746a6a;width:27%}
.avatar,.person:nth-child(even) .avatar{background:#f6e3e3;color:#803548;font-size:13px}
article:nth-child(3n) .avatar,.person:nth-child(3n) .avatar{background:#e1ede6;color:#34644f}
article:nth-child(3n+1) .avatar,.person:nth-child(3n+1) .avatar{background:#f6ebd8;color:#885624}
button,.cta,.new summary{background:#85334a;border-radius:9px;color:white}
button:hover,.new summary:hover{background:#68263a}
.new summary{display:inline-block;padding:11px 16px}
.new summary::-webkit-details-marker,summary.house::-webkit-details-marker{display:none}
.new[open]{background:white;padding:14px;border-radius:12px}
#results{border-radius:14px;overflow:hidden;margin-top:18px}
#results article:has(.house){margin:0;border-radius:0;padding:0;border-bottom:none}
#results article:has(.house):last-child{border-bottom:1px solid #eae4e1}
.house{display:grid;grid-template-columns:38px 1fr 1fr auto 18px;align-items:center;gap:16px;padding:16px 20px;color:inherit}
.house em,.contact{display:block;color:#756b6c;font:14px/1.6 "Segoe UI",Arial,sans-serif}
.arrow{font:24px Arial;color:#766668}
details[open]>.house .arrow{transform:rotate(90deg)}
.inside{padding:0 20px 18px}
.inside>p{display:none}
input,select{border-color:#ded8d5}
@media(max-width:950px){
body{display:block}header{padding:12px 4%;border-bottom:1px solid #ece6e3}
h1{font-size:22px;padding:0 0 10px}
nav{justify-content:space-between;gap:0}
nav a{font-size:14px;padding:10px 6px}
main{padding:20px 4% 36px}
.top{margin-bottom:16px}
h2{font-size:31px}
.hero{padding:18px;background-size:42% auto;background-position:right -18px center}
.hero h3{font-size:25px;max-width:65%}
.stats{padding:0;margin:14px 0}
.stats a{padding:12px 14px;border-radius:0}.stats{overflow:hidden;background:white}.stats a{background:transparent}
.stats a:nth-child(3){border-left:0}
.stats a:nth-child(n+3){border-top:1px solid #eee6e3}
.stats b{font-size:24px}
.group,.contact{display:none}
.inside>p{display:block}
.house{grid-template-columns:36px 1fr auto 12px;padding:12px;gap:9px}
.house em{font-size:12px}
.avatar{width:34px;height:34px}
.row{gap:8px}
section>.row label:first-child{flex-basis:100%}
.badge{font-size:12px}
}
@media(max-width:375px){nav svg{display:none}.house .avatar{display:none}.house{grid-template-columns:1fr auto 12px}}
:focus-visible{outline:3px solid #b95675;outline-offset:2px}
select{appearance:auto}
.person strong,.house>span{min-width:0}
@media(max-width:375px){.hero{background-size:30% auto}.stats a{font-size:12px;padding:12px 8px}section>.row label{flex-basis:125px}}
.new{margin-bottom:16px}
.new summary:before{content:"+ ";font-size:18px}
section:has(.new) {position:relative}
@media(min-width:1050px){.new:not([open]){position:absolute;right:0;top:-68px}main:has(.new) .top .badge{display:none}}
.house em,.mailrow em{display:block;font:13px/1.55 "Segoe UI",Arial,sans-serif;color:#716669}
.house strong,.mailrow strong{font-weight:600}
.contact{color:#716669;font-size:14px}
.inside details{padding:10px 0}
.inside form{border-top:1px solid #eee6e3}
.inside form label{flex:1 1 175px}
.capture,.tools,.mailrow{display:flex;align-items:center;gap:12px}
.capture{background:#f8e7e3;border-radius:16px;padding:22px 24px;justify-content:space-between;color:#642438}
.capture strong{font:24px Georgia}
.capture p{margin:4px 0 0;color:#714952;font-size:14px}
.tools{flex-wrap:wrap;gap:8px}
.tools button,.mailrow button{margin:0}
.tools button+button,.mailrow button{color:#803148;border:1px solid #dfbcc4;background:white}
.tools button+button:hover,.mailrow button:hover{background:#fff3f4}
#results .mailrow{margin:0;border-radius:0;padding:14px 20px;border-bottom:none}
#results .mailrow:last-child{border-bottom:1px solid #eae4e1}
.delivery{margin-left:auto;text-align:right;flex:none}
.delivery em{margin-top:3px;font-size:12px}
.queued,.mixed{background:#edeaf6;color:#594588}
.sent{background:#e1edf9;color:#295882}
#count{color:#716669;font-size:14px}
@media(max-width:950px){
.capture{align-items:start;flex-direction:column;padding:16px}
.tools button,.mailrow button{font-size:14px;padding:11px}
#results .mailrow{padding:13px 10px;gap:9px;flex-wrap:wrap}
.mailrow button{margin-left:auto}
.mailrow:has(button) .avatar{display:none}
.contact{display:none}
.house strong,.mailrow strong{font-size:14px}
}
@media(max-width:480px){
.mailrow .avatar{display:none}
.mailrow>div:first-of-type{flex:1;min-width:95px}
.house em,.mailrow em{font-size:12px}
.inside form label{flex-basis:100%}
}
@media(max-width:360px){.tools{display:grid;width:100%}}
</style><header><h1><span>♡</span> Wedding desk</h1><nav></nav></header><main><div role=status id=message></div><div class=top></div><section></section></main>
<script type=module src="/admin/app.js"></script></html>`
export function client(){
 const pages=['Dashboard','Guests','RSVPs','Email']
 const section=document.querySelector('section'), message=document.querySelector('#message')
 const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
 let data,page
 async function api(path,body){
   const res=await fetch('/admin/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
   if(!res.ok)throw Error(res.status===409?'Changed elsewhere. Refresh before editing.':'Request rejected. Check fields and permissions.')
   return res.json()
 }
 const icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M16 21v-2a6 6 0 0 0-12 0v2 M10 3a4 4 0 1 0 .01 0 M16 4q6 4 0 8 M18 15q4 1 4 6','M5 4h14v17H5z M9 3h6v4H9z M8 13l3 3 5-6','M2 5h20v14H2z M2 6l10 8 10-8']
 const badge=a=>'<span class="badge '+esc(a)+'">'+esc(a)+'</span>'
 const person=g=>'<div class=person><span class=avatar>'+esc(g.name.slice(0,1).toUpperCase())+'</span><strong>'+esc(g.name)+(g.companion?' <small>+1</small>':'')+'</strong>'+badge(g.archived?'archived':g.answer)+'</div>'
 function dashboard(){
   const active=new Set(data.houses.filter(h=>!h.archived).map(h=>h.id))
   const guests=data.guests.filter(g=>active.has(g.house)&&!g.archived)
   const counts=['accepted','pending','declined'].map(a=>guests.filter(g=>g.answer===a).length)
   const replies=counts[0]+counts[2]
   const percent=guests.length?Math.round(100*replies/guests.length):0
   const waiting=guests.filter(g=>g.answer==='pending')
   section.innerHTML='<div class=hero><small>RSVP PROGRESS</small><h3>'+replies+' of '+guests.length+' guests replied</h3>'+
     '<progress aria-label="Replies" value="'+replies+'" max="'+(guests.length||1)+'"></progress><strong>'+percent+'%</strong></div>'+
     '<div class=stats>'+['Total guests','Attending','Awaiting reply','Declined'].map((label,i)=>
       '<a href="'+(i?'#RSVPs':'#Guests')+'" data-filter="'+(['','accepted','pending','declined'][i])+'"><span>'+label+'</span><b>'+[guests.length,...counts][i]+'</b></a>').join('')+'</div>'+
     '<article><div class=between><h3>Awaiting reply</h3><a href="#RSVPs" data-filter="pending">View all →</a></div>'+
     (waiting.slice(0,6).map(g=>'<a class=person href="#RSVPs" data-person="'+esc(g.name)+'"><span class=avatar>'+initials(g.name)+'</span><strong>'+esc(g.name)+(g.companion?' <small>+1</small>':'')+'</strong><span class=group>'+esc(data.houses.find(h=>h.id===g.house)?.category)+'</span>'+badge('pending')+'</a>').join('')||
     (guests.length?'<p>Everyone has replied.</p>':'<p>Add a household to start tracking replies.</p>'))+'</article>'
 }
 const initials=name=>esc(name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase())
 let search=''
 function household(h){
   const members=roster(h).filter(g=>!g.archived)
   const states=[...new Set(members.map(g=>g.answer))]
   return '<article><details><summary class=house><span class=avatar>'+initials(h.label)+'</span><span><strong>'+esc(h.label)+'</strong><em>'+esc(h.category||'Household')+' · '+members.length+(members.length===1?' guest':' guests')+'</em></span><span class=contact>'+esc(h.email)+'</span>'+
     (states.length===1?badge(states[0]):badge(states.length?'Mixed':'Archived'))+'<span class=arrow>›</span></summary>'+
     '<div class=inside><p>'+esc(h.email)+'</p>'+roster(h).map(person).join('')+
     (editor()?'<details><summary>Edit household</summary>'+edit(h)+'</details>'+(!h.archived?'<button data-link="'+h.id+'">'+(h.linked?'Replace':'Create')+' & copy invitation link</button>':''):'')+'</div></details></article>'
 }
 let filter=''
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
 function response(h){
   const guests=roster(h).filter(g=>!g.archived)
   const states=[...new Set(guests.map(g=>g.answer))]
   const status=states.length===1?states[0]:states.length?'mixed':'archived'
   const notes=data.history.filter(r=>r.house===h.id).length
   return '<article><details><summary class=house><span class=avatar>'+initials(h.label)+'</span><span><strong>'+esc(h.label)+'</strong><em>'+esc(h.category||'Household')+' · '+guests.length+(guests.length===1?' guest':' guests')+'</em></span>'+
     '<span class=contact>'+ (notes?notes+(notes===1?' entry':' entries'):'No history')+'</span>'+badge(status)+'<span class=arrow>›</span></summary>'+
     '<div class=inside><p>'+esc(h.email)+'</p>'+roster(h).map(person).join('')+review(h)+'</div></details></article>'
 }
 function mailbox(){
   const names=new Map(data.houses.map(h=>[h.id,h.label]))
   const jobs=data.jobs.map(j=>({...j,label:names.get(j.house)||j.house}))
   const attention=j=>['failed','uncertain','retry'].includes(j.state)||j.delivery==='bounced'
   const actions=editor()?'<div class=tools><button data-mail="Invitation">Queue invitation</button><button data-mail="Reminder">Queue reminder</button></div>':''
   section.innerHTML='<div class=capture><div><strong>Capture only</strong><p>Guests receive no email in this test mode.</p></div>'+actions+'</div>'+
     '<div class=row>'+input('lookup','Find a household')+'<label>Message<select name=template><option value="">All messages</option>'+[...new Set(jobs.map(j=>j.template))].map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label>'+
     '<label>Status<select name=state><option value="">All statuses</option><option value="attention">Needs attention</option>'+[...new Set(jobs.flatMap(j=>[j.state,j.delivery]))].map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label></div>'+
     '<div class=between><h3>Activity</h3><span role=status id=count></span></div><div id=results></div>'
   const results=section.querySelector('#results')
   function render(){
     const value=k=>section.querySelector('[name='+k+']').value
     const state=value('state')
     const list=jobs.filter(j=>j.label.toLowerCase().includes(value('lookup').trim().toLowerCase())&&
       (!value('template')||value('template')===j.template)&&
       (!state||(state==='attention'?attention(j):j.state===state||j.delivery===state)))
     section.querySelector('#count').textContent=list.length+(list.length===1?' message':' messages')
     results.innerHTML=list.map(j=>'<article class=mailrow><span class=avatar>'+initials(j.label)+'</span><div><strong>'+esc(j.label)+'</strong><em>'+esc(j.template)+' · '+j.attempts+(j.attempts===1?' attempt':' attempts')+'</em>'+
       (j.state==='retry'?'<em>Next retry '+esc(new Date(j.due*1000).toLocaleString())+'</em>':'')+'</div>'+
       '<div class=delivery>'+badge(j.state)+'<em>Delivery: '+esc(j.delivery)+'</em></div>'+
       (editor()&&j.state==='failed'?'<button data-retry="'+esc(j.id)+'">Retry</button>':'')+'</article>').join('')||
       '<p>'+(jobs.length?'No messages match these filters.':'No messages queued yet.')+'</p>'
   }
   section.querySelectorAll('input,select').forEach(el=>el.oninput=render)
   render()
 }
 function directory(){
   section.innerHTML='<div class=row>'+input('search','Find a name, group or email')+'<label>Attendance<select name=answer><option value="">All</option><option>accepted</option><option>declined</option><option>pending</option></select></label><label>Households<select name=visibility><option value="0">Active</option><option value="1">Archived</option></select></label></div>'+
    (editor()&&page==='Guests'?'<details class=new><summary>Add household</summary>'+edit({})+'</details>':'')+'<div id=results></div>'
   section.querySelector('[name=answer]').value=filter
   section.querySelector('[name=search]').value=search
   search=''
   filter=''
   function render(){
     const value=k=>section.querySelector('[name='+k+']').value
     section.querySelector('#results').innerHTML=data.houses.filter(h=>String(h.archived)===value('visibility')&&
       [h.label,h.email,h.category,...roster(h).map(g=>g.name)].join(' ').toLowerCase().includes(value('search').toLowerCase())&&
       (!value('answer')||roster(h).some(g=>!g.archived&&g.answer===value('answer')))).map(page==='Guests'?household:response).join('')||'<p>No matching households.</p>'
   }
   section.querySelectorAll('[name=search],[name=visibility],[name=answer]').forEach(el=>el.oninput=render)
   render()
 }
 async function run(fn){
   message.textContent=''
   try{await fn();await show()}catch(e){message.textContent=e.message}
 }
 const actions=e=>{
   if(e.target.closest('[data-person]'))search=e.target.closest('[data-person]').dataset.person
   if(e.target.closest('[data-filter]'))filter=e.target.closest('[data-filter]').dataset.filter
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
   document.querySelector('nav').innerHTML=pages.map((p,i)=>'<a '+(p===page?'aria-current="page"':'')+' href="#'+encodeURIComponent(p)+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"></path></svg>'+p+'</a>').join('')
   data=await api('data')
   section.onclick=actions
   document.querySelector('.top').innerHTML='<h2>'+(page==='Dashboard'?esc(data.title):page==='Guests'?'Guest list':page)+'</h2>'+badge(data.role)
   document.querySelector('[aria-current]').scrollIntoView({block:'nearest',inline:'nearest'})
   if(page==='Email'){
     mailbox()
     section.onclick=e=>{
       const {mail,retry}=e.target.dataset
       if(mail&&confirm('Queue for eligible households?'))run(()=>api('mail',{template:mail,request:crypto.randomUUID()}))
       if(retry)run(()=>api('retry',{id:retry}))
     }
     return
   }
   if(page==='Guests'||page==='RSVPs')return directory()
   dashboard()
 }
 function refresh(){show().catch(()=>message.textContent='Unable to load. Refresh to sign in again.')}
 window.onhashchange=refresh
 refresh()
}
