// Shared between the Worker and the admin browser bundle.
export function guestCsv(){
 const columns=['Full name','Email','Category','Dietary notes']
 const key=guest=>JSON.stringify([guest.name,guest.email].map(v=>v.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase()))
 const safe=value=>/^[\s\uFEFF]*[=+@\-＝＋＠－]/u.test(value)?"'"+value:value
 function encode(rows){
   return '\uFEFF'+rows.map(row=>row.map(v=>'"'+safe(String(v)).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'
 }
 function parse(text){
   if(text.length>700000)throw Error('Choose a CSV under 700 KB.')
   const rows=[]
   let row=[],cell='',quoted=false,closed=false
   for(let i=0;i<=text.length;i++){
     const ch=text[i]
     if(quoted){
       if(ch!=='"'){cell+=ch;continue}
       if(text[i+1]==='"'){cell+='"';i++;continue}
       quoted=false
       closed=true
     }else if(ch===','||ch==='\n'||ch==='\r'||ch===undefined){
       row.push(cell.trim())
       if(row.length>12)throw Error('Too many columns. Use the guest template.')
       cell=''
       closed=false
       if(ch===',')continue
       if(row.some(Boolean))rows.push(row)
       if(rows.length>501)throw Error('Import up to 500 guests at a time.')
       row=[]
       if(ch==='\r'&&text[i+1]==='\n')i++
     }else if(closed||ch==='"'&&cell)throw Error('Check the quotation marks in record '+(rows.length+1)+'.')
     else if(ch==='"')quoted=true
     else cell+=ch
   }
   if(quoted)throw Error('A quoted field is missing its closing quote.')
   return rows
 }
 function validate(g){
   if(!g||['name','email','category','diet'].some(k=>typeof g[k]!=='string'||g[k]!==g[k].trim()||g[k].includes('\0')))return 'Invalid fields'
   if(!g.name||g.name.length>100||/[\r\n]/.test(g.name))return 'Enter a name (up to 100 characters)'
   if(g.email&&(g.email.length>254||!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(g.email)))return 'Check email'
   if(g.category.length>120||g.diet.length>300)return 'Category or dietary notes too long'
   return ''
 }
 function preview(text,existing){
   const rows=parse(text.replace(/^\uFEFF/,''))
   const labels=(rows.shift()||[]).map(v=>v.toLowerCase())
   const keys=labels.map(label=>({'full name':'name',name:'name',email:'email',category:'category','dietary notes':'diet',attendance:'answer',visibility:'visibility'})[label])
   if(!keys.includes('name')||keys.some(k=>typeof k!=='string')||new Set(keys).size!==keys.length)throw Error('Use the template headers. Only Full name is required.')
   const seen=new Set(existing.map(key))
   return rows.map((values,i)=>{
     const guest={name:'',email:'',category:'',diet:''}
     keys.forEach((k,j)=>{
       if(k in guest){
         const value=values[j]??''
         guest[k]=value.startsWith("'")&&safe(value.slice(1))===value?value.slice(1):value
       }
     })
     const problem=values.length!==keys.length?'Column count differs':validate(guest)
     const duplicate=!problem&&seen.has(key(guest))
     if(!problem)seen.add(key(guest))
     return {guest,record:i+2,problem,duplicate}
   })
 }
 return {columns,key,encode,validate,preview}
}
