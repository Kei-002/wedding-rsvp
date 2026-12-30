import {fixture} from './db.mjs'
import {call} from './http.mjs'
export async function invite(){
 const env=fixture()
 const body={name:'Jamie <Test>',email:'test@example.invalid',category:'Friends'}
 const {id}=await (await call(env,'admin/save',body)).json()
 const {token,code}=await (await call(env,'admin/link',{id,version:1})).json()
 const {version}=await (await call(env,'api/invite',{token},null)).json()
 const guests=env.db.prepare('SELECT id,name FROM guests WHERE house=?').all(id)
 return {env,id,code,guests,payload:{token,version,answer:'accepted',receipt:'test@example.invalid'}}
}
