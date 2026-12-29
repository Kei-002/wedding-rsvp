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
 async function show(){
   page=pages.find(p=>encodeURIComponent(p)===location.hash.slice(1))||pages[0]
   document.querySelector('nav').innerHTML=pages.map(p=>'<a '+(p===page?'aria-current="page"':'')+' href="#'+encodeURIComponent(p)+'">'+p+'</a>').join('')
   data=await api('data')
   section.innerHTML='<h2>'+page+'</h2>'+(page===pages[0]?esc(data.title)+' · '+data.role:'Planned for a later release.')
 }
 function refresh(){show().catch(()=>message.textContent='Unable to load. Refresh to sign in again.')}
 window.onhashchange=refresh
 refresh()
}
