import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'
import {tick} from '../backend/mail.mjs'
import {createHmac} from 'node:crypto'
import {handle} from '../backend/worker.mjs'
async function setup(){
 const {env,payload}=await invite()
 const submit=()=>call(env,'api/find',payload,null)
 await submit()
 await submit()
 assert.equal(env.db.prepare('SELECT count(*) n FROM email_jobs').get().n,1)
 return {env,row:()=>env.db.prepare('SELECT * FROM email_jobs').get()}
}
test('atomic rollback',async()=>{
 const {env,payload}=await invite()
 env.db.exec("CREATE TRIGGER broken BEFORE INSERT ON email_jobs BEGIN SELECT raise(ABORT,'broken'); END")
 assert.equal((await call(env,'api/find',payload,null)).status,500)
 assert.equal(env.db.prepare('SELECT count(*) n FROM history').get().n,0)
})
test('parallel capture and signed replay',async()=>{
 const {env,row}=await setup()
 assert.equal(row().body,'Hello there,\n\nThank you for your RSVP. Your reply:\n\nJamie <Test> — Attending')
 await Promise.all([tick(env),tick(env)])
 assert.equal(row().attempts,1)
 assert.equal(row().state,'sent')
 assert.equal(row().delivery,'pending')
 env.CAPTURE_SECRET='fixture'
 async function hook(status,valid=true){
 const body=JSON.stringify({message:row().id,status})
 const signature=createHmac('sha256',valid?'fixture':'bad').update(body).digest('hex')
 return (await handle(new Request('https://example.invalid/api/mail',{method:'POST',headers:{signature},body}),env)).status
 }
 assert.equal(await hook('delivered',false),403)
 for(const status of ['delivered','delivered','bounced','delivered'])assert.equal(await hook(status),204)
 assert.equal(row().delivery,'bounced')
})
test('lease recovery, retry cap and uncertainty',async()=>{
 const {env,row}=await setup()
 env.db.exec("UPDATE email_jobs SET state='processing',lease=0")
 const provider={send:()=>({status:'retry',retryAfter:600})}
 await tick(env,provider)
 assert.equal(row().state,'retry')
 const reset=()=>env.db.exec('DELETE FROM throttle; UPDATE email_jobs SET due=0')
 reset()
 env.MAX_ATTEMPTS=2
 await tick(env,provider)
 assert.equal(row().state,'failed')
 await call(env,'admin/retry',{id:row().id})
 reset()
 await tick(env,{send(){throw Error()}})
 assert.equal(row().state,'uncertain')
 reset()
 await tick(env)
 assert.equal(row().state,'uncertain')
})
