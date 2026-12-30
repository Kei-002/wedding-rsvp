import {fixture} from './db.mjs'
import {call} from './http.mjs'
export async function invite(){
 const env=fixture()
 const body={name:'Jamie <Test>',email:'test@example.invalid',category:'Friends'}
 const {id}=await (await call(env,'admin/save',body)).json()
 const {version}=await (await call(env,'api/find',{name:body.name},null)).json()
 const guests=env.db.prepare('SELECT id,name FROM guests WHERE house=?').all(id)
 return {env,id,guests,payload:{name:body.name,version,answer:'accepted',receipt:'test@example.invalid'}}
}
