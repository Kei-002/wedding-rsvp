import {fixture} from './db.mjs'
import {call} from './http.mjs'
export async function invite(){
 const env=fixture()
 const body={label:'Fixture',email:'test@example.invalid',category:'Friends',guests:[{name:'Jamie <Test>',diet:''},{name:'Companion',diet:'',companion:1}]}
 const {id}=await (await call(env,'admin/save',body)).json()
 const {token}=await (await call(env,'admin/link',{id,version:1})).json()
 const {guests,version}=await (await call(env,'api/invite',{token},null)).json()
 const answers=guests.map(g=>({id:g.id,answer:g.companion?'declined':'accepted'}))
 return {env,id,guests,payload:{token,version,answers,note:'Thank you'}}
}
