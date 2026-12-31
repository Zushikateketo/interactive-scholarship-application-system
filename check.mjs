// Checks the scholarship list before it goes live: node check.mjs
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const {Q,GROUPS,FIELDS,LIST,MORE,UPDATED,WIN}=new Function(read('data.js')+read('more.js')+';return{Q,GROUPS,FIELDS,LIST,MORE,UPDATED,WIN}')();
const bad=[],ids=new Set(),names=new Set(),keys=new Set([...Object.keys(Q),...Object.values(GROUPS).flatMap(g=>Object.keys(g[2]))]);
const STATES='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const date=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&!isNaN(new Date(d+'T12:00Z'))&&new Date(d+'T12:00Z').toISOString().startsWith(d);
const win=(id,w)=>{if(!/^(m|[1-9]\d*)?$/.test(w||''))bad.push(id+': bad winners')};
const both=(id,n,url)=>{if(!/^[a-z0-9-]+$/.test(id))bad.push(id+': bad id');if(ids.has(id))bad.push(id+': id used twice');ids.add(id);const k=n.toLowerCase().replace(/[^a-z0-9]/g,'');if(names.has(k))bad.push(id+': name used twice');names.add(k);if(!/^https:\/\/[^\s"<>]+$/.test(url))bad.push(id+': bad link')};
for(const s of LIST){both(s.id,s.n,s.url);for(const k of[...(s.req||[]),...(s.any||[])])if(!keys.has(k))bad.push(s.id+': unknown rule '+k)}
for(const l of MORE){const c=l.split('|'),[id,w,n,by,amt,e,r,url,need,note]=c;
 if(c.length<10||c.length>13){bad.push(id+': '+c.length+' columns');continue}
 both(id,n,url);win(id,c[12]);if(!w||!n||!by||!amt)bad.push(id+': missing text');if(!'123'.includes(e)||!e)bad.push(id+': effort');
 if(/^\d{4}/.test(w)&&!date(w.replace('!','')))bad.push(id+': bad date');if(/^\d\d\+?$/.test(w)&&(+w.slice(0,2)<1||+w.slice(0,2)>12))bad.push(id+': bad month');
 if(!/^([ATERFSPWJVIHMNOD]\d?)+$/.test(need))bad.push(id+': bad needs');if(c[11]&&!date(c[11]))bad.push(id+': bad added date');
 for(const x of r.split(' ').filter(Boolean)){if(['cit','col','upper'].includes(x))continue;if(/^[gG][0-4]\.\d+$/.test(x))continue;if(x.startsWith('s:')){if(x.slice(2).split(',').some(k=>!STATES.includes(k)))bad.push(id+': state')}else if(x.startsWith('c:')){if(!STATES.includes(x.slice(2)))bad.push(id+': college state')}else if(x.startsWith('f:')){if(x.slice(2).split('/').some(k=>!FIELDS[k]))bad.push(id+': field')}else if(x.split('/').some(k=>!keys.has(k)))bad.push(id+': unknown rule '+x)}}
for(const id in WIN){win(id,WIN[id]);if(!LIST.some(s=>s.id===id))bad.push(id+': in WIN but not in LIST')}
if(!date(UPDATED))bad.push('UPDATED is not a date');
console.log(bad.length?bad.join('\n'):`OK: ${LIST.length+MORE.length} scholarships (${MORE.length} in more.js)`);process.exit(bad.length?1:0);
