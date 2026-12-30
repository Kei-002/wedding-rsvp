import {enqueue} from './mail.mjs'
import {check} from './auth.mjs'
import {scope} from './db.mjs'
import {digest,field} from './guests.mjs'

export async function reply(env,b,actor='guest',preview=false,match=null){
 const {q,guard,audit}=scope(env)
 const admin=actor!=='guest'
 if(!admin&&!match)check(typeof b.token==='string'&&/^[a-f0-9]{64}$/.test(b.token),403)
 const h=await q(`SELECT h.*,e.deadline,e.title FROM households h JOIN events e ON e.id=h.event
   WHERE h.event=? AND h.archived=0 AND h.${admin||match?'id':'token'}=?`,match?.house??(admin?field(b.id):await digest(b.token))).first()
 check(h,403)
 check(admin||Date.now()<h.deadline*1000,410)
 const guests=(await q('SELECT id,name,answer,companion FROM guests WHERE event=? AND house=? AND archived=0 ORDER BY id',h.id).all()).results
 const submitted=[]
 const receipt=match&&typeof b.receipt==='string'?b.receipt.trim():''
 if(match&&b.receipt!==undefined)check(typeof b.receipt==='string'&&receipt.length<=254,406)
 if(receipt)check(/^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(receipt),406)
 if(match){
   const guest=guests.find(g=>g.id===match.id)
   check(guest?.answer==='pending'&&h.version===match.version,409)
   guest.answer=b.answer
   submitted.push(guest)
   const availablePlus=guests.filter(g=>!searchable(g)&&g.answer==='pending')
   const extra=b.others??[]
   check(Array.isArray(extra)&&extra.length<guests.length,422)
   for(const item of extra){
     check(['accepted','declined'].includes(item?.answer))
     let candidates
     if(item.plus===true){
       check(!guest.companion&&availablePlus.length===1,422)
       if(item.answer==='accepted'||item.name?.trim()){
         const full=field(item.name,100,true).normalize('NFC').replace(/\s+/gu,' ')
         check(searchable({name:full,companion:true})&&/\p{L}.* .*\p{L}/u.test(full),422)
         const active=await q('SELECT g.name FROM guests g JOIN households h ON g.house=h.id AND g.event=h.event WHERE g.event=? AND g.archived=0 AND h.archived=0').all()
         check(!active.results.some(g=>normalize(g.name)===normalize(full)),422)
         availablePlus[0].name=full
       }
       candidates=availablePlus
     }else{
       const name=normalize(field(item.name,100,true))
       candidates=guests.filter(g=>searchable(g)&&normalize(g.name)===name)
     }
     check(candidates.length===1&&candidates[0].answer==='pending',422)
     candidates[0].answer=item.answer
     submitted.push(candidates[0])
   }
 }
 const last=await q('SELECT snapshot,note,version FROM history WHERE event=? AND house=? ORDER BY version DESC LIMIT 1',h.id).first()
 if(preview)return {version:h.version,guests,note:last?.note||''}
 if(!match)check(Number.isSafeInteger(b.version)&&Array.isArray(b.answers)&&guests.length>0&&b.answers.length===guests.length)
 const note=match?(last?.note||''):field(b.note,1000)
 if(!match)for(const g of guests){
   const entry=b.answers.find(a=>a?.id===g.id)
   check(entry&&['accepted','declined'].includes(entry.answer))
   g.answer=entry.answer
 }
 check(!guests.some(g=>g.companion&&g.answer==='accepted')||guests.some(g=>!g.companion&&g.answer==='accepted'))
 const snapshot=JSON.stringify(guests)
 const result={saved:true,version:h.version,attending:guests.filter(g=>g.answer==='accepted').length}
 if(!match&&last?.version===h.version&&last.note===note&&last.snapshot===snapshot&&[h.version,h.version-1].includes(b.version))return result
 check(b.version===h.version,409)
 const ops=[q(`UPDATE households SET version=version+1 WHERE event=? AND id=? AND version=? AND archived=0
   AND (?=1 OR EXISTS(SELECT 1 FROM events WHERE id=households.event AND deadline>unixepoch()))`,h.id,h.version,+admin),...guard()]
 for(const g of guests)ops.push(env.DB.prepare('UPDATE guests SET answer=?,name=? WHERE event=? AND house=? AND id=?').bind(g.answer,g.name,env.EVENT,h.id,g.id))
 ops.push(q('INSERT INTO history(event,house,version,actor,snapshot,note) VALUES(?,?,?,?,?,?)',h.id,h.version+1,actor,snapshot,note),
   audit(actor,admin?'override':'reply',h.id))
 if(receipt){
   const lines=submitted.map(g=>g.name.replace(/[\r\n]/g,' ')+' — '+(g.answer==='accepted'?'Attending':'Declined'))
   ops.push(enqueue(env,{...h,email:receipt,label:'there'},'RSVP',h.version+1,
     'Thank you for your RSVP. Here are the replies you submitted:\n\n'+lines.join('\n')))
 }
 if(!match&&h.email)ops.push(enqueue(env,h,'RSVP',h.version+1,'Your RSVP has been recorded. Attending: '+result.attending))
 await env.DB.batch(ops)
 return match?{saved:true}:{...result,version:h.version+1}
}

// Public invitations only expose the submitted name, never the roster or notes.
const normalize=s=>s.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase()
function searchable(g){
 return !g.companion||!/^(?:plus[ -]?one|\+\s*1|companion|guest|tbd|unnamed|plus 1)$/u.test(normalize(g.name))
}
export async function findGuest(env,b,source){
 const {q}=scope(env)
 const minute=Math.floor(Date.now()/60000)
 const key=await digest(source||'local')
 const limit=await q(`INSERT INTO lookup_limits(event,source,minute,attempts) VALUES(?,?,?,1)
   ON CONFLICT(event,source) DO UPDATE SET minute=excluded.minute,
     attempts=CASE WHEN minute=excluded.minute THEN attempts+1 ELSE 1 END
   RETURNING attempts`,key,minute).first()
 check(limit.attempts<=30,429)
 await q('DELETE FROM lookup_limits WHERE event=? AND minute<?',minute-1).all()

 const name=normalize(field(b.name,100,true))
 const rows=await q(`SELECT g.name,g.house,g.id,g.answer,g.companion,e.deadline,h.version
   FROM guests g JOIN households h ON h.event=g.event AND h.id=g.house
   JOIN events e ON e.id=g.event
   WHERE g.event=? AND h.archived=0 AND g.archived=0`).all()
 const matches=rows.results.filter(g=>searchable(g)&&normalize(g.name)===name)
 check(matches.length===1,404)
 const guest=matches[0]
 check(Date.now()<guest.deadline*1000,410)
 check(guest.answer==='pending',412)
 if(!('answer' in b)){
   const roster=rows.results.filter(g=>g.house===guest.house)
   const rest=roster.filter(g=>g.id!==guest.id&&g.answer==='pending')
   if('member' in b){
     const member=normalize(field(b.member,100,true))
     const found=rest.filter(g=>searchable(g)&&normalize(g.name)===member)
     check(found.length===1,422)
     return {name:found[0].name}
   }
   return {name:guest.name,version:guest.version,
     plus:!guest.companion&&rest.filter(g=>!searchable(g)).length===1,
     household:rest.some(searchable)}
 }
 check(['accepted','declined'].includes(b.answer))
 check(b.version===guest.version,409)
 return reply(env,b,'guest',false,guest)
}

