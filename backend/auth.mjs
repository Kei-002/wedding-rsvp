export function check(ok,status=400){
 if(!ok) throw new Response('Request rejected',{status})
}
export const decode=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
export const bytes=s=>new TextEncoder().encode(s)
export async function identity(request,env){
 try {
   const [head,body,sig,...rest]=(request.headers.get('cf-access-jwt-assertion')||'').split('.')
   const parse=s=>JSON.parse(new TextDecoder().decode(decode(s)))
   const h=parse(head), p=parse(body), now=Date.now()/1000
   const issuer=env.ACCESS_ISSUER
   if(rest.length||!sig||h.alg!=='RS256'||!issuer?.startsWith('https://')||p.iss!==issuer||
     !env.ACCESS_AUD||!Array.isArray(p.aud)||!p.aud.includes(env.ACCESS_AUD)||!(p.exp>now)||p.nbf>now||!p.email) return
   const {keys}=await (await fetch(issuer+'/cdn-cgi/access/certs')).json()
   const key=await crypto.subtle.importKey('jwk',keys.find(k=>k.kid===h.kid),
     {name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify'])
   if(await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(sig),bytes(head+'.'+body))) return p.email.toLowerCase()
 } catch {return}
}
