import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},
isE=v=>v&&typeof v=='object'&&typeof v.e=='string',TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function parse(s,ns){const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},
prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)&31,+y.slice(1)]),a=p[0],b=p[1]||a,q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];ns.push(q);return p[1]?['g',...q]:['r',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];return['n',w]}
const y=cmp();i++;return y},
un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim(),
pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
let cmp=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);return cmp()}
const EP=Date.UTC(1899,11,30);function wb(text){const at=new Map(),ord=[];let m,u;
for(const line of text.split('\n')){if(!line)continue;const tb=line.indexOf('\t'),ref=line.slice(0,tb),c=ref.charCodeAt(0)&31,r=+ref.slice(1),s=line.slice(tb+1),f=s[0]==='=',x={ref,c,r,f,q:[]};
if(f){x.a=parse(s.slice(1),x.q);ord.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at.set(r*32+c,x)}
const fs=[...at.values()].filter(x=>x.f),dep=x=>fs.filter(g=>x.q.some(q=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])),
ci=new Set(fs.filter(x=>{const s=new Set([x]),st=dep(x);while(st.length){const w=st.pop();if(w===x)return 1;if(!s.has(w)){s.add(w);st.push(...dep(w))}}return 0})),fin=x=>isFinite(x)?x:U,
get=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return C;if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v}return x.v},
toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:V,toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)),
toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())[0]=='T'?true:u[0]=='F'?false:V,
rk=v=>+(typeof v=='string')+2*(typeof v=='boolean'),df=v=>typeof v=='number'?0:typeof v=='string'?'':false,
ord2=(a,b)=>{a=a??df(b);b=b??df(a);const x=rk(a),y=rk(b);if(x===1&&x===y){a=a.toLowerCase();b=b.toLowerCase()}return x!==y?x-y:(a>b)-(a<b)},
rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null,cells=(q,j)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(j||q[3]);c++)o.push(get(c,r));return o},
nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o},
look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord2(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},
wh=v=>isE(v)?v:Math.trunc(v),ar=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a),
vr=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1])||V;return isE(q)?q:[q,v]},
gp=(a,f)=>{const x=nums(a);return isE(x)?x:f(x)},
side=(a,l)=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?wh(toN(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)},
part=(a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(n*864e5+EP);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
F={SUM:a=>gp(a,x=>fin(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>gp(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>gp(a,x=>x.length?Math.min(...x):0),MAX:a=>gp(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(typeof v=='number')n++;continue}
const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!isE(toN(v)))n++}return n},
IF:ar(a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:ar(a=>{const z=vr(a);if(isE(z))return z;const[q,v]=z,col=wh(toN(ev(a[2])));if(isE(col))return col;const ap=a.length===4?toB(ev(a[3])):true;if(isE(ap))return ap;
if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=look(v,cells(q,q[1]),ap?1:0);
if(k<0)return A;return get(q[1]+col-1,q[2]+k)},3,4),
INDEX:ar(a=>{const q=rc(a[0])||V;if(isE(q))return q;let row=wh(toN(ev(a[1])));if(isE(row))return row;let col=1;if(a.length===3){col=wh(toN(ev(a[2])));if(isE(col))return col}
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}
if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return get(q[1]+col-1,q[2]+row-1)},2,3),
MATCH:ar(a=>{const z=vr(a);if(isE(z))return z;const[q,v]=z;let t=1;if(a.length===3){t=wh(toN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A;
const k=look(v,cells(q),t);return k<0?A:k+1},2,3),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:ar(a=>side(a,1),1,2),RIGHT:ar(a=>side(a,0),1,2),
LEN:ar(a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length},1,1),
DATE:ar(a=>{const p=a.map(x=>wh(toN(ev(x))));for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:U},3,3),
YEAR:ar(a=>part(a,0),1,1),MONTH:ar(a=>part(a,1),1,1),
DAY:ar(a=>part(a,2),1,1)},
ev=n=>{const k=n[0];if(k=='l')return n[1];if(k=='r')return get(n[1],n[2]);if(k=='g')return V;if(k=='n')return M;if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=toN(ev(n[2]));return isE(x)?x:-x||0}if(k=='p'){const x=toN(ev(n[1]));return isE(x)?x:x/100}if(k=='f'){const f=F[n[1]];return f?f(n[2]):M}
const a=ev(n[2]),b=ev(n[3]),o=n[1];if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if(o>='<'&&o!='^'){if(isE(a))return a;if(isE(b))return b;const c=ord2(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);if(o=='/')return y?fin(x/y):D;if(!x&&!y)return U;if(!x&&y<0)return D;
const p=Math.pow(x,y);return isNaN(p)?U:fin(p)},
fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);return ord.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
