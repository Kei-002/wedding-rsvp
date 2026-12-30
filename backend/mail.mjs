import {scope} from './db.mjs'
import {check} from './auth.mjs'

export function enqueue(env,h,template,request,text){
 return scope(env).q(`INSERT INTO email_jobs(event,house,template,request,recipient,subject,body)
 VALUES(?,?,?,?,?,?,?) ON CONFLICT(event,house,template,request) DO NOTHING`,
 h.id,template,String(request),h.email,h.title.replace(/[\r\n]/g,' ')+' — '+template,'Hello '+h.label+',\n\n'+text)
}

export async function campaign(env,b,actor){
 const {q,audit}=scope(env)
 check(['Invitation','Reminder'].includes(b.template)&&/^[a-f0-9-]{36}$/.test(b.request))
 const rows=await q(`SELECT h.*,e.title FROM households h JOIN events e ON h.event=e.id
 WHERE h.event=? AND archived=0 AND email<>'' AND deadline>unixepoch()
 AND EXISTS(SELECT 1 FROM guests WHERE event=h.event AND house=h.id AND archived=0 AND (?='Invitation' OR answer='pending'))
 LIMIT 91`,b.template).all()
 check(rows.results.length<=90)
 await env.DB.batch([...rows.results.map(h=>enqueue(env,h,b.template,b.request,'Please respond using your private invitation link shared separately.')),audit(actor,b.template,b.request)])
 return {ok:true}
}

export const capture={async send(payload){
 if(!/^[^@\s]+@example\.invalid$/i.test(payload.to))return {status:'failed'}
 return {status:'sent',message:payload.key}
}}

export async function tick(env,provider=capture){
 const {q}=scope(env)
 await q(`UPDATE email_jobs SET state=CASE WHEN state='sending' THEN 'uncertain' ELSE 'queued' END
 WHERE event=? AND state IN ('processing','sending') AND lease<=unixepoch()`).all()
 const owner=crypto.randomUUID()
 // One job per invocation, with a shared event cooldown.
 const job=await env.DB.prepare(`UPDATE email_jobs SET owner=?,state='processing',lease=unixepoch()+120
 WHERE event=? AND id=(SELECT id FROM email_jobs WHERE event=? AND state IN ('queued','retry')
 AND due<=unixepoch() ORDER BY due,id LIMIT 1)
 AND NOT EXISTS(SELECT 1 FROM throttle WHERE event=? AND until>unixepoch())
 RETURNING *`).bind(owner,env.EVENT,env.EVENT,env.EVENT).first()
 if(!job)return
 const claimed=await q(`UPDATE email_jobs SET state='sending',attempts=attempts+1
 WHERE event=? AND id=? AND owner=? AND state='processing' AND lease>unixepoch()
 AND NOT EXISTS(SELECT 1 FROM throttle WHERE event=email_jobs.event AND until>unixepoch())
 RETURNING attempts`,job.id,owner).first()
 if(!claimed)return
 let result
 try{result=await provider.send({to:job.recipient,subject:job.subject,text:job.body,key:job.id})}
 catch{result={status:'uncertain'}}
 let {status,message,retryAfter}=result
 if(status==='sent'&&!message)status='uncertain'
 if(!['retry','sent','failed'].includes(status))status='uncertain'
 const delay=Math.max(Number.isSafeInteger(retryAfter)?retryAfter:0,60*2**claimed.attempts+Math.floor(Math.random()*30))
 const limited=status==='retry'
 if(limited&&claimed.attempts>=Number(env.MAX_ATTEMPTS||4))status='failed'
 await env.DB.batch([
 q(`INSERT INTO throttle VALUES(?,unixepoch()+?) ON CONFLICT(event) DO UPDATE SET until=max(until,excluded.until)`,limited?delay:60),
 env.DB.prepare(`UPDATE email_jobs SET state=?,message=?,error=?,due=unixepoch()+?,lease=NULL
 WHERE event=? AND id=? AND owner=? AND state IN ('sending','uncertain')`).bind(
 status,status==='sent'?message:null,status==='sent'?null:status,delay,env.EVENT,job.id,owner)])
}

export async function webhook(req,env){
 check(env.CAPTURE_SECRET,403)
 const raw=await req.text()
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.CAPTURE_SECRET),{name:'HMAC',hash:'SHA-256'},false,['verify'])
 const sig=req.headers.get('signature')||''
 check(/^[a-f0-9]{64}$/.test(sig)&&await crypto.subtle.verify('HMAC',key,Uint8Array.from(sig.match(/../g),x=>parseInt(x,16)),new TextEncoder().encode(raw)),403)
 const {message,status}=JSON.parse(raw)
 check(['delivered','bounced'].includes(status)&&typeof message==='string')
 const {q}=scope(env)
 await env.DB.prepare(`UPDATE email_jobs SET delivery=?,state='sent',message=id,error=NULL
 WHERE event=? AND id=? AND (message=id OR state IN ('sending','uncertain'))
 AND delivery IN ('pending',CASE WHEN ?='bounced' THEN 'delivered' ELSE 'pending' END)`).bind(status,env.EVENT,message,status).all()
 return new Response(null,{status:204})
}
