import {fixture} from './db.mjs'
import {call} from './http.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('versioned roster and hashed rotating links',async()=>{
 const env=fixture()
 const body={name:'Taylor Guest',email:'',category:''}
 const {id}=await (await call(env,'admin/save',body)).json()
 const {token}=await (await call(env,'admin/link',{id,version:1})).json()
 assert.equal(token.length,64)
 assert.equal((await call(env,'admin/link',{id,version:1})).status,409)
 assert.ok(!(await (await call(env,'admin/data')).text()).includes(token))
 assert.equal((await call(env,'admin/save',{...body,id,version:1})).status,409)
 const edit={...body,id,version:2,name:'Taylor Guest',category:'Family'}
 assert.equal((await call(env,'admin/save',edit)).status,200)
 assert.equal((await call(env,'api/invite',{token},null)).status,403)
 assert.equal(env.db.prepare('SELECT count(*) n FROM guests').get().n,1)
 assert.equal(env.db.prepare('SELECT count(*) n FROM households WHERE code_hash IS NOT NULL').get().n,0)
})
