import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './db.mjs'
import {call} from './http.mjs'
test('deny anonymous, foreign, unlisted, read-only writes and forged origins',async()=>{
 const env=fixture()
 for(const path of ['admin','admin/app.js','admin/data']){
   for(const actor of [null,'other','unknown'])assert.equal((await call(env,path,null,actor)).status,403)
   assert.equal((await call(env,path,null,'viewer')).status,200)
 }
 assert.equal((await call(env,'admin/save',{},'viewer')).status,403)
 assert.equal((await call(env,'admin/save',{},'editor','https://evil.invalid')).status,403)
 assert.equal((await call(env,'admin/save',{event:'other'})).status,400)
})
