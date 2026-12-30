import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'

const name='Jamie <Test>'
const lookup=(env,body)=>call(env,'api/find',body,null)
test('exact name and private code isolate duplicates and reject extra replies',async()=>{
 const {env,code,id}=await invite()
 const created=await call(env,'admin/save',{name,email:'',category:'Friends'})
 const other=(await created.json()).id
 const link=await (await call(env,'admin/link',{id:other,version:1})).json()
 for(const query of ['Jamie','Unknown','Jamie <T>'])assert.equal((await lookup(env,{name:query,code})).status,404)
 assert.equal((await lookup(env,{name,code:'000000000000'})).status,404)
 const found=await (await lookup(env,{name:' JAMIE   <test> ',code:code.toLowerCase()})).json()
 assert.deepEqual(found,{name,version:2})
 const body={...found,code,answer:'accepted'}
 assert.equal((await lookup(env,{...body,others:[{name}]})).status,400)
 assert.equal((await lookup(env,{...body,version:1})).status,409)
 assert.equal((await lookup(env,{...body,receipt:'bad'})).status,406)
 assert.equal((await lookup(env,{...body,receipt:'jamie@example.invalid'})).status,200)
 assert.equal((await lookup(env,body)).status,412)
 assert.equal((await lookup(env,{name,code})).status,412)
 assert.equal((await lookup(env,{name,code:link.code,version:2,answer:'declined'})).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,1)
 assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,2)
 const jobs=env.db.prepare('SELECT * FROM email_jobs').all()
 assert.equal(jobs.length,1)
 assert.equal(jobs[0].recipient,'jamie@example.invalid')
 assert.equal(jobs[0].house,id)
 assert.match(jobs[0].body,/Jamie <Test> — Attending/)
 assert.equal(env.db.prepare('SELECT email FROM households WHERE id=?').get(id).email,'test@example.invalid')
})
test('rotated codes, deadline, rate limiting and event isolation',async()=>{
 const {env,id,code}=await invite()
 const next=await (await call(env,'admin/link',{id,version:2})).json()
 assert.equal((await lookup(env,{name,code})).status,404)
 assert.equal((await lookup({...env,EVENT:'other'},{name,code:next.code})).status,404)
 env.db.exec('UPDATE events SET deadline=0')
 assert.equal((await lookup(env,{name,code:next.code})).status,410)
 env.db.prepare('UPDATE lookup_limits SET attempts=30,minute=?').run(Math.floor(Date.now()/60000))
 assert.equal((await lookup(env,{name,code:next.code})).status,429)
})
test('legacy group data is preserved but inaccessible to guests',async()=>{
 const {env,code,id,payload}=await invite()
 const guest={name:'Extra',diet:''}
 assert.equal((await call(env,'admin/save',{guests:[guest,guest],email:'',category:''})).status,400)
 assert.equal((await call(env,'admin/save',{guests:[{...guest,companion:1}],email:'',category:''})).status,400)
 env.db.prepare("INSERT INTO guests(event,house,id,name,diet,companion,archived) VALUES(?,?,?,?,'',1,0)").run(env.EVENT,id,'old','Legacy')
 assert.equal((await lookup(env,{name,code})).status,404)
 assert.equal((await call(env,'api/invite',{token:payload.token},null)).status,403)
 assert.equal((await call(env,'api/rsvp',payload,null)).status,403)
 assert.equal(env.db.prepare('SELECT count(*) n FROM guests').get().n,2)
})
test('a blank receipt saves a decline without mail',async()=>{
 const {env,code}=await invite()
 assert.equal((await lookup(env,{name,code,version:2,answer:'declined',receipt:''})).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,0)
 assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,0)
})
