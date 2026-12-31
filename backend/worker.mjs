import {guestCsv} from './csv.mjs'
import {bulk} from './bulk.mjs'
import {campaign,tick,webhook} from './mail.mjs'
import {save,list} from './guests.mjs'
import {reply,findGuest,suggestGuests,reviewList,resolveReview} from './rsvp.mjs'
import {identity,check} from './auth.mjs'
import {scope} from './db.mjs'
import {shell,client} from './admin.mjs'
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
 'Content-Security-Policy':"default-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}
const send=(value,type)=>new Response(value,{headers:{...headers,'Content-Type':type+'; charset=utf-8'}})
const json=value=>send(JSON.stringify(value),'application/json')
export async function handle(req,env,authenticate=identity){
 try{
   const {pathname:path,origin}=new URL(req.url)
   if(!/^\/(admin|api)(\/|$)/.test(path)) return env.ASSETS.fetch(req)
   if(path==='/api/mail'&&req.method==='POST')return await webhook(req,env)
   const {q}=scope(env)
   const post=req.method==='POST'
   check(post||req.method==='GET',405)
   let body
   if(post){
     check(req.headers.get('origin')===origin&&req.headers.get('content-type')==='application/json',403)
     const raw=await req.text()
     check(raw.length<(path==='/admin/bulk'?700000:64000),413)
     try{body=JSON.parse(raw)}catch{check(false)}
     check(body&&typeof body==='object'&&!('event' in body))
   }
   if(post&&path==='/api/suggest')return json(await suggestGuests(env,body,req.headers.get('cf-connecting-ip')))
   if(post&&path==='/api/respond')return json(await findGuest(env,body,req.headers.get('cf-connecting-ip'),true))
   if(post&&path==='/api/find')return json(await findGuest(env,body,req.headers.get('cf-connecting-ip')))
   if(path.startsWith('/api/'))check(false,404)
   const actor=await authenticate(req,env)
   check(actor,403)
   const member=await q('SELECT role,title FROM members JOIN events ON events.id=members.event WHERE event=? AND email=?',actor).first()
   check(member&&(!post||member.role==='editor'),403)
   if(!post){
     if(path==='/admin'||path==='/admin/')return send(shell,'text/html')
     if(path==='/admin/app.js')return send('('+client.toString()+')('+guestCsv.toString()+')','text/javascript')
     if(path==='/admin/review')return json(await reviewList(env))
     if(path==='/admin/data')return json({...member,jobs:(await q('SELECT id,house,template,state,delivery,attempts,due,error FROM email_jobs WHERE event=?').all()).results,...await list(env)})
   }else{
     if(path==='/admin/bulk')return json(await bulk(env,body,actor))
     if(path==='/admin/mail')return json(await campaign(env,body,actor))
     if(path==='/admin/retry'){
       await env.DB.batch([q("UPDATE email_jobs SET state='queued',due=unixepoch(),attempts=0 WHERE event=? AND id=? AND state='failed'",body.id),scope(env).audit(actor,'retry',body.id)])
       return json({ok:true})
     }
     if(path==='/admin/override')return json(await reply(env,body,actor))
     if(path==='/admin/review')return json(await resolveReview(env,body,actor))
     if(path==='/admin/save')return json(await save(env,body,actor))
   }
   check(false,404)
 }catch(e){
   if(e instanceof Response)return e
   return new Response('Unable to complete request',{status:/constraint/i.test(e.message)?409:500})
 }
}
export default {scheduled:(_,env,ctx)=>ctx.waitUntil(tick(env)),fetch:(req,env)=>handle(req,env)}
