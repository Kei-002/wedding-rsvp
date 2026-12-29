import {fixture} from './db.mjs'
import {call} from './http.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('versioned roster and hashed rotating links',async()=>{
 const env=fixture()
 const body={label:'Trial',email:'',category:'',guests:[{name:'A',diet:''}]}
 const {id}=await (await call(env,'admin/save',body)).json()
 const {token}=await (await call(env,'admin/link',{id,version:1})).json()
 assert.equal(token.length,64)
 assert.equal((await call(env,'admin/link',{id,version:1})).status,409)
 assert.ok(!(await (await call(env,'admin/data')).text()).includes(token))
 assert.equal((await call(env,'admin/save',{...body,id,version:2})).status,400)
})
