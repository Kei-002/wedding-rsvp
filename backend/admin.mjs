import {forms} from './forms.mjs'
export const shell=`<!doctype html><html lang="en"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">
<title>Wedding • Admin</title><style>${forms}

*{box-sizing:border-box}
body{margin:0;background:#f8f9f6;color:#213e35;font:15px/1.5 system-ui;display:grid;grid-template-columns:232px minmax(0,1fr)}
header{background:#183e34;color:white;padding:32px 18px;min-height:100vh}
h1,h2,h3,p{margin:0}
h1{font:26px Georgia;padding:0 12px 40px}
h1 span{color:#edc598}
nav{display:grid;gap:6px;position:sticky;top:24px}
a{color:#21634e;text-decoration:none;font-weight:550}
nav a{color:#d6e4dc;padding:13px 16px;border-radius:12px;display:flex;gap:13px;align-items:center}
nav a:hover{background:#275244}
nav a[aria-current]{background:#daeddf;color:#183e34}
svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
main{padding:36px 5%;max-width:1400px;width:100%;margin:auto;margin-top:0;overflow-wrap:anywhere}
.top,.between,.person{display:flex;align-items:center;justify-content:space-between;gap:12px}
.top{margin-bottom:28px}
h2{font:36px Georgia;letter-spacing:-1px}
h3{font-size:19px}
.hero{background:#f3ebdc url(/assets/floral-posy.svg) no-repeat right 6% center;background-size:auto 95%;padding:34px;border-radius:22px;margin-bottom:22px}
.hero h3{font:38px Georgia;margin:8px 0 22px;max-width:68%}
small{font-size:12px;font-weight:650;letter-spacing:.05em}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:24px}
article,fieldset,.stats a{background:white;border:1px solid #e0e6df;border-radius:17px;padding:21px;margin:14px 0;min-width:0;box-shadow:0 3px 10px #14332704}
.stats a{margin:0;color:inherit}
.stats b{display:block;font-size:32px;font-weight:600}
.stats a:hover,article:has(summary:hover){border-color:#8cae9f}
.person{padding:14px 0;border-bottom:1px solid #edf0ec}
.person:last-child{border:0;padding-bottom:0}
.person strong{flex:1}
.avatar{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#eee7f7;color:#6a4e82;font-weight:600;flex:none}
.person:nth-child(even) .avatar{background:#f6e7d7;color:#814623}
.badge{display:inline-block;background:#e9eeec;padding:5px 12px;border-radius:22px;font-size:13px;text-transform:capitalize;white-space:nowrap}
.accepted,.sent,.delivered{background:#def3e6;color:#18623d}
.pending,.queued,.retry{background:#fff0d1;color:#87530d}
.declined,.failed,.bounced,.uncertain{background:#fce4e3;color:#983840}
.row{display:flex;gap:12px;flex-wrap:wrap;align-items:end;margin:16px 0}
label{display:grid;gap:5px;font-size:13px;font-weight:550;flex:1 1 155px;min-width:0}
input,select,button,.cta{font:normal 15px system-ui;border:1px solid #cedad3;border-radius:10px;background:white;color:inherit;padding:11px 14px;min-width:0;max-width:100%}
button,.cta{display:inline-block;cursor:pointer;background:#215943;color:white;border:0;margin:4px 6px 4px 0;font-weight:550}
button:hover,.cta:hover{background:#153e30}
summary{cursor:pointer;color:#26634e;font-weight:600;padding:9px 0}
p{color:#52685f;margin:10px 0}
#message:not(:empty){position:sticky;top:6px;background:#fff0d1;padding:14px;z-index:2;border-radius:12px}
@media(max-width:950px){
body{display:block}header{min-height:auto;padding:14px}h1{padding:0 6px 12px;font-size:22px}
nav{display:flex;overflow:auto;white-space:nowrap}nav a{padding:10px 7px;gap:4px;font-size:14px}nav svg{width:16px}
main{padding:24px 4%}.stats{grid-template-columns:1fr 1fr;gap:10px}
.hero{padding:20px;background-size:34% auto;background-position:right 4% center}
.hero h3,h2{font-size:28px}article,.stats a{padding:15px}.person{gap:8px}.badge{padding:4px 8px}
}
body{background:#faf9f8;color:#32282a;font:15px/1.5 "Segoe UI",Arial,sans-serif;grid-template-columns:222px minmax(0,1fr)}
header{background:white;border-right:1px solid #ece6e3;color:#752e40;padding:34px 16px}
h1{font:24px Georgia;padding:0 4px 48px;white-space:nowrap}
h1 span,a,summary{color:#943d50}
nav a{color:#62595a;font-weight:500}
nav a:hover,.person:hover,summary.house:hover{background:#faf5f4}
nav a[aria-current]{background:#f8e8e9;color:#872941;font-weight:650}
main{padding:32px 5%}
.top{margin-bottom:23px}
.top .badge{background:white;border:1px solid #e9e3df}
h2{font:38px Georgia;letter-spacing:-1.3px}
.hero{background:#f7e6e2 url(/assets/floral-garland.svg) no-repeat right center;background-size:38% auto;padding:32px;color:#622337;border-radius:18px;margin:0}
.hero h3{font:34px Georgia;letter-spacing:-.7px;margin:9px 0 15px}
small{letter-spacing:.14em}
progress{appearance:none;border:0;width:45%;height:9px;vertical-align:middle;margin-right:12px;background:#fff;border-radius:10px;overflow:hidden}
progress::-webkit-progress-bar{background:white}
progress::-webkit-progress-value{background:#993e54;border-radius:10px}
progress::-moz-progress-bar{background:#993e54}
article,.stats,fieldset{border:1px solid #eae4e1;border-radius:16px;background:white;box-shadow:0 3px 8px #50262204}
.stats{gap:0;margin:20px 0;padding:20px 0}
.stats a{border:0;border-radius:0;box-shadow:none;padding:0 24px;font-weight:500;color:#64595b;font-size:14px}
.stats a+a{border-left:1px solid #eee6e3}
.stats a:hover span{text-decoration:underline}
.stats b{font:600 30px system-ui;color:#302528}
.stats span:before,.badge:before{content:"";display:inline-block;width:8px;height:8px;background:currentColor;border-radius:50%;margin-right:7px;vertical-align:2px}
.stats span:before{background:#96748a}
.stats a:nth-child(2) span:before{background:#438464}
.stats a:nth-child(3) span:before{background:#e4a032}
.stats a:nth-child(4) span:before{background:#ca6260}
.between{padding:4px 0 14px;border-bottom:1px solid #eee9e6}
.person{color:inherit;font-size:15px;padding:12px 0}
.person strong,.house strong{font-weight:600}
.group{color:#746a6a;width:27%}
.avatar,.person:nth-child(even) .avatar{background:#f6e3e3;color:#803548;font-size:13px}
article:nth-child(3n) .avatar,.person:nth-child(3n) .avatar{background:#e1ede6;color:#34644f}
article:nth-child(3n+1) .avatar,.person:nth-child(3n+1) .avatar{background:#f6ebd8;color:#885624}
button,.cta,.new summary{background:#85334a;border-radius:9px;color:white}
button:hover,.new summary:hover{background:#68263a}
.new summary{display:inline-block;padding:11px 16px}
.new summary::-webkit-details-marker,summary.house::-webkit-details-marker{display:none}
.new[open]{background:white;padding:14px;border-radius:12px}
#results{border-radius:14px;overflow:hidden;margin-top:18px}
#results article:has(.house){margin:0;border-radius:0;padding:0;border-bottom:none}
#results article:has(.house):last-child{border-bottom:1px solid #eae4e1}
.house{display:grid;grid-template-columns:38px 1fr 1fr auto 18px;align-items:center;gap:16px;padding:16px 20px;color:inherit}
.house em,.contact{display:block;color:#756b6c;font:14px/1.6 "Segoe UI",Arial,sans-serif}
.arrow{font:24px Arial;color:#766668}
details[open]>.house .arrow{transform:rotate(90deg)}
.inside{padding:0 20px 18px}
.inside>p{display:none}
input,select{border-color:#ded8d5}
@media(max-width:950px){
body{display:block}header{padding:12px 4%;border-bottom:1px solid #ece6e3}
h1{font-size:22px;padding:0 0 10px}
nav{justify-content:space-between;gap:0}
nav a{font-size:14px;padding:10px 6px}
main{padding:20px 4% 36px}
.top{margin-bottom:16px}
h2{font-size:31px}
.hero{padding:18px;background-size:42% auto;background-position:right -18px center}
.hero h3{font-size:25px;max-width:65%}
.stats{padding:0;margin:14px 0}
.stats a{padding:12px 14px;border-radius:0}.stats{overflow:hidden;background:white}.stats a{background:transparent}
.stats a:nth-child(3){border-left:0}
.stats a:nth-child(n+3){border-top:1px solid #eee6e3}
.stats b{font-size:24px}
.group,.contact{display:none}
.inside>p{display:block}
.house{grid-template-columns:36px 1fr auto 12px;padding:12px;gap:9px}
.house em{font-size:12px}
.avatar{width:34px;height:34px}
.row{gap:8px}
section>.row label:first-child{flex-basis:100%}
.badge{font-size:12px}
}
@media(max-width:375px){nav svg{display:none}.house .avatar{display:none}.house{grid-template-columns:1fr auto 12px}}
:focus-visible{outline:3px solid #b95675;outline-offset:2px}
/* Use the native picker and keyboard handling, including on touch devices. */
select,.paging select,.modalBody [data-override] select{
 appearance:none;cursor:pointer;color:#432d33;min-height:44px;
 border:1px solid #dfd2d2;border-radius:11px;padding-right:38px;
 background:linear-gradient(45deg,transparent 49%,#8a344d 50% 72%,transparent 73%) right 20px center/6px 6px no-repeat,
            linear-gradient(-45deg,transparent 49%,#8a344d 50% 72%,transparent 73%) right 15px center/6px 6px no-repeat white;
 transition:border-color .15s,box-shadow .15s
}
select:hover,.modalBody [data-override] select:hover{border-color:#bc8292}
select:focus-visible,.modalBody [data-override] select:focus-visible{border-color:#88314b;box-shadow:0 0 0 3px #f7dfe5;outline:2px solid transparent}
@supports (appearance:base-select){
 select,.paging select,.modalBody [data-override] select,select::picker(select){appearance:base-select}
 select,.paging select,.modalBody [data-override] select{display:flex;align-items:center;background:white;padding-right:14px;gap:10px;overflow:hidden;white-space:nowrap}
 select::picker-icon{content:"";flex:none;width:8px;height:8px;margin:0 3px 4px auto;border:solid #89384e;border-width:0 2px 2px 0;transform:rotate(45deg)}
 select:open::picker-icon{transform:rotate(225deg);margin:4px 3px 0 auto}
 select:open{border-color:#9a485e;box-shadow:0 0 0 3px #f7dfe5}
 select::picker(select){margin-block:6px;padding:5px;background:white;border:1px solid #eadcdd;border-radius:14px;box-shadow:0 12px 30px #49202e20;max-height:min(340px,48dvh);overscroll-behavior:contain;max-width:94vw}
 select option{display:flex;align-items:center;padding:10px 12px;min-height:41px;gap:10px;white-space:normal;overflow-wrap:anywhere;color:#473138;font:14px/1.4 system-ui;border-radius:9px;cursor:pointer}
 select[name=answer],select[name=answer] option,[data-override] select,[data-override] select option{text-transform:capitalize}
 select option:checked{background:#f9e9eb;color:#812d47;font-weight:600}
 select option::checkmark{order:1;margin-left:auto;color:#882d48}
 select option:hover,select option:focus-visible{background:#f7efed;color:#70283d}
 select option:focus-visible{outline:2px solid #b95675;outline-offset:-2px}
 select option[data-new]{color:#88314b;font-weight:600;border-top:1px solid #f1e4e3;margin-top:4px;border-radius:0 0 9px 9px;text-transform:none}
}
@media(forced-colors:active){select,.paging select,.modalBody [data-override] select{appearance:auto;background:Canvas;color:CanvasText}}
.person strong,.house>span{min-width:0}
@media(max-width:375px){.hero{background-size:30% auto}.stats a{font-size:12px;padding:12px 8px}section>.row label{flex-basis:125px}}
.new{margin-bottom:16px}
.new summary:before{content:"+ ";font-size:18px}
section:has(.new) {position:relative}
@media(min-width:1050px){.new:not([open]){position:absolute;right:0;top:-68px}main:has(.new) .top .badge{display:none}}
.house em,.mailrow em{display:block;font:13px/1.55 "Segoe UI",Arial,sans-serif;color:#716669}
.house strong,.mailrow strong{font-weight:600}
.contact{color:#716669;font-size:14px}
.inside details{padding:10px 0}
.inside form{border-top:1px solid #eee6e3}
.inside form label{flex:1 1 175px}
.capture,.tools,.mailrow{display:flex;align-items:center;gap:12px}
.capture{background:#f8e7e3;border-radius:16px;padding:22px 24px;justify-content:space-between;color:#642438}
.capture strong{font:24px Georgia}
.capture p{margin:4px 0 0;color:#714952;font-size:14px}
.tools{flex-wrap:wrap;gap:8px}
.tools button,.mailrow button{margin:0}
.tools button+button,.mailrow button{color:#803148;border:1px solid #dfbcc4;background:white}
.tools button+button:hover,.mailrow button:hover{background:#fff3f4}
#results .mailrow{margin:0;border-radius:0;padding:14px 20px;border-bottom:none}
#results .mailrow:last-child{border-bottom:1px solid #eae4e1}
.delivery{margin-left:auto;text-align:right;flex:none}
.delivery em{margin-top:3px;font-size:12px}
.queued,.mixed{background:#edeaf6;color:#594588}
.sent{background:#e1edf9;color:#295882}
#count{color:#716669;font-size:14px}
@media(max-width:950px){
.capture{align-items:start;flex-direction:column;padding:16px}
.tools button,.mailrow button{font-size:14px;padding:11px}
#results .mailrow{padding:13px 10px;gap:9px;flex-wrap:wrap}
.mailrow button{margin-left:auto}
.mailrow:has(button) .avatar{display:none}
.contact{display:none}
.house strong,.mailrow strong{font-size:14px}
}
@media(max-width:480px){
.mailrow .avatar{display:none}
.mailrow>div:first-of-type{flex:1;min-width:95px}
.house em,.mailrow em{font-size:12px}
.inside form label{flex-basis:100%}
}
@media(max-width:360px){.tools{display:grid;width:100%}}
.guest-tools .commands,.selection{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.guest-tools [hidden]{display:none}
.guest-tools button{margin:0;padding:10px 15px;font-size:14px}
.guest-tools .commands label{display:flex;gap:10px;align-items:center;flex:1 1 auto;cursor:pointer;font-size:14px}
.guest-tools .commands button,.guest-tools [data-clear],.guest-tools [data-cancel]{background:white;color:#803348;border:1px solid #dec9ce}
.guest-tools .commands button:hover,.guest-tools [data-clear]:hover,.guest-tools [data-cancel]:hover{background:#f9e9ec}
.guest-tools input[type=checkbox],#results [data-pick]{width:18px;height:18px;accent-color:#84344a;margin:0;padding:0;cursor:pointer;flex:none}
.guest-tools .commands{padding:0 16px 0 18px}
.selection,.upload{padding:14px 18px;background:#f6e6e7;border-radius:14px;margin-top:12px}
.selection{position:sticky;top:10px;z-index:1}
.selection strong{margin-right:auto}
.upload .commands{padding:0}
.upload input{background:white}
.report{margin-top:12px;font-weight:600}
.sample{max-height:220px;overflow:auto;background:white;border-radius:8px;margin:10px 0}
.sample p{font-size:14px;margin:0;padding:8px 12px;border-bottom:1px solid #eee}
#results article:has([data-pick]){display:grid;align-items:start;grid-template-columns:36px minmax(0,1fr)}
#results [data-pick]{margin:26px 0 0 17px}
#results article:has([data-pick]) .house{padding-left:12px}
@media(max-width:700px){
 .guest-tools .commands{padding:0;gap:7px}
 .guest-tools .commands label{flex-basis:100%;padding:9px 12px}
 .guest-tools .commands button{flex:auto}
 .selection,.upload{padding:12px;gap:6px}
 .selection strong{flex-basis:100%}
 .selection button{padding:10px}
 #results article:has([data-pick]){grid-template-columns:32px minmax(0,1fr)}
 #results [data-pick]{margin:21px 0 0 11px}
 #results article:has([data-pick]) .house{padding-left:6px}
 #results article:has([data-pick]) .inside{padding-left:4px}
}
.categoryEdit:not([hidden]){display:flex;gap:8px;align-items:end;flex-wrap:wrap;margin:12px 0}
.categoryEdit input{width:100%}
.categoryEdit [data-close]{background:transparent;color:#803348}
.sample b{color:#7c3447}
.guest-tools input[type=file]{width:min(100%,370px)}
#message:not(:empty){margin-bottom:14px}
.guestTable{width:100%;border-collapse:collapse;background:white;table-layout:fixed;font-size:14px}
.guestTable caption{position:absolute;clip-path:inset(100%)}
.guestTable td,.guestTable th{text-align:left;overflow-wrap:anywhere;padding:14px 9px;border-bottom:1px solid #eee7e5}
.guestTable th{background:#f4ebe8;color:#653341;font-size:13px}
.guestTable th:first-child:has(+th:nth-child(2):nth-last-child(5)){width:44px}
.guestTable th:nth-last-child(5){width:23%}
.guestTable th:nth-last-child(4){width:17%}
.guestTable th:nth-last-child(3){width:17%}
.guestTable th:last-child{width:100px}
.guestTable button,.paging button{margin:0;padding:8px;color:#83334b;background:transparent;font-size:14px}
.guestTable th button{padding:5px 0;color:inherit;font-size:13px}
.guestTable .options button,.paging button{border:1px solid #e5d6d7;background:#fff}
.guestTable button:hover,.paging button:hover{background:#fae3e6}
.guestTable .inside button{background:#803049;color:white}
.guestTable .inside{padding:14px}
.guestTable [hidden],.guestTable tr[hidden]{display:none}
.guestTable .guestRow:has(:checked),.guestTable .guestRow:hover{background:#fff6f5}
.guestTable .email{color:#736362}
#results .guestTable [data-pick]{margin:0;vertical-align:middle}
.guestTable .pick{text-align:center}
.paging{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:16px 0}
.paging span{margin-right:auto}
.paging label{display:flex;flex:none;align-items:center}
.paging select{padding:8px}
.paging button:disabled{opacity:.5;cursor:default}
@media(max-width:760px){
.guestTable,.guestTable tbody{display:block}
.guestTable thead tr{display:flex;justify-content:space-around;background:#f4ebe8}
.guestTable thead th:empty,.guestTable thead th:last-child{display:none}
.guestTable thead tr th:nth-child(n){width:auto;padding:5px 2px}
.guestTable tr.guestRow{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:3px 10px;align-items:center;padding:12px;border-bottom:1px solid #efe6e4}
.guestTable .guestRow td{padding:0;border:0}
.guestTable .pick{grid-row:1/4;grid-column:1}
.guestTable .identity,.guestTable .category,.guestTable .email{grid-column:2}
.guestTable .category,.guestTable .email{font-size:12px}
.guestTable .answer{grid-row:1;grid-column:3}
.guestTable .options{grid-row:2/4;grid-column:3;text-align:right}
.guestTable .inside{padding:4px}
.guestTable tr:not(.guestRow),.guestTable tr:not(.guestRow) td{display:block}
.guestTable tr[hidden]{display:none}
.paging{font-size:13px;gap:5px}
.paging button{padding:8px 5px}
}
body:has(.guestModal[open]){overflow:hidden}
.guestModal{width:min(690px,94vw);max-height:90dvh;border:0;border-radius:20px;color:inherit;background:white;padding:0;box-shadow:0 20px 70px #34121f36;overflow:hidden}
.guestModal[open]{display:flex;flex-direction:column}
.guestModal::backdrop{background:#26191dd1;backdrop-filter:blur(3px)}
.modalTop,.modalFoot{display:flex;justify-content:space-between;align-items:center;background:#f9eceb;padding:18px 24px;gap:12px}
.modalTop>div{display:flex;align-items:center;gap:12px;flex-wrap:wrap;min-width:0}
.modalTop h2{font:30px Georgia;overflow-wrap:anywhere}
.modalTop button,.modalFoot button{background:transparent;color:#752e41;border:1px solid #dcbfc2;padding:8px 14px;margin:0}
.modalTop button{font:23px Arial;flex:none}
.modalFoot{justify-content:flex-end;padding:10px 24px;background:white;border-top:1px solid #eee4e2}
.modalBody{overflow:auto;overscroll-behavior:contain;padding:20px 24px}
.modalBody form{border-bottom:1px solid #eee4e2;margin-bottom:18px;padding-bottom:16px}
.modalBody .row{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:14px}
.modalBody .row>*{min-width:0}
.modalBody .row :is(input,select,textarea),.picker :is(select,input){width:100%;min-width:0}
.modalBody [data-override] :is(select,textarea){height:46px;min-height:46px;font:normal 15px/22px system-ui;padding:11px 14px;border:1px solid #ded8d5;border-radius:10px}
.modalBody textarea{resize:vertical}
.modalBody [role=alert]:not(:empty){background:#fff0d2;color:#71293d;padding:12px;margin-bottom:12px}
.picker label[hidden]{display:none}
.picker label+label{margin-top:8px}
.picker small:not(:empty){display:block;margin-top:6px;color:#803049}
.records ol,.records ul{list-style:none;padding:0;margin:6px 0 20px}
.records ol li{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 0;border-bottom:1px solid #efe7e5}
.records small{display:block;color:#716268;font-size:13px;font-weight:400;letter-spacing:0}
.records ul li{background:#fbf4f1;border-radius:12px;padding:12px;margin-top:10px}
.records ul p{white-space:pre-wrap;margin:5px 0 0;color:#36262a}
.guestModal :focus-visible{outline:3px solid #ab5269;outline-offset:2px}
@media(max-width:620px){.modalBody .row{grid-template-columns:1fr}.modalBody,.modalTop{padding:16px}.modalTop h2{font-size:24px}.guestModal{width:96vw;max-width:96vw;max-height:94dvh}.modalFoot{padding:8px 16px}.guestModal input,.guestModal select,.modalBody [data-override] textarea{font-size:16px}}
.reviewOptions{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));align-items:end;margin:18px 0 8px}
.reviewOptions :is(input,select,button){width:100%;min-width:0}
.reviewOptions label{min-width:0}
.review [role=status]{color:#853e38}
</style><header><h1><span>♡</span> Wedding desk</h1><nav></nav></header><main><div role=status id=message></div><div class=top></div><section></section></main>
<script type=module src="/admin/app.js"></script></html>`
export function client(guestCsv){
 const csv=guestCsv()
 const pages=['Dashboard','Guests','Email','Unlisted RSVPs']
 const section=document.querySelector('section'), message=document.querySelector('#message')
 const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;')
 let data,page
 async function api(path,body){
   const res=await fetch('/admin/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
   if(!res.ok)throw Error(res.status===413?'File is too large. Split it into smaller files.':res.status===409&&path==='bulk'?'The list changed or a duplicate was found. Refresh and review the selection.':res.status===409?'Changed elsewhere. Refresh before editing.':'Request rejected. Check fields and permissions.')
   return res.json()
 }
 const icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M16 21v-2a6 6 0 0 0-12 0v2 M10 3a4 4 0 1 0 .01 0 M16 4q6 4 0 8 M18 15q4 1 4 6','M2 5h20v14H2z M2 6l10 8 10-8','M4 4h16v16H4z M8 9h8 M8 14h6']
 const badge=a=>'<span class="badge '+esc(a)+'">'+esc(a)+'</span>'
 function dashboard(){
   const active=new Set(data.houses.filter(h=>!h.archived).map(h=>h.id))
   const guests=data.guests.filter(g=>active.has(g.house)&&!g.archived)
   const counts=['accepted','pending','declined'].map(a=>guests.filter(g=>g.answer===a).length)
   const replies=counts[0]+counts[2]
   const percent=guests.length?Math.round(100*replies/guests.length):0
   const waiting=guests.filter(g=>g.answer==='pending')
   section.innerHTML='<div class=hero><small>RSVP PROGRESS</small><h3>'+replies+' of '+guests.length+' guests replied</h3>'+
     '<progress aria-label="Replies" value="'+replies+'" max="'+(guests.length||1)+'"></progress><strong>'+percent+'%</strong></div>'+
     '<div class=stats>'+['Total guests','Attending','Awaiting reply','Declined'].map((label,i)=>
       '<a href="'+(i?'#Guests':'#Guests')+'" data-filter="'+(['','accepted','pending','declined'][i])+'"><span>'+label+'</span><b>'+[guests.length,...counts][i]+'</b></a>').join('')+'</div>'+
     '<article><div class=between><h3>Awaiting reply</h3><a href="#Guests" data-filter="pending">View all →</a></div>'+
     (waiting.slice(0,6).map(g=>'<a class=person href="#Guests" data-person="'+esc(g.name)+'"><span class=avatar>'+initials(g.name)+'</span><strong>'+esc(g.name)+'</strong><span class=group>'+esc(data.houses.find(h=>h.id===g.house)?.category)+'</span>'+badge('pending')+'</a>').join('')||
     (guests.length?'<p>Everyone has replied.</p>':'<p>Add a guest to start tracking replies.</p>'))+'</article>'
 }
 const initials=name=>esc(name.trim().split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase())
 let search=''
 function guestTable(list,people,manage,selected,sort,ascending){
   const headings=[['label','Name'],['category','Category'],['answer','RSVP'],['email','Email']]
   const head=headings.map(([key,label])=>'<th scope=col aria-sort="'+(sort===key?(ascending?'ascending':'descending'):'none')+'"><button data-sort="'+key+'">'+label+(sort===key?(ascending?' ↑':' ↓'):' ↕')+'</button></th>').join('')
   const rows=list.map(h=>{
     const g=people.get(h.id)
     const pick=manage?'<td class=pick><input type=checkbox data-pick="'+esc(h.id)+'" aria-label="Select '+esc(h.label)+'" '+(selected.has(h.id)?'checked':'')+'></td>':''
     return '<tr class=guestRow>'+pick+'<td class=identity><strong>'+esc(h.label)+'</strong></td><td class=category>'+esc(h.category||'—')+'</td><td class=answer>'+badge(g.answer)+'</td><td class=email>'+esc(h.email||'—')+'</td>'+
       '<td class=options><button data-open="'+esc(h.id)+'" aria-haspopup="dialog">'+(manage?'Manage':'Details')+'</button></td></tr>'
   }).join('')
   return '<table class=guestTable><caption>Invited guests and attendance</caption><thead><tr>'+(manage?'<th scope=col aria-label="Selection"></th>':'')+head+'<th scope=col>Actions</th></tr></thead><tbody>'+rows+'</tbody></table>'
 }
 let filter=''
 const roster=h=>data.guests.filter(g=>g.house===h.id)
 const input=(key,label,v='',type='text')=>'<label>'+label+'<input type="'+type+'" name="'+key+'" value="'+esc(v)+'"></label>'
 const archive=v=>'<label>Visibility<select name="archived"><option value="">Active</option><option value="1" '+(v?'selected':'')+'>Archived</option></select></label>'
 function edit(h){
   const guest=roster(h)[0]
   return '<form data-save="'+esc(h.id)+'"><div class=row>'+input('name','Full name',h.label)+input('email','Contact email',h.email,'email')+categoryPicker(h.category)+input('diet','Dietary notes',guest?.diet)+archive(h.archived)+'</div><button>Save guest</button><p>Use the guest’s full name as printed on the invitation.</p></form>'
 }
 const read=el=>Object.fromEntries(new FormData(el))
 const editor=()=>data.role==='editor'
 const categoryKey=value=>value.trim().normalize('NFC').toLowerCase()
 function categories(){
   const choices=new Map()
   for(const h of data.houses)if(h.category&&!choices.has(categoryKey(h.category)))choices.set(categoryKey(h.category),h.category)
   return [...choices.values()].sort((a,b)=>a.localeCompare(b))
 }
 function categoryPicker(value=''){
   const list=categories()
   return '<div class=picker><label>Category<select name=category><option value="">Uncategorized</option>'+
     list.map(c=>'<option '+(categoryKey(c)===categoryKey(value)?'selected':'')+' value="'+esc(c)+'">'+esc(c)+'</option>').join('')+
     '<option data-new value="">＋ Add new category</option></select></label>'+
     '<label hidden>New category<input maxlength=120 disabled placeholder="Enter a category"></label><small role=status></small></div>'
 }
 function wireCategory(root){
   const select=root.querySelector('[name=category]')
   const box=select.closest('.picker')
   const custom=box.querySelector('input')
   const feedback=box.querySelector('small')
   function validate(){
     const title=custom.value.trim()
     const existing=categories().find(c=>categoryKey(c)===categoryKey(title))
     custom.setCustomValidity(title?'':'Enter a category name.')
     feedback.textContent=existing?'Uses existing category: '+existing:''
   }
   custom.oninput=validate
   select.onchange=()=>{
     const creating=select.selectedOptions[0].hasAttribute('data-new')
     custom.disabled=custom.closest('label').hidden=!creating
     custom.required=creating
     feedback.textContent=''
     if(creating){validate();custom.focus()}
   }
   return ()=>{
     if(custom.disabled)return select.value
     validate()
     if(!custom.reportValidity())return null
     const title=custom.value.trim()
     return categories().find(c=>categoryKey(c)===categoryKey(title))||title
   }
 }
 function review(h){
   const guest=roster(h)[0]
   const history=data.history.filter(r=>r.house===h.id).sort((a,b)=>b.version-a.version)
   const time=r=>'<time datetime="'+new Date(r.created*1000).toISOString()+'">'+esc(new Date(r.created*1000).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'}))+'</time>'
   const actor=r=>r.actor==='guest'?'Guest':'Editor · '+esc(r.actor.split('@')[0])
   const timeline=history.map(r=>{
     const answer=JSON.parse(r.snapshot).find(g=>g.id===guest.id)?.answer
     return '<li><div><strong>'+(r.actor==='guest'?'RSVP submitted':'RSVP overridden')+'</strong><small>'+time(r)+' · '+actor(r)+'</small></div>'+
       (['accepted','declined','pending'].includes(answer)?badge(answer):'')+'</li>'
   }).join('')
   const notes=history.filter(r=>r.note?.trim()).map(r=>'<li><small>'+time(r)+' · '+actor(r)+'</small><p>'+esc(r.note)+'</p></li>').join('')
   const override=editor()&&!h.archived?'<form data-override="'+esc(h.id)+'"><h3>Update RSVP</h3><div class=row><label>Attendance<select required name="'+esc(guest.id)+'"><option value="">Choose</option>'+
     ['accepted','declined'].map(a=>'<option value="'+a+'" '+(guest.answer===a?'selected':'')+'>'+a+'</option>').join('')+'</select></label>'+
     '<label>Admin note<textarea rows=1 maxlength=1000 name=note placeholder="Reason for this correction"></textarea></label></div><button>Override RSVP</button></form>':''
   return override+'<div class=records><h3>History</h3>'+(timeline?'<ol>'+timeline+'</ol>':'<p>No replies recorded yet.</p>')+
     '<h3>Notes</h3>'+(notes?'<ul>'+notes+'</ul>':'<p>No notes yet.</p>')+'</div>'
 }
 function manageGuest(h,trigger,view){
   const modal=document.createElement('dialog')
   modal.view=view
   modal.className='guestModal'
   modal.setAttribute('aria-labelledby','guest-title')
   modal.innerHTML='<div class=modalTop><div><h2 id=guest-title>'+esc(h.label)+'</h2>'+badge(roster(h)[0].answer)+'</div>'+
     '<button autofocus type=button data-dismiss aria-label="Close guest details">×</button></div>'+
     '<div class=modalBody><div role=alert></div>'+(editor()?'<h3>Guest details</h3>'+edit(h):'')+review(h)+'</div>'+
     '<div class=modalFoot><button type=button data-dismiss>'+(editor()?'Cancel':'Close')+'</button></div>'
   section.append(modal)
   const save=modal.querySelector('[data-save]')
   if(save)save.readCategory=wireCategory(save)
   modal.querySelectorAll('[data-dismiss]').forEach(el=>el.onclick=()=>modal.close())
   modal.onkeydown=e=>{
     if(e.key!=='Tab')return
     const controls=[...modal.querySelectorAll('button,input,textarea,select,summary')].filter(el=>!el.disabled&&el.getClientRects().length)
     const first=controls[0],last=controls.at(-1)
     if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
     else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   }
   modal.onclose=()=>{
     modal.remove()
     if(trigger.isConnected)trigger.focus({preventScroll:true})
   }
   const note=modal.querySelector('textarea')
   if(note)note.oninput=()=>{
     note.style.height='46px'
     note.style.height=Math.min(180,note.scrollHeight+2)+'px'
   }
   modal.showModal()
 }
 function mailbox(){
   const names=new Map(data.houses.map(h=>[h.id,h.label]))
   const jobs=data.jobs.map(j=>({...j,label:names.get(j.house)||j.house}))
   const attention=j=>['failed','uncertain','retry'].includes(j.state)||j.delivery==='bounced'
   const actions=editor()?'<div class=tools><button data-mail="Invitation">Queue invitation</button><button data-mail="Reminder">Queue reminder</button></div>':''
   section.innerHTML='<div class=capture><div><strong>Capture only</strong><p>Guests receive no email in this test mode.</p></div>'+actions+'</div>'+
     '<div class=row>'+input('lookup','Find a guest')+'<label>Message<select name=template><option value="">All messages</option>'+[...new Set(jobs.map(j=>j.template))].map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label>'+
     '<label>Status<select name=state><option value="">All statuses</option><option value="attention">Needs attention</option>'+[...new Set(jobs.flatMap(j=>[j.state,j.delivery]))].map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></label></div>'+
     '<div class=between><h3>Activity</h3><span role=status id=count></span></div><div id=results></div>'
   const results=section.querySelector('#results')
   function render(){
     const value=k=>section.querySelector('[name='+k+']').value
     const state=value('state')
     const list=jobs.filter(j=>j.label.toLowerCase().includes(value('lookup').trim().toLowerCase())&&
       (!value('template')||value('template')===j.template)&&
       (!state||(state==='attention'?attention(j):j.state===state||j.delivery===state)))
     section.querySelector('#count').textContent=list.length+(list.length===1?' message':' messages')
     results.innerHTML=list.map(j=>'<article class=mailrow><span class=avatar>'+initials(j.label)+'</span><div><strong>'+esc(j.label)+'</strong><em>'+esc(j.template)+' · '+j.attempts+(j.attempts===1?' attempt':' attempts')+'</em>'+
       (j.state==='retry'?'<em>Next retry '+esc(new Date(j.due*1000).toLocaleString())+'</em>':'')+'</div>'+
       '<div class=delivery>'+badge(j.state)+'<em>Delivery: '+esc(j.delivery)+'</em></div>'+
       (editor()&&j.state==='failed'?'<button data-retry="'+esc(j.id)+'">Retry</button>':'')+'</article>').join('')||
       '<p>'+(jobs.length?'No messages match these filters.':'No messages queued yet.')+'</p>'
   }
   section.querySelectorAll('input,select').forEach(el=>el.oninput=render)
   render()
 }
 function directory(restore){
   section.innerHTML='<div class=row>'+input('search','Find a name, category or email')+'<label>Category<select name=categoryFilter><option value="">All categories</option>'+categories().map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>').join('')+'</select></label><label>RSVP<select name=answer><option value="">All</option><option>accepted</option><option>declined</option><option>pending</option></select></label><label>Guests<select name=visibility><option value="0">Active</option><option value="1">Archived</option></select></label></div>'+
    (editor()?'<details class=new><summary>Add guest</summary>'+edit({})+'</details>':'')+'<div id=results></div>'
   section.querySelector('[name=answer]').value=filter
   section.querySelector('[name=search]').value=search
   search=''
   filter=''
   const manage=editor()
   let visible=[]
   const selected=new Set()
   const tools=document.createElement('div')
   if(manage){
     tools.className='guest-tools'
     tools.innerHTML='<div class=commands><label><input type=checkbox data-all> <span></span></label>'+
       '<button type=button data-export>Export CSV</button><button type=button data-import>Import CSV</button></div>'+
       '<div class=selection hidden><strong></strong><button type=button data-category>Set category</button><button type=button data-archive>Archive</button><button type=button data-clear>Clear</button></div>'+
       '<div class=categoryEdit hidden>'+categoryPicker()+'<button data-set>Apply</button><button data-close>Cancel</button></div>'+
       '<details class=upload hidden><summary>Import guests</summary><p>Choose a UTF-8 CSV with up to 500 guests. Match by full name and email, including archived guests. Attendance and visibility are ignored. New guests start as pending.</p>'+
       '<div class=commands><button type=button data-template>Download template</button><input aria-label="Choose guest CSV" type=file accept=".csv,text/csv"></div>'+
       '<div role=status class=report></div><div class=sample></div><button data-apply disabled>Import guests</button><button data-cancel>Cancel</button></details>'
     section.querySelector('#results').before(tools)
   }
   const people=new Map(data.guests.map(g=>[g.house,g]))
   const value=k=>section.querySelector('[name='+k+']').value
   const control=attr=>tools.querySelector('[data-'+attr+']')
   const archived=()=>value('visibility')==='1'
   function updateSelection(){
     const count=selected.size
     tools.querySelector('.categoryEdit').hidden=true
     control('all').checked=!!count&&count===visible.length
     control('all').indeterminate=!!count&&count!==visible.length
     control('all').disabled=!visible.length
     control('archive').disabled=control('category').disabled=count>500
     control('all').nextElementSibling.textContent='Select all matches ('+visible.length+')'
     control('export').disabled=!visible.length
     control('export').textContent='Export CSV ('+(count||visible.length)+')'
     control('export').title=count?'Download only the selection':'Download every matching guest'
     const bar=tools.querySelector('.selection')
     bar.hidden=!count
     bar.querySelector('strong').textContent=count+' selected'+(count>500?' · Select up to 500 for edits':'')
     control('archive').textContent=archived()?'Restore':'Archive'
     control('category').hidden=archived()
   }
   function download(filename,rows){
     const a=document.createElement('a')
     a.href=URL.createObjectURL(new Blob([csv.encode(rows)],{type:'text/csv;charset=utf-8'}))
     a.download=filename+'.csv'
     a.click()
     setTimeout(()=>URL.revokeObjectURL(a.href),1000)
   }
   function wireTools(){
     const boxes=()=>section.querySelectorAll('[data-pick]')
     const choose=checked=>{
       selected.clear()
       if(checked)visible.forEach(h=>selected.add(h.id))
       boxes().forEach(box=>{box.checked=checked})
       updateSelection()
     }
     control('all').onchange=e=>choose(e.target.checked)
     control('clear').onclick=()=>choose(false)
     control('export').onclick=()=>{
       const guests=visible.filter(h=>!selected.size||selected.has(h.id))
       download('guests-'+(archived()?'archived':'active'),[[...csv.columns,'Attendance','Visibility'],...guests.map(h=>{
         const g=people.get(h.id)
         return [g.name,h.email,h.category,g.diet,g.answer,h.archived?'Archived':'Active']
       })])
     }
     const upload=tools.querySelector('.upload')
     const file=upload.querySelector('input')
     const report=upload.querySelector('.report')
     const sample=upload.querySelector('.sample')
     let ready=[]
     const clearPreview=()=>{
       ready=[]
       report.textContent=sample.textContent=''
       control('apply').disabled=true
     }
     control('template').onclick=()=>download('guest-template',[csv.columns])
     control('import').onclick=()=>{
       upload.hidden=false
       upload.open=true
       file.focus()
     }
     control('cancel').onclick=()=>{
       file.value=''
       clearPreview()
       upload.hidden=true
       control('import').focus()
     }
     file.onchange=async()=>{
       clearPreview()
       const current=file.files[0]
       file.disabled=true
       if(!current){file.disabled=false;return}
       try{
         if(current.size>700000)throw Error('Choose a CSV under 700 KB.')
         const text=new TextDecoder('utf-8',{fatal:true}).decode(await current.arrayBuffer())
         if(file.files[0]!==current)return
         const preview=csv.preview(text,data.houses.map(h=>({name:h.label,email:h.email})))
         const invalid=preview.filter(r=>r.problem)
         const skipped=preview.filter(r=>r.duplicate)
         ready=preview.filter(r=>!r.problem&&!r.duplicate).map(r=>r.guest)
         report.textContent=ready.length+' new · '+skipped.length+' duplicates skipped · '+invalid.length+' invalid'
         const ordered=[...invalid,...skipped,...preview.filter(r=>!r.problem&&!r.duplicate)]
         sample.innerHTML=ordered.map(r=>'<p><b>Row '+r.record+' · '+esc(r.problem||(r.duplicate?'Duplicate':'New'))+'</b><br>'+
           [r.guest.name,r.guest.email,r.guest.category,r.guest.diet].filter(Boolean).map(esc).join(' · ')+'</p>').join('')
         control('apply').textContent='Import '+ready.length+' guests'
         control('apply').disabled=!ready.length||!!invalid.length
         if(invalid.length)report.textContent+='. Correct the file and choose it again.'
       }catch(e){report.textContent=e instanceof TypeError?'Save your file as UTF-8 CSV.':e.message}finally{file.disabled=false}
     }
     async function perform(action,rows,category){
       const visibility=value('visibility')
       tools.inert=true
       try{
         const result=await api('bulk',{action,rows,category})
         message.textContent=(action==='import'?'Imported ':action==='archive'?'Archived ':action==='restore'?'Restored ':'Updated ')+result.count+(result.count===1?' guest.':' guests.')
         await show()
         if(page==='Guests'&&action!=='import'){
           const picker=section.querySelector('[name=visibility]')
           picker.value=visibility
           picker.dispatchEvent(new Event('input'))
         }
       }catch(e){message.textContent=e.message}
       finally{tools.inert=false}
     }
     control('apply').onclick=()=>{
       if(ready.length&&confirm('Add '+ready.length+' new guests? Existing guests keep their current details.'))perform('import',ready)
     }
     const targets=()=>visible.filter(h=>selected.has(h.id)).map(h=>({id:h.id,version:h.version}))
     const panel=tools.querySelector('.categoryEdit')
     const pickCategory=wireCategory(panel)
     const category=panel.querySelector('select')
     control('category').onclick=()=>{
       panel.hidden=false
       category.selectedIndex=0
       category.onchange()
       category.focus()
     }
     control('close').onclick=()=>{panel.hidden=true;control('category').focus()}
     panel.onkeydown=e=>{
       if(e.key==='Enter'){e.preventDefault();control('set').click()}
       if(e.key==='Escape')control('close').click()
     }
     control('set').onclick=()=>{
       const value=pickCategory()
       if(value!==null)perform('category',targets(),value)
     }
     control('archive').onclick=()=>{
       const action=archived()?'restore':'archive'
       if(confirm((archived()?'Restore ':'Archive ')+selected.size+' guests? Replies are preserved. Archived guests cannot respond until restored.'))perform(action,targets())
     }
   }
   if(manage){wireTools();const create=section.querySelector('[data-save]');create.readCategory=wireCategory(create)}
   let current=1,sort='label',ascending=true
   const pager=document.createElement('div')
   pager.className='paging'
   pager.innerHTML='<span role=status></span><label>Rows <select aria-label="Rows per page"><option>10</option><option>25</option><option>50</option></select></label><button data-prev>Previous</button><button data-next>Next</button>'
   const results=section.querySelector('#results')
   results.after(pager)
   const size=pager.querySelector('select')
   if(restore){
     size.value=restore.size
     sort=restore.sort
     ascending=restore.ascending
     for(const [key,v] of Object.entries(restore.filters)){
       const control=section.querySelector('[name='+key+']')
       control.value=v
       if(control.selectedIndex===-1)control.selectedIndex=0
     }
   }
   const prev=pager.querySelector('[data-prev]')
   const next=pager.querySelector('[data-next]')
   const collator=new Intl.Collator(undefined,{numeric:true,sensitivity:'base'})
   function draw(){
     current=Math.min(current,Math.max(1,Math.ceil(visible.length/Number(size.value))))
     const start=(current-1)*Number(size.value)
     const slice=visible.slice(start,start+Number(size.value))
     pager.querySelector('span').textContent=visible.length?(start+1)+'–'+(start+slice.length)+' of '+visible.length:'0 guests'
     prev.disabled=current===1
     next.disabled=start+slice.length>=visible.length
     results.innerHTML=slice.length?guestTable(slice,people,manage,selected,sort,ascending):'<p>No matching guests.</p>'
     results.querySelectorAll('[data-sort]').forEach(button=>button.onclick=()=>{
       ascending=button.dataset.sort!==sort||!ascending
       sort=button.dataset.sort
       current=1
       order()
       results.querySelector('[data-sort='+sort+']').focus()
     })
     results.querySelectorAll('[data-open]').forEach(button=>button.onclick=()=>{
       const filters=Object.fromEntries(['search','categoryFilter','visibility','answer'].map(k=>[k,value(k)]))
       manageGuest(visible.find(h=>h.id===button.dataset.open),button,{filters,sort,ascending,current,size:size.value})
     })
     results.querySelectorAll('[data-pick]').forEach(box=>box.onchange=()=>{
       if(box.checked)selected.add(box.dataset.pick)
       else selected.delete(box.dataset.pick)
       updateSelection()
     })
     if(manage)updateSelection()
   }
   function order(){
     const key=h=>sort==='answer'?people.get(h.id).answer:h[sort]
     visible.sort((a,b)=>(ascending?1:-1)*collator.compare(key(a),key(b))||collator.compare(a.label,b.label))
     draw()
   }
   prev.onclick=()=>{current--;draw()}
   next.onclick=()=>{current++;draw()}
   size.onchange=()=>{current=1;draw()}
   function render(){
     current=restore?.current||1
     restore=null
     selected.clear()
     visible=data.houses.filter(h=>String(h.archived)===value('visibility')&&
       [h.label,h.email,h.category].join(' ').toLowerCase().includes(value('search').trim().toLowerCase())&&
       (!value('categoryFilter')||categoryKey(h.category)===categoryKey(value('categoryFilter')))&&
       (!value('answer')||people.get(h.id)?.answer===value('answer')))
     order()
   }
   section.querySelectorAll('[name=search],[name=visibility],[name=answer],[name=categoryFilter]').forEach(el=>el.oninput=render)
   render()
 }
 async function run(fn){
   message.textContent=''
   try{await fn();await show()}catch(e){message.textContent=e.message}
 }
 const actions=e=>{
   if(e.target.closest('[data-person]'))search=e.target.closest('[data-person]').dataset.person
   if(e.target.closest('[data-filter]'))filter=e.target.closest('[data-filter]').dataset.filter

 }
 section.onsubmit=e=>{
   e.preventDefault()
   const f=e.target,id=f.dataset.save
   const modal=f.closest('dialog')
   const perform=modal?async fn=>{
     const error=modal.querySelector('[role=alert]')
     error.textContent=''
     const button=e.submitter||f.querySelector('button')
     if(button.disabled)return
     button.disabled=true
     try{
       await fn()
       modal.close()
       if(page!=='Guests')return
       data=await api('data')
       if(page!=='Guests')return
       directory(modal.view)
       const trigger=Array.from(section.querySelectorAll('[data-open]')).find(b=>b.dataset.open===(id||f.dataset.override))
       ;(trigger||section.querySelector('[name=search]'))?.focus({preventScroll:true})
     }catch(err){
       if(modal.open){error.textContent=err.message;error.scrollIntoView({block:'nearest'})}
       else message.textContent=err.message
     }finally{button.disabled=false}
   }:run
   if(f.dataset.override)return perform(async()=>{
     const {id,version}=data.houses.find(h=>h.id===f.dataset.override)
     const {note,...fields}=read(f)
     await api('override',{id,version,note,answers:Object.entries(fields).map(([id,answer])=>({id,answer}))})
     message.textContent='Response saved.'
   })
   const category=f.readCategory()
   if(category===null)return
   perform(async()=>{
     await api('save',{...read(f),category,id,version:data.houses.find(h=>h.id===id)?.version})
     message.textContent='Guest saved.'
   })
 }
 async function show(){
   section.querySelector('dialog[open]')?.close()
   if(location.hash==='#RSVPs')history.replaceState(null,'',location.pathname+'#Guests')
   page=pages.find(p=>encodeURIComponent(p)===location.hash.slice(1))||pages[0]
   document.querySelector('nav').innerHTML=pages.map((p,i)=>'<a '+(p===page?'aria-current="page"':'')+' href="#'+encodeURIComponent(p)+'"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"></path></svg>'+(p==='Guests'?'Guests &amp; RSVPs':p)+'</a>').join('')
   data=await api('data')
   section.onclick=actions
   document.querySelector('.top').innerHTML='<h2>'+(page==='Dashboard'?esc(data.title):page==='Guests'?'Guests &amp; RSVPs':page)+'</h2>'+badge(data.role)
   document.querySelector('[aria-current]').scrollIntoView({block:'nearest',inline:'nearest'})
   if(page==='Email'){
     mailbox()
     section.onclick=e=>{
       const {mail,retry}=e.target.dataset
       if(mail&&confirm('Queue for eligible guests?'))run(()=>api('mail',{template:mail,request:crypto.randomUUID()}))
       if(retry)run(()=>api('retry',{id:retry}))
     }
     return
   }
   if(page==='Unlisted RSVPs'){
     const reviews=await api('review')
     const active=data.houses.filter(h=>!h.archived)
     section.innerHTML='<p>Review each reply before counting it. Matching keeps the listed name and contact details.</p>'+
       (reviews.map(row=>'<article class="review"><div class=between><strong>'+esc(row.name)+'</strong>'+badge(row.answer)+'</div><p>'+esc(row.email||'No email supplied')+'</p><small>'+
       esc(new Date(row.received*1000).toLocaleString())+'</small></article>').join('')||'<p>No replies to review.</p>')
     if(!editor())return
     section.querySelectorAll('.review').forEach((card,i)=>{
       const row=reviews[i]
       card.insertAdjacentHTML('beforeend','<div class=reviewOptions><button type=button>Approve as new guest</button><label>Search existing guests<input type=search placeholder="Name or email"></label><label>Match to<select></select></label><button type=button>Match guest</button></div><p role=status></p>')
       const [add,match]=card.querySelectorAll('button')
       const normalizeName=value=>value.normalize('NFC').trim().replace(/\s+/gu,' ').toLowerCase()
       const duplicate=active.some(h=>normalizeName(h.label)===normalizeName(row.name))
       add.disabled=duplicate
       if(duplicate){
         add.textContent='Name already listed'
         add.title='Match the reply to a listed guest to avoid a duplicate.'
       }
       const search=card.querySelector('input'), select=card.querySelector('select')
       const note=card.querySelector('[role=status]')
       function options(){
         const term=search.value.trim().toLowerCase()
         select.replaceChildren(new Option('Choose a guest',''))
         for(const h of active){
           const label=[h.label,h.email,h.category,roster(h)[0].answer].filter(Boolean).join(' · ')
           if(label.toLowerCase().includes(term))select.add(new Option(label,h.id))
         }
         match.disabled=true
         note.textContent=select.length===1?'No matching guests.':''
       }
       search.oninput=options
       options()
       select.onchange=()=>{
         const h=active.find(item=>item.id===select.value)
         const conflict=h&&roster(h)[0].answer!=='pending'&&roster(h)[0].answer!==row.answer
         match.disabled=!h||conflict
         note.textContent=conflict?'This guest has a different reply. Review it in Guests & RSVPs first.':''
       }
       async function resolve(h){
         const prompt=h?'Apply '+row.answer+' from '+row.name+' to '+[h.label,h.email,h.category].filter(Boolean).join(' · ')+'?':'Add '+row.name+' as a new guest with RSVP '+row.answer+'?'
         if(!confirm(prompt))return
         add.disabled=match.disabled=true
         try{
           await api('review',{review:row,action:h?'match':'add',house:h?.id,version:h?.version})
           await show()
           message.textContent=(h?h.label:row.name)+' saved in Guests & RSVPs.'
         }catch(error){
           note.textContent=error.message
           add.disabled=duplicate
           match.disabled=!select.value
         }
       }
       add.onclick=()=>resolve()
       match.onclick=()=>resolve(active.find(h=>h.id===select.value))
     })
     return
   }
   if(page==='Guests')return directory()
   dashboard()
 }
 function refresh(){show().catch(()=>message.textContent='Unable to load. Refresh to sign in again.')}
 window.onhashchange=refresh
 refresh()
}
