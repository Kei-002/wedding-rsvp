import test from 'node:test'
import assert from 'node:assert/strict'
import {invite} from './invite.mjs'
import {call} from './http.mjs'

test('direct replies match invited guests and isolate unlisted replies for review',async()=>{
  const {env}=await invite()
  const send=name=>call(env,'api/respond',{name,answer:'accepted',receipt:'test@example.invalid'},null)
  assert.equal((await send(' Jamie <Test> ')).status,200)
  assert.equal((await send('Jamie <Test>')).status,412)
  for(let i=0;i<2;i++)assert.deepEqual(await (await send('New Guest')).json(),{saved:true,review:true})
  assert.equal((await call(env,'admin/review',null,null)).status,403)
  const rows=await (await call(env,'admin/review')).json()
  assert.equal(rows.length,1)
  assert.equal(rows[0].name,'New Guest')
  assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,1)
})

test('review approval counts a new guest once and prevents replay',async()=>{
  const {env}=await invite()
  await call(env,'api/respond',{name:'Extra Guest',answer:'accepted'},null)
  const [review]=await (await call(env,'admin/review')).json()
  const body={review,action:'add'}
  assert.equal((await call(env,'admin/review',body,'viewer')).status,403)
  assert.equal((await call(env,'admin/review',body)).status,200)
  assert.equal((await call(env,'admin/review',body)).status,409)
  assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,1)
  assert.deepEqual(await (await call(env,'admin/review')).json(),[])
})

test('match preserves listed identity and rejects stale or conflicting replies',async()=>{
  const {env,id}=await invite()
  const send=answer=>call(env,'api/respond',{name:'Jaimie Test',answer},null)
  await send('declined')
  const [review]=await (await call(env,'admin/review')).json()
  const match={review,action:'match',house:id,version:1}
  assert.equal((await call(env,'admin/review',{...match,version:0})).status,409)
  assert.equal((await call(env,'admin/review',match)).status,200)
  const guest=env.db.prepare('SELECT name,answer FROM guests WHERE house=?').get(id)
  assert.equal(guest.name,'Jamie <Test>')
  assert.equal(guest.answer,'declined')
  await send('accepted')
  const [other]=await (await call(env,'admin/review')).json()
  assert.equal((await call(env,'admin/review',{...match,review:other,version:2})).status,409)
  assert.equal((await (await call(env,'admin/review')).json()).length,1)
})

test('guest suggestions expose only names and never auto-select a partial match',async()=>{
  const {env}=await invite()
  const search=name=>call(env,'api/suggest',{name},null)
  assert.equal((await search('j')).status,400)
  assert.deepEqual(await (await search('test jam')).json(),['Jamie <Test>'])
  assert.deepEqual(await (await search('Nobody')).json(),[])
  await call(env,'admin/save',{name:'José Cruz',email:'',category:'Family'})
  assert.deepEqual(await (await search('jose')).json(),['José Cruz'])
  const response=await call(env,'api/respond',{name:'Jamie <Test>',answer:'accepted',unlisted:true},null)
  assert.deepEqual(await response.json(),{saved:true,review:true})
  assert.equal(env.db.prepare('SELECT count(*) n FROM accepted').get().n,0)
  await call(env,'admin/save',{name:'José Cruz',email:'',category:'Friends'})
  assert.deepEqual(await (await search('cruz')).json(),['José Cruz'])
  assert.deepEqual(await (await call(env,'api/respond',{name:'José Cruz',answer:'declined'},null)).json(),{saved:true,review:true})
})
