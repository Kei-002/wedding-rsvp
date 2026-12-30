import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,extname} from 'node:path'
import {handle} from '../backend/worker.mjs'
import {fixture} from './db.mjs'
export function local(env=fixture()){
 env.ASSETS={async fetch(req){
   const path=new URL(req.url).pathname
   const file=resolve('dist','.'+(path==='/'?'/index.html':path))
   if(!file.startsWith(resolve('dist')+('/'.replace('/',process.platform==='win32'?'\\':'/'))))return new Response(null,{status:404})
   const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2'}
   try{return new Response(await readFile(file),{headers:{'content-type':types[extname(file)]||'application/octet-stream'}})}
   catch{return new Response(null,{status:404})}
 }}
 return createServer(async(req,res)=>{
   const host='127.0.0.1:'+req.socket.localPort
   if(req.headers.host!==host||req.url.startsWith('//')||!req.url.startsWith('/')||req.headers.origin&&req.headers.origin!=='http://'+host){res.writeHead(403);res.end();return}
   const chunks=[]
   for await(const chunk of req)chunks.push(chunk)
   const request=new Request('http://'+host+req.url,{method:req.method,headers:req.headers,body:chunks.length?Buffer.concat(chunks):undefined})
   const result=await handle(request,env,()=> 'editor@example.invalid')
   res.writeHead(result.status,Object.fromEntries(result.headers))
   res.end(Buffer.from(await result.arrayBuffer()))
 })
}
if(import.meta.main)local().listen(4180,'127.0.0.1',()=>console.log('Synthetic editor at http://127.0.0.1:4180/admin'))
