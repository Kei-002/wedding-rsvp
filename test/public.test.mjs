import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'

const name='Jamie <Test>'
const lookup=(env,body)=>call(env,'api/find',body,null)
test('exact shared name match, no roster, duplicate answers and receipt isolation',async()=>{
 const {env,id}=await invite()
 for(const query of ['Jamie','Unknown','Jamie <T>'])assert.equal((await lookup(env,{name:query})).status,404)
 const found=await (await lookup(env,{name:' JAMIE   <test> '})).json()
 assert.deepEqual(found,{name:'JAMIE   <test>',version:1})
 const body={...found,answer:'accepted'}
 assert.equal((await lookup(env,{...body,others:[{name}]})).status,400)
 assert.equal((await lookup(env,{...body,version:0})).status,409)
 assert.equal((await lookup(env,{...body,receipt:'bad'})).status,406)
 assert.equal((await lookup(env,{...body,receipt:'jamie@example.invalid'})).status,200)
 assert.equal((await lookup(env,body)).status,412)
 assert.equal((await lookup(env,{name})).status,412)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,1)
 assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,1)
 const jobs=env.db.prepare('SELECT * FROM email_jobs').all()
 assert.equal(jobs.length,1)
 assert.equal(jobs[0].recipient,'jamie@example.invalid')
 assert.equal(jobs[0].house,id)
 assert.match(jobs[0].body,/Jamie <Test> — Attending/)
 assert.equal(env.db.prepare('SELECT email FROM households WHERE id=?').get(id).email,'test@example.invalid')
})
test('duplicate and unknown names have identical responses; no listed answers or contact details',async()=>{
 const {env}=await invite()
 await call(env,'admin/save',{name:'  JAMIE  <TEST> ',email:'',category:'Other'})
 const unknown=await lookup(env,{name:'No match'})
 const duplicate=await lookup(env,{name})
 assert.equal(duplicate.status,404)
 assert.equal(await duplicate.text(),await unknown.text())
 assert.equal((await lookup(env,{name,version:1,answer:'accepted'})).status,404)
 assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,0)
})
test('deadline, rate limiting and event isolation',async()=>{
 const {env}=await invite()
 assert.equal((await lookup({...env,EVENT:'other'},{name})).status,404)
 env.db.exec('UPDATE events SET deadline=0')
 assert.equal((await lookup(env,{name})).status,410)
 env.db.prepare('UPDATE lookup_limits SET attempts=30,minute=?').run(Math.floor(Date.now()/60000))
 assert.equal((await lookup(env,{name})).status,429)
})
test('legacy group data is preserved but inaccessible to guests',async()=>{
 const {env,id,payload}=await invite()
 const guest={name:'Extra',diet:''}
 assert.equal((await call(env,'admin/save',{guests:[guest,guest],email:'',category:''})).status,400)
 assert.equal((await call(env,'admin/save',{guests:[{...guest,companion:1}],email:'',category:''})).status,400)
 env.db.prepare("INSERT INTO guests(event,house,id,name,diet,companion,archived) VALUES(?,?,?,?,'',1,0)").run(env.EVENT,id,'old','Legacy')
 assert.equal((await lookup(env,{name})).status,404)
 assert.equal((await call(env,'api/invite',{token:payload.token},null)).status,404)
 assert.equal((await call(env,'api/rsvp',payload,null)).status,404)
 assert.equal(env.db.prepare('SELECT count(*) n FROM guests').get().n,2)
})
test('a blank receipt saves a decline without mail',async()=>{
 const {env}=await invite()
 assert.equal((await lookup(env,{name,version:1,answer:'declined',receipt:''})).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,0)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,0)
})
