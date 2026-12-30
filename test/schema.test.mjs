import test from 'node:test'
import assert from 'node:assert/strict'
import {fixture} from './db.mjs'
import {scope} from '../backend/db.mjs'
test('event selection and foreign key isolation',()=>{
 const env=fixture()
 assert.equal(scope(env).q('SELECT * FROM households WHERE event=?').first(),undefined)
 assert.throws(()=>env.db.exec("INSERT INTO guests(event,house,id,name,diet,companion,archived) VALUES('wedding','private','1','A','',0,0)"),/FOREIGN KEY/)
 assert.throws(()=>scope({}))
})
