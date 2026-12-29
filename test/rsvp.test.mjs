import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'
test('private RSVP validates roster, deadline, duplicates, stale edits and audit',async()=>{
 const {env,id,payload:p}=await invite()
 const send=changes=>call(env,'api/rsvp',{...p,...changes},null)
 assert.equal((await send({token:'0'.repeat(64)})).status,403)
 assert.equal((await send({answers:[...p.answers,...p.answers]})).status,400)
 assert.equal((await send({answers:p.answers.map(a=>({...a,answer:a.answer==='accepted'?'declined':'accepted'}))})).status,400)
 assert.equal((await send({answers:[p.answers[0],p.answers[0]]})).status,400)
 for(let i=0;i<2;i++)assert.deepEqual(await (await send({})).json(),{saved:true,attending:1,version:3})
 assert.equal((await send({note:'changed'})).status,409)
 assert.equal(env.db.prepare('SELECT * FROM accepted').all().length,1)
 env.db.exec('UPDATE events SET deadline=0')
 assert.equal((await send({})).status,410)
 const override={id,version:3,answers:p.answers.map(a=>({...a,answer:'declined'})),note:''}
 assert.equal((await call(env,'admin/override',override,'viewer')).status,403)
 assert.equal((await call(env,'admin/override',override)).status,200)
 assert.equal(env.db.prepare('SELECT * FROM accepted').all().length,0)
 assert.equal(env.db.prepare('SELECT * FROM history').all().length,2)
 assert.equal(env.db.prepare("SELECT actor FROM audit WHERE action='override'").get().actor,'editor@example.invalid')
})
