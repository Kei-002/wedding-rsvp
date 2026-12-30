import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'

test('shared invite matches one active named guest without exposing the household',async()=>{
 const {env}=await invite()
 const find=body=>call(env,'api/find',body,null)
 const name='  JAMIE   <test> '
 for(const query of ['Jamie','Companion','Unknown'])assert.equal((await find({name:query})).status,404)
 const found=await (await find({name})).json()
 assert.deepEqual(found,{name:'Jamie <Test>',version:2,plus:true,household:false})
 assert.equal((await find({...found,answer:'accepted',version:1})).status,409)
 assert.deepEqual(await (await find({...found,answer:'accepted'})).json(),{saved:true})
 assert.equal((await find({...found,answer:'declined'})).status,412)
 assert.equal(env.db.prepare('SELECT answer FROM guests WHERE companion=1').get().answer,'pending')
 assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,1)
})
test('duplicate names, closed replies and throttling',async()=>{
 const {env}=await invite()
 const name='Jamie <Test>'
 const find=()=>call(env,'api/find',{name},null)
 await call(env,'admin/save',{label:'Second',email:'',category:'Friends',guests:[{name,diet:''}]})
 assert.equal((await find()).status,404)
 env.db.exec("UPDATE households SET archived=1 WHERE label='Second'; UPDATE events SET deadline=0")
 assert.equal((await find()).status,410)
 env.db.prepare('UPDATE lookup_limits SET attempts=30, minute=?').run(Math.floor(Date.now()/60000))
 assert.equal((await find()).status,429)
})

test('group replies are atomic and limited to pending household members',async()=>{
 const {env}=await invite()
 const find=body=>call(env,'api/find',body,null)
 const name='Jamie <Test>'
 await call(env,'admin/save',{label:'Other',email:'',category:'Friends',guests:[{name:'Other Guest',diet:''}]})
 const found=await (await find({name})).json()
 const plus={plus:true,name:'Robin Ellis',answer:'accepted'}
 const send=others=>find({...found,answer:'accepted',others,receipt:'jamie@example.invalid'})
 assert.equal((await send([plus,{name:'Other Guest',answer:'accepted'}])).status,422)
 assert.equal((await send([plus,plus])).status,422)
 assert.equal(env.db.prepare("SELECT count(*) n FROM guests WHERE answer!='pending'").get().n,0)
 assert.equal((await send([plus])).status,200)
 assert.equal(env.db.prepare("SELECT count(*) n FROM guests WHERE answer='accepted'").get().n,2)
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,1)
})
for(const first of ['Jamie <Test>','Robin Ellis']){
 test(first+' can reply for the pair, with a saved notice for either person',async()=>{
   const {env}=await invite()
   const find=body=>call(env,'api/find',body,null)
   for(const placeholder of ['Plus-one','Plus One','+1','Companion']){
     env.db.prepare('UPDATE guests SET name=? WHERE companion=1').run(placeholder)
     assert.equal((await find({name:placeholder})).status,404)
   }
   env.db.exec("UPDATE guests SET name='Robin Ellis' WHERE companion=1")
   const start=await (await find({name:first})).json()
   const companion=first==='Robin Ellis'
   assert.ok(start.household&&!start.plus)
   const second={name:companion?'Jamie <Test>':'Robin Ellis'}
   assert.equal((await find({...start,member:second.name})).status,200)
   assert.equal((await find({...start,member:'Another Guest'})).status,422)
   const res=await find({...start,answer:'accepted',others:[{...second,answer:'accepted'}]})
   assert.equal(res.status,200)
   for(const name of ['Jamie <Test>','Robin Ellis']){
     assert.equal((await find({name})).status,412)
   }
   assert.equal(env.db.prepare("SELECT count(*) n FROM guests WHERE answer='accepted'").get().n,2)
   assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,1)
 })
}
test('naming a reserved slot saves the name, household and first reply together',async()=>{
 const {env}=await invite()
 const find=body=>call(env,'api/find',body,null)
 const start=await (await find({name:'Jamie <Test>'})).json()
 const send=name=>find({...start,answer:'accepted',others:[{plus:true,name,answer:'accepted'}]})
 for(const name of ['Plus-one','Robin','Jamie <Test>'])assert.equal((await send(name)).status,422)
 assert.equal((await find({name:'Robin Ellis'})).status,404)
 const before=env.db.prepare('SELECT id,house FROM guests WHERE companion=1').get()
 assert.equal((await send('Robin Ellis')).status,200)
 assert.deepEqual(env.db.prepare("SELECT id,house FROM guests WHERE name='Robin Ellis'").get(),before)
 assert.equal((await find({name:'robin ellis'})).status,412)
 assert.equal(env.db.prepare("SELECT count(*) n FROM guests").get().n,2)
})
test('shared receipts are opt-in and exclude previously saved guests and household details',async()=>{
 const {env}=await invite()
 const find=body=>call(env,'api/find',body,null)
 env.db.exec("UPDATE guests SET name='Robin Ellis',companion=0 WHERE companion=1")
 const first=await (await find({name:'Jamie <Test>'})).json()
 assert.equal((await find({...first,answer:'accepted',receipt:'invalid'})).status,406)
 assert.equal((await find({...first,answer:'accepted',receipt:'jamie@example.invalid'})).status,200)
 const second=await (await find({name:'Robin Ellis'})).json()
 assert.equal((await find({...second,answer:'declined',receipt:'robin@example.invalid'})).status,200)
 const jobs=env.db.prepare('SELECT recipient,body FROM email_jobs ORDER BY recipient').all()
 assert.equal(jobs.length,2)
 assert.equal(jobs[0].recipient,'jamie@example.invalid')
 assert.match(jobs[0].body,/Jamie <Test> — Attending/)
 assert.doesNotMatch(jobs[0].body,/Robin|Fixture/)
 assert.equal(jobs[1].recipient,'robin@example.invalid')
 assert.match(jobs[1].body,/Robin Ellis — Declined/)
 assert.doesNotMatch(jobs[1].body,/Jamie|Fixture/)
 assert.equal(env.db.prepare("SELECT email FROM households WHERE label='Fixture'").get().email,'test@example.invalid')
})
test('blank receipt skips email even with a household address',async()=>{
 const {env}=await invite()
 const find=body=>call(env,'api/find',body,null)
 const found=await (await find({name:'Jamie <Test>'})).json()
 assert.equal((await find({...found,answer:'accepted',receipt:'',others:[{plus:true,answer:'declined',name:''}]})).status,200)
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,0)
})

