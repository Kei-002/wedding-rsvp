import {fixture} from './db.mjs'
import {call} from './http.mjs'
import {invite} from './invite.mjs'
import {guestCsv} from '../backend/csv.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
const csv=guestCsv()
const guest={name:'Zoë 王',email:'zoe@example.invalid',category:'Friends',diet:'Milk, "nuts"\nWheat'}
const rows=[guest,{...guest,name:'Lynn Park',email:''}]
test('quoted CSV round-trip, BOM, duplicate, invalid row and spreadsheet escaping',()=>{
 const text=csv.encode([csv.columns,...rows.map(g=>Object.values(g))])
 assert.deepEqual(csv.preview(text,[]).map(r=>r.guest),rows)
 assert.equal(csv.preview(text,[guest])[0].duplicate,true)
 assert.equal(csv.preview('Name\nA\na',[])[1].duplicate,true)
 assert.match(csv.preview('Name,Email\nA,bad',[])[0].problem,/email/)
 assert.throws(()=>csv.preview('Name\n"unknown',[]))
 assert.throws(()=>csv.preview('Name,Token\nA,B',[]))
 assert.match(csv.encode([['=1+2','+123','@link']]),/"'=1\+2","'\+123","'@link"/)
})
test('editor only, atomic import, duplicate protection and versioned category changes',async()=>{
 const env=fixture()
 const post=(action,rows,more={},actor='editor')=>call(env,'admin/bulk',{action,rows,...more},actor)
 const count=()=>env.db.prepare('SELECT count(*) n FROM guests').get().n
 assert.equal((await post('import',rows,{},'viewer')).status,403)
 assert.equal((await post('import',[guest,{...guest,email:'bad'}])).status,400)
 assert.equal(count(),0)
 assert.equal((await post('import',rows)).status,200)
 assert.equal((await post('import',rows)).status,409)
 assert.equal(count(),2)
 const chosen=(await (await call(env,'admin/data')).json()).houses
 assert.equal((await post('category',chosen,{category:'Family'})).status,200)
 assert.equal((await post('archive',chosen)).status,409)
 assert.equal(env.db.prepare("SELECT count(*) n FROM households WHERE category='Family' AND archived=0").get().n,2)
 const current=chosen.map(g=>({id:g.id,version:g.version+1}))
 assert.equal((await post('archive',[current[0],{...current[1],version:1}])).status,409)
 assert.equal(env.db.prepare('SELECT count(*) n FROM households WHERE archived=1').get().n,0)
 assert.equal(env.db.prepare('SELECT count(*) n FROM audit').get().n,4)
})
test('archive and restore preserve replies but invalidate credentials',async()=>{
 const {env,payload,id}=await invite()
 await call(env,'api/rsvp',payload,null)
 const post=(action,version)=>call(env,'admin/bulk',{action,rows:[{id,version}]})
 assert.equal((await post('archive',3)).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,0)
 assert.equal((await post('restore',4)).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,1)
 assert.equal((await call(env,'api/invite',{token:payload.token},null)).status,403)
})
test('500 rows, admin permissions, and stale selections across events',async()=>{
 const env=fixture()
 const rows=Array.from({length:500},(_,i)=>({...guest,name:'Guest '+i}))
 const post=body=>call(env,'admin/bulk',body)
 assert.equal((await post({action:'import',rows:[...rows,guest]})).status,400)
 assert.equal((await post({action:'import',rows})).status,200)
 assert.equal((await post({action:'archive',rows:[{id:'private',version:1}]})).status,409)
 assert.equal(env.db.prepare("SELECT archived FROM households WHERE event='other'").get().archived,0)
 const {houses}=await (await call(env,'admin/data')).json()
 assert.equal(houses.length,500)
 const ids=houses.map(({id,version})=>({id,version}))
 assert.equal((await post({action:'archive',rows:ids})).status,200)
 assert.equal((await post({action:'import',rows:[guest]})).status,200)
 assert.equal((await post({action:'import',rows:[rows[12]]})).status,409)
 assert.equal(env.db.prepare("SELECT count(*) n FROM audit WHERE action='bulk-archive'").get().n,500)
})
