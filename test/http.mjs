import {handle} from '../backend/worker.mjs'
export function call(env,path,body,user='editor',origin='https://example.invalid'){
 return handle(new Request('https://example.invalid/'+path,body?{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),env,user?()=>user+'@example.invalid':undefined)
}
