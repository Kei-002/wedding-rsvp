import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
export function fixture(){
 const db=new DatabaseSync(':memory:')
 for(const path of [...readdirSync('migrations').sort().map(f=>'migrations/'+f),'backend/seed.sql','test/fixtures.sql'])
   db.exec(readFileSync(path,'utf8'))
 function prepare(sql,args=[]){
   const stmt=db.prepare(sql)
   const execute=()=>({results:stmt.all(...args)})
   return {bind:(...a)=>prepare(sql,a),all:execute,first:()=>execute().results[0],execute}
 }
 function batch(items){
   db.exec('BEGIN')
   try {const result=items.map(i=>i.execute()); db.exec('COMMIT'); return result}
   catch(e){db.exec('ROLLBACK');throw e}
 }
 return {LINK_SECRET:'x'.repeat(32),DB:{prepare,batch},EVENT:'wedding',db}
}
