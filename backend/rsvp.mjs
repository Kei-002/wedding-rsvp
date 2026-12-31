import {enqueue} from './mail.mjs'
import {check} from './auth.mjs'
import {scope} from './db.mjs'
import {digest,field} from './guests.mjs'

export async function reply(env,b,actor='guest',match=null){
 const {q,guard,audit}=scope(env)
 const admin=actor!=='guest'
 check(admin||match,403)
 const h=await q(`SELECT h.*,e.deadline,e.title FROM households h JOIN events e ON e.id=h.event
   WHERE h.event=? AND h.archived=0 AND h.id=?`,match?.house??field(b.id)).first()
 check(h,403)
 check(admin||Date.now()<h.deadline*1000,410)
 const guests=(await q('SELECT id,name,answer,companion FROM guests WHERE event=? AND house=? AND archived=0 ORDER BY id',h.id).all()).results
 check(guests.length===1&&!guests[0].companion,403)
 const guest=guests[0]
 const receipt=!admin&&typeof b.receipt==='string'?b.receipt.trim():''
 if(!admin&&b.receipt!==undefined)check(typeof b.receipt==='string'&&receipt.length<=254,406)
 if(receipt)check(/^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(receipt),406)
 check(!('others' in b||'member' in b||'guests' in b||'companion' in b||(!admin&&'answers' in b)))
 if(match)check(guest.id===match.id&&h.version===match.version,409)
 const last=await q('SELECT snapshot,note,version FROM history WHERE event=? AND house=? ORDER BY version DESC LIMIT 1',h.id).first()

 check(Number.isSafeInteger(b.version))
 const note=admin?field(b.note,1000):''
 if(!admin)check(guest.answer==='pending',412)
 if(admin)check(Array.isArray(b.answers)&&b.answers.length===1&&b.answers[0]?.id===guest.id)
 guest.answer=admin?b.answers[0].answer:b.answer
 check(['accepted','declined'].includes(guest.answer))
 const snapshot=JSON.stringify(guests)
 const result={saved:true,version:h.version,attending:guests.filter(g=>g.answer==='accepted').length}
 if(admin&&last?.version===h.version&&last.note===note&&last.snapshot===snapshot&&[h.version,h.version-1].includes(b.version))return result
 check(b.version===h.version,409)
 const ops=[q(`UPDATE households SET version=version+1 WHERE event=? AND id=? AND version=? AND archived=0
   AND (?=1 OR EXISTS(SELECT 1 FROM events WHERE id=households.event AND deadline>unixepoch()))`,h.id,h.version,+admin),...guard()]
 ops.push(env.DB.prepare('UPDATE guests SET answer=? WHERE event=? AND house=? AND id=? AND archived=0').bind(guest.answer,env.EVENT,h.id,guest.id),...guard())
 ops.push(q('INSERT INTO history(event,house,version,actor,snapshot,note) VALUES(?,?,?,?,?,?)',h.id,h.version+1,actor,snapshot,note),
   audit(actor,admin?'override':'reply',h.id))
 if(receipt){
   const line=guest.name.replace(/[\r\n]/g,' ')+' — '+(guest.answer==='accepted'?'Attending':'Declined')
   ops.push(enqueue(env,{...h,email:receipt,label:'there'},'RSVP',h.version+1,
     'Thank you for your RSVP. Your reply:\n\n'+line))
 }

 await env.DB.batch(ops)
 return admin?{...result,version:h.version+1}:{saved:true}
}

// Public invitations only expose the submitted name, never the roster or notes.
const normalize=s=>s.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase()
// Existing D1 databases were provisioned manually. Bootstrap this additive
// review inbox on first use, independently of the invitation roster.
async function ensureInbox(env) {
 await env.DB.prepare(`CREATE TABLE IF NOT EXISTS rsvp_review(
   event TEXT NOT NULL REFERENCES events(id), name TEXT NOT NULL, answer TEXT NOT NULL,
   email TEXT NOT NULL, received INTEGER NOT NULL DEFAULT (unixepoch()),
   PRIMARY KEY(event,name,email,answer))`).all()
}
export async function reviewList(env) {
 await ensureInbox(env)
 return (await scope(env).q('SELECT rowid AS ticket,name,answer,email,received FROM rsvp_review WHERE event=? ORDER BY received DESC').all()).results
}

async function rateLimit(env,source,maximum){
 const {q}=scope(env)
 const minute=Math.floor(Date.now()/60000)
 const key=await digest(source||'local')
 const limit=await q(`INSERT INTO lookup_limits(event,source,minute,attempts) VALUES(?,?,?,1)
   ON CONFLICT(event,source) DO UPDATE SET minute=excluded.minute,
     attempts=CASE WHEN minute=excluded.minute THEN attempts+1 ELSE 1 END
   RETURNING attempts`,key,minute).first()
 check(limit.attempts<=maximum,429)
 await q('DELETE FROM lookup_limits WHERE event=? AND minute<?',minute-1).all()

}
const searchable=value=>normalize(value).normalize('NFD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()

export async function suggestGuests(env,b,source){
 const query=searchable(field(b.name,100,true))
 check(query.length>=2)
 await rateLimit(env,'suggest:'+source,60)
 const rows=await scope(env).q(`SELECT g.name FROM solo g
   JOIN households h ON h.event=g.event AND h.id=g.house
   JOIN events e ON e.id=g.event
   WHERE g.event=? AND h.archived=0 AND e.deadline>unixepoch() ORDER BY g.name`).all()
 const terms=query.split(' ')
 const names=new Map()
 for(const {name} of rows.results){
   const key=normalize(name)
   const candidate=searchable(name)
   if(names.has(key)||!terms.every(term=>candidate.includes(term)))continue
   names.set(key,name)
   if(names.size===8)break
 }
 return [...names.values()]
}

export async function findGuest(env,b,source,direct=false){
 const {q}=scope(env)
 await rateLimit(env,source,12)
 const name=normalize(field(b.name,100,true))
 // Normalize inside the Worker, never choose a namesake.
 const rows=await q(`SELECT g.name,g.house,g.id,g.answer,e.deadline,h.version
   FROM solo g JOIN households h ON h.event=g.event AND h.id=g.house
   JOIN events e ON e.id=g.event WHERE g.event=? AND h.archived=0`).all()
 const matches=rows.results.filter(g=>normalize(g.name)===name)
 if(direct){
   check(['accepted','declined'].includes(b.answer))
   check(Object.keys(b).every(k=>['name','answer','receipt','unlisted'].includes(k)))
   check(b.unlisted===undefined||typeof b.unlisted==='boolean')
   if(matches.length!==1||b.unlisted){
     const event=await q('SELECT deadline FROM events WHERE id=?').first()
     check(event && Date.now()<event.deadline*1000,410)
     const email=field(b.receipt??'',254)
     check(!email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),406)
     await ensureInbox(env)
     await q('INSERT INTO rsvp_review(event,name,answer,email) VALUES(?,?,?,?) ON CONFLICT DO NOTHING',
       field(b.name,100,true),b.answer,email).all()
     return {saved:true,review:true}
   }
   b.version=matches[0].version
 }
 check(matches.length===1,404)
 const guest=matches[0]
 check(Date.now()<guest.deadline*1000,410)
 check(guest.answer==='pending',412)
 check(!('others' in b||'member' in b||'answers' in b))
 if(!('answer' in b))return {name:field(b.name,100,true),version:guest.version}
 check(['accepted','declined'].includes(b.answer))
 check(b.version===guest.version,409)
 return reply(env,b,'guest',guest)
}


// Claim the reviewed submission and record the attendance in one D1 transaction.
export async function resolveReview(env,body,actor) {
 const {q,guard,audit}=scope(env)
 const {ticket,received,name,email,answer}=body.review??{}
 check(Number.isSafeInteger(ticket)&&Number.isSafeInteger(received))
 check(['accepted','declined'].includes(answer))
 const claim=q('DELETE FROM rsvp_review WHERE event=? AND rowid=? AND received=? AND name=? AND email=? AND answer=?',
   ticket,received,field(name,100,true),field(email,254),answer)
 const ops=[claim,...guard()]
 let house,guest,version
 if(body.action==='add'){
   const existing=await q('SELECT name FROM guests WHERE event=? AND archived=0').all()
   check(!existing.results.some(g=>normalize(g.name)===normalize(name)),409)
   house=crypto.randomUUID()
   guest={id:crypto.randomUUID(),name,answer,companion:0}
   version=2
   ops.push(q(`INSERT INTO households(event,id,label,email,category,archived,version)
     VALUES(?,?,?,?,'Unlisted',0,2)`,house,name,email),
     q('INSERT INTO guests(event,house,id,name,answer,diet,archived,companion) VALUES(?,?,?,?,?,? ,0,0)',house,guest.id,name,answer,''))
 }else{
   check(body.action==='match'&&Number.isSafeInteger(body.version))
   house=field(body.house,120,true)
   guest=await q('SELECT id,name,answer,0 AS companion FROM solo WHERE event=? AND house=?',house).first()
   check(guest&&(guest.answer==='pending'||guest.answer===answer),409)
   version=body.version+1
   ops.push(q('UPDATE households SET version=version+1 WHERE event=? AND id=? AND archived=0 AND version=?',house,body.version),...guard(),
     env.DB.prepare("UPDATE guests SET answer=? WHERE event=? AND house=? AND id=? AND archived=0 AND answer IN ('pending',?)").bind(answer,env.EVENT,house,guest.id,answer),...guard())
   guest.answer=answer
 }
 ops.push(q('INSERT INTO history(event,house,version,actor,snapshot,note) VALUES(?,?,?,?,?,?)',
   house,version,actor,JSON.stringify([guest]),'Unlisted RSVP: '+name),audit(actor,'review-'+body.action,house))
 await env.DB.batch(ops)
 return {id:house}
}
