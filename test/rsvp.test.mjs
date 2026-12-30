import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'
test('shared RSVP validates roster, deadline, duplicates, stale edits and audit',async()=>{
 const {env,id,payload:p}=await invite()
 const send=changes=>call(env,'api/find',{...p,...changes},null)
 assert.equal((await send({name:'Unknown'})).status,404)
 assert.equal((await send({answers:[]})).status,400)
 assert.equal((await send({answer:'pending'})).status,400)
 assert.deepEqual(await (await send({})).json(),{saved:true})
 assert.equal((await send({answer:'declined'})).status,412)
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,1)
 assert.equal(env.db.prepare('SELECT * FROM accepted').all().length,1)
 env.db.exec('UPDATE events SET deadline=0')
 assert.equal((await send({})).status,410)
 const override={id,version:2,answers:[{id:env.db.prepare('SELECT id FROM guests').get().id,answer:'declined'}],note:''}
 assert.equal((await call(env,'admin/override',override,'viewer')).status,403)
 assert.equal((await call(env,'admin/override',override)).status,200)
 assert.equal(env.db.prepare('SELECT * FROM accepted').all().length,0)
 assert.equal(env.db.prepare('SELECT * FROM history').all().length,2)
 assert.equal(env.db.prepare("SELECT actor FROM audit WHERE action='override'").get().actor,'editor@example.invalid')
})
