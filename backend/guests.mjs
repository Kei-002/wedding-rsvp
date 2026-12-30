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
   q('SELECT h.id,g.name label,h.email,h.category,h.version,h.archived,h.token IS NOT NULL linked FROM households h JOIN solo g ON g.event=h.event AND g.house=h.id WHERE h.event=? ORDER BY g.name'),
   q('SELECT g.* FROM guests g JOIN solo s ON g.event=s.event AND g.id=s.id WHERE g.event=?'),q('SELECT * FROM history WHERE event=? ORDER BY version DESC')])
 return {houses:houses.results,guests:guests.results,history:history.results}
}
export async function save(env,b,actor){
 const {q,guard,audit}=scope(env)
 const id=b.id?field(b.id):crypto.randomUUID()
 check(!('guests' in b||'companion' in b||'others' in b))
 const name=field(b.name,100,true)
 const diet=field(b.diet??'',300)
 const args=[name,field(b.email,254),field(b.category),Number(!!b.archived)]
 check(!args[1]||/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(args[1]))
 if(b.id)check(await q('SELECT id FROM solo WHERE event=? AND house=?',id).first(),409)
 const ops=b.id?[env.DB.prepare('UPDATE households SET label=?,email=?,category=?,archived=?,version=version+1,token=NULL,nonce=NULL,code_hash=NULL WHERE id=? AND version=? AND event=?').bind(...args,id,b.version,env.EVENT),...guard()]:
   [q('INSERT INTO households(event,label,email,category,archived,id) VALUES(?,?,?,?,?,?)',...args,id)]
 if(b.id){
   ops.push(env.DB.prepare('UPDATE guests SET name=?,diet=? WHERE event=? AND house=? AND archived=0').bind(name,diet,env.EVENT,id),...guard())
 }else{
   ops.push(q('INSERT INTO guests(event,name,diet,archived,companion,id,house) VALUES(?,?,?,0,0,?,?)',name,diet,crypto.randomUUID(),id))
 }
 await env.DB.batch([...ops,audit(actor,b.archived?'archive':'save',id)])
 return {id}
}
export async function link(env,b,actor){
 const {q,audit,guard}=scope(env)
 const id=field(b.id), nonce=crypto.randomUUID()
 const token=await tokenFor(env,id,nonce)
 const code=crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase()
 check(await q('SELECT id FROM solo WHERE event=? AND house=?',id).first(),409)
 await env.DB.batch([env.DB.prepare('UPDATE households SET token=?,nonce=?,code_hash=?,version=version+1 WHERE event=? AND id=? AND version=? AND archived=0')
   .bind(await digest(token),nonce,await digest(code),env.EVENT,id,b.version),...guard(),audit(actor,'rotate',id)])
 return {token,code}
}
