export function scope(env){
 const event=env.EVENT
 if(!event) throw Error('Missing event')
 const q=(sql,...args)=>env.DB.prepare(sql).bind(event,...args)
 const audit=(actor,action,id)=>q('INSERT INTO audit(event,actor,action,entity) VALUES(?,?,?,?)',actor,action,id)
 const guard=()=>[env.DB.prepare('INSERT INTO assertions VALUES(changes())'),env.DB.prepare('DELETE FROM assertions')]
 return {event,q,audit,guard}
}
