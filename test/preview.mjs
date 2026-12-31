// Local review only: a new SQLite fixture per run. No external data or mail.
import {local} from './local.mjs'
import {fixture} from './db.mjs'
import {call} from './http.mjs'

const env=fixture()
const names=['Jamie Ellis','Maya Chen','Noah Rivera','Olivia Park','Leah Fong','Eli Bennett','Morgan Park','Ari Cole','Lucy Davis','Robin Ellis','Sofia Santos','Miles Chen','Amara Rose','Evan Tan','Priya Rao','Jonah Lane','Sam Hart','Sam Hart']
for(const [i,name] of names.entries()){
 const body={name,email:i%4?'preview'+i+'@example.invalid':'',category:['Friends','Family','Colleagues'][i%3]}
 const res=await call(env,'admin/save',body)
 if(!res.ok)throw Error('Unable to seed fictional guest')
 if(i>=4&&i<16&&i%4!==1){
   const saved=await call(env,'api/find',{name,version:1,answer:i%4===3?'declined':'accepted'},null)
   if(!saved.ok)throw Error('Unable to seed example answer')
 }
}
env.db.exec('DELETE FROM lookup_limits')
for(const [name,answer] of [
  ['Taylor Brooks','accepted'],
  ['Avery Flores','declined'],
  ['Jaimie Ellis','accepted'],
  ['Mya Chen','declined'],
  ['Sam Hart','accepted']
]){
 const result=await call(env,'api/respond',{name,answer,receipt:name.split(' ')[0].toLowerCase()+'@example.invalid'},null)
 if(!result.ok)throw Error(name+' '+result.status)
 if(!(await result.json()).review)throw Error('Expected a fictional reply for review')
}
env.db.exec('DELETE FROM lookup_limits')
const port=Number(process.argv[2]||4180)
local(env).listen(port,'127.0.0.1',()=>console.log('Synthetic guest preview http://127.0.0.1:'+port+'/#rsvp'))


