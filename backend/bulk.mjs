import {canonicalCategory} from './guests.mjs'
import {guestCsv} from './csv.mjs'
import {check} from './auth.mjs'
import {scope} from './db.mjs'

const csv=guestCsv()

// A stale selection must abort the entire batch, including its audit entries.
function expectCount(env,n){
 return [env.DB.prepare('INSERT INTO assertions VALUES(changes()=?)').bind(n),
   env.DB.prepare('DELETE FROM assertions')]
}

export async function bulk(env,b,actor){
 const {q}=scope(env)
 const mode=b.action
 check(['archive','restore','category','import'].includes(mode))
 check(Array.isArray(b.rows)&&b.rows.length>0&&b.rows.length<=500)
 const ops=[]
 let rows
 if(mode==='import'){
   const seen=new Set()
   rows=b.rows.map(g=>{
     check(!csv.validate(g)&&Object.keys(g).length===4)
     const key=csv.key(g)
     check(!seen.has(key),409)
     seen.add(key)
     return {...g,id:crypto.randomUUID(),guest:crypto.randomUUID()}
   })
   const existing=await q('SELECT label name,email,version,category FROM households WHERE event=? ORDER BY category').all()
   check(!existing.results.some(g=>seen.has(csv.key(g))),409)
   // Recheck guest identity inside the write transaction to catch concurrent imports.
   const reuse=canonicalCategory()
   for(const g of existing.results)reuse(g.category)
   for(const g of rows)g.category=reuse(g.category)
   const versions=existing.results.reduce((sum,h)=>sum+h.version,0)
   const payload=JSON.stringify(rows)
   ops.push(q(`INSERT INTO households(event,id,label,email,category,archived)
     SELECT ?,value->>'id',value->>'name',value->>'email',value->>'category',0 FROM json_each(?)
     WHERE (SELECT COALESCE(sum(version),0) FROM households WHERE event=?)=?`,payload,env.EVENT,versions),...expectCount(env,rows.length))
   ops.push(q(`INSERT INTO guests(event,id,house,name,diet,companion,archived)
     SELECT ?,value->>'guest',value->>'id',value->>'name',value->>'diet',0,0 FROM json_each(?)`,payload),...expectCount(env,rows.length))
 }else{
   rows=b.rows.map(r=>{
     check(typeof r?.id==='string'&&Number.isSafeInteger(r.version))
     return {id:r.id,version:r.version}
   })
   const category=mode==='category'
   if(category)check(typeof b.category==='string'&&b.category.trim()&&b.category.length<=120)
   const reuse=canonicalCategory()
   if(category){
     for(const g of (await q("SELECT DISTINCT category FROM households WHERE event=? ORDER BY category").all()).results)reuse(g.category)
   }
   const assignment=category?'category=?':'archived=?,token=NULL,nonce=NULL,code_hash=NULL'
   ops.push(env.DB.prepare(`UPDATE households SET version=version+1,${assignment}
     WHERE event=? AND archived=? AND id IN (
       SELECT s.house FROM json_each(?) j JOIN households h ON h.event=? AND h.id=j.value->>'id'
       JOIN solo s ON s.event=h.event AND s.house=h.id WHERE h.version=j.value->>'version')`)
     .bind(category?reuse(b.category):Number(mode==='archive'),env.EVENT,Number(mode==='restore'),JSON.stringify(rows),env.EVENT),
     ...expectCount(env,rows.length))
 }
 ops.push(q("INSERT INTO audit(event,actor,action,entity) SELECT ?,?,?,value->>'id' FROM json_each(?)",
   actor,'bulk-'+mode,JSON.stringify(rows.map(r=>({id:r.id})))))
 await env.DB.batch(ops)
 return {count:rows.length}
}
