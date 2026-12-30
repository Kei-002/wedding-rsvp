import {bytes,check} from './auth.mjs'
import {scope} from './db.mjs'
export function field(s,max=120,required=false){
 check(typeof s==='string'&&s.length<=max&&(!required||s.trim()))
 return s.trim()
}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')
export const digest=async token=>hex(await crypto.subtle.digest('SHA-256',bytes(token)))
export async function list(env){
 const {q}=scope(env)
 const [houses,guests,history]=await env.DB.batch([
   q('SELECT h.id,g.name label,h.email,h.category,h.version,h.archived FROM households h JOIN solo g ON g.event=h.event AND g.house=h.id WHERE h.event=? ORDER BY g.name'),
   q('SELECT g.* FROM guests g JOIN solo s ON g.event=s.event AND g.id=s.id WHERE g.event=?'),q('SELECT * FROM history WHERE event=? ORDER BY version DESC')])
 return {houses:houses.results,guests:guests.results,history:history.results}
}
export function canonicalCategory(){
 const known=new Map()
 return raw=>{
   const label=field(raw)
   check(!/[\x00-\x1f\x7f]/.test(label))
   const key=label.normalize('NFC').toLowerCase()
   if(!known.has(key))known.set(key,label)
   return known.get(key)
 }
}
export async function save(env,b,actor){
 const {q,guard,audit}=scope(env)
 const id=b.id?field(b.id):crypto.randomUUID()
 check(!('guests' in b||'companion' in b||'others' in b))
 const name=field(b.name,100,true)
 const diet=field(b.diet??'',300)
 const category=canonicalCategory()
 const groups=(await q("SELECT DISTINCT category FROM households WHERE event=? ORDER BY category").all()).results
 for(const g of groups)category(g.category)
 const args=[name,field(b.email,254),category(b.category),Number(!!b.archived)]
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
