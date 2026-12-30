import {fixture} from './db.mjs'
import {call} from './http.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('individual edit version checks and retired invitation endpoints',async()=>{
 const env=fixture()
 const body={name:'Taylor Guest',email:'',category:''}
 const {id}=await (await call(env,'admin/save',body)).json()
 assert.equal((await call(env,'admin/link',{id,version:1})).status,404)
 const edit={...body,id,version:1,name:'Taylor Guest',category:'Family'}
 assert.equal((await call(env,'admin/save',edit)).status,200)
 assert.equal((await call(env,'api/invite',{token:'fake'},null)).status,404)
 assert.equal(env.db.prepare('SELECT count(*) n FROM guests').get().n,1)
 assert.equal(env.db.prepare('SELECT count(*) n FROM households WHERE code_hash IS NOT NULL').get().n,0)
})
