import {enqueue} from './mail.mjs'
import {check} from './auth.mjs'
import {scope} from './db.mjs'
import {digest,field} from './guests.mjs'

export async function reply(env,b,actor='guest',preview=false){
 const {q,guard,audit}=scope(env)
 const admin=actor!=='guest'
 if(!admin)check(typeof b.token==='string'&&/^[a-f0-9]{64}$/.test(b.token),403)
 const h=await q(`SELECT h.*,e.deadline,e.title FROM households h JOIN events e ON e.id=h.event
   WHERE h.event=? AND h.archived=0 AND h.${admin?'id':'token'}=?`,admin?field(b.id):await digest(b.token)).first()
 check(h,403)
 check(admin||Date.now()<h.deadline*1000,410)
 const guests=(await q('SELECT id,name,answer,companion FROM guests WHERE event=? AND house=? AND archived=0 ORDER BY id',h.id).all()).results
 const last=await q('SELECT snapshot,note,version FROM history WHERE event=? AND house=? ORDER BY version DESC LIMIT 1',h.id).first()
 if(preview)return {version:h.version,guests,note:last?.note||''}
 check(Number.isSafeInteger(b.version)&&Array.isArray(b.answers)&&guests.length>0&&b.answers.length===guests.length)
 const note=field(b.note,1000)
 for(const g of guests){
   const entry=b.answers.find(a=>a?.id===g.id)
   check(entry&&['accepted','declined'].includes(entry.answer))
   g.answer=entry.answer
 }
 check(!guests.some(g=>g.companion&&g.answer==='accepted')||guests.some(g=>!g.companion&&g.answer==='accepted'))
 const snapshot=JSON.stringify(guests)
 const result={saved:true,version:h.version,attending:guests.filter(g=>g.answer==='accepted').length}
 if(last?.version===h.version&&last.note===note&&last.snapshot===snapshot&&[h.version,h.version-1].includes(b.version))return result
 check(b.version===h.version,409)
 const ops=[q(`UPDATE households SET version=version+1 WHERE event=? AND id=? AND version=? AND archived=0
   AND (?=1 OR EXISTS(SELECT 1 FROM events WHERE id=households.event AND deadline>unixepoch()))`,h.id,h.version,+admin),...guard()]
 for(const g of guests)ops.push(env.DB.prepare('UPDATE guests SET answer=? WHERE event=? AND house=? AND id=?').bind(g.answer,env.EVENT,h.id,g.id))
 ops.push(q('INSERT INTO history(event,house,version,actor,snapshot,note) VALUES(?,?,?,?,?,?)',h.id,h.version+1,actor,snapshot,note),
   audit(actor,admin?'override':'reply',h.id))
 if(h.email)ops.push(enqueue(env,h,'RSVP',h.version+1,'Your RSVP has been recorded. Attending: '+result.attending))
 await env.DB.batch(ops)
 return {...result,version:h.version+1}
}
