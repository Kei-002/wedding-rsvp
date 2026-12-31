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
