import {bytes,check} from './auth.mjs'
import {scope} from './db.mjs'
export function field(s,max=120,required=false){
 check(typeof s==='string'&&s.length<=max&&(!required||s.trim()))
 return s.trim()
}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')
export async function tokenFor(env,id,nonce){
 check(env.LINK_SECRET?.length>=32,503)
 const key=await crypto.subtle.importKey('raw',bytes(env.LINK_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return hex(await crypto.subtle.sign('HMAC',key,bytes(JSON.stringify([env.EVENT,id,nonce]))))
}
export const digest=async token=>hex(await crypto.subtle.digest('SHA-256',bytes(token)))
export async function list(env){
 const {q}=scope(env)
 const [houses,guests,history]=await env.DB.batch([
   q('SELECT id,label,email,category,version,archived,token IS NOT NULL linked FROM households WHERE event=? ORDER BY label'),
   q('SELECT * FROM guests WHERE event=?'),q('SELECT * FROM history WHERE event=? ORDER BY version DESC')])
 return {houses:houses.results,guests:guests.results,history:history.results}
}
export async function save(env,b,actor){
 const {q,guard,audit}=scope(env)
 const id=b.id?field(b.id):crypto.randomUUID()
 const args=[field(b.label,120,true),field(b.email,254),field(b.category),Number(!!b.archived)]
 check(!args[1]||/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(args[1]))
 const old=(await q('SELECT id,companion FROM guests WHERE event=? AND house=?',id).all()).results
 check(Array.isArray(b.guests)&&b.guests.length<=40&&b.guests.some(g=>!g.archived&&!g.companion))
 const remaining=new Map(old.map(g=>[g.id,g.companion]))
 const ops=b.id?[env.DB.prepare('UPDATE households SET label=?,email=?,category=?,archived=?,version=version+1,token=NULL,nonce=NULL WHERE id=? AND version=? AND event=?').bind(...args,id,b.version,env.EVENT),...guard()]:
   [q('INSERT INTO households(event,label,email,category,archived,id) VALUES(?,?,?,?,?,?)',...args,id)]
 for(const g of b.guests){
   check(g&&typeof g==='object')
   const values=[field(g.name,100,true),field(g.diet,300),Number(!!g.archived)]
   if(g.id){
     check(remaining.get(g.id)===Number(!!g.companion))
     remaining.delete(g.id)
     ops.push(env.DB.prepare('UPDATE guests SET name=?,diet=?,archived=? WHERE event=? AND id=? AND house=?').bind(...values,env.EVENT,g.id,id))
   }else ops.push(q('INSERT INTO guests(event,name,diet,archived,companion,id,house) VALUES(?,?,?,?,?,?,?)',...values,Number(!!g.companion),crypto.randomUUID(),id))
 }
 check(!remaining.size)
 await env.DB.batch([...ops,audit(actor,b.archived?'archive':'save',id)])
 return {id}
}
export async function link(env,b,actor){
 const {q,audit,guard}=scope(env)
 const id=field(b.id), nonce=crypto.randomUUID()
 const token=await tokenFor(env,id,nonce)
 await env.DB.batch([env.DB.prepare('UPDATE households SET token=?,nonce=?,version=version+1 WHERE event=? AND id=? AND version=? AND archived=0')
   .bind(await digest(token),nonce,env.EVENT,id,b.version),...guard(),audit(actor,'rotate',id)])
 return {token}
}
