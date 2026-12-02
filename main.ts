import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},fl=Math.floor;
const isE=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function parse(s,ns){const t=[];let m,i=0;TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);
const a=p[0],b=p[1]||a,q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
ns.push(q);return p[1]?['g',...q]:['r',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
if(w=='TRUE')return['l',true];if(w=='FALSE')return['l',false];return['n',w]}
const e=cmp();i++;return e};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:prim();
const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const EP=Date.UTC(1899,11,30);
function wb(text){
const at=new Map(),ord=[];
for(const line of text.split('\n')){if(!line)continue;
const tb=line.indexOf('\t'),ref=line.slice(0,tb),c=ref.charCodeAt(0)-64,r=+ref.slice(1),s=line.slice(tb+1),f=s[0]==='=';
const x={ref,c,r,f,a:null,v:undefined,q:null};
if(f){x.a=parse(s.slice(1),x.q=[]);ord.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
at.set(r*32+c,x)}
const fs=[...at.values()].filter(x=>x.f),dep=new Map();
for(const x of fs){const s=new Set();
for(const q of x.q)for(const g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);
dep.set(x,[...s])}
const ci=new Set();
for(const x of fs){const seen=new Set(),st=[...dep.get(x)];let h=0;
while(st.length){const w=st.pop();if(w===x){h=1;break}if(seen.has(w))continue;seen.add(w);
for(const y of dep.get(w))st.push(y)}
if(h)ci.add(x)}
const fin=x=>Number.isFinite(x)?x:U;
const get=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;
if(ci.has(x))return C;
if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v===undefined?V:v}return x.v};
const toN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;
if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?(m[2]?+m[1]/100:+m[1]):V};
const toT=v=>{if(typeof v=='string')return v;if(v===null)return'';if(isE(v))return v;
if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))};
const toB=v=>{if(typeof v=='boolean')return v;if(isE(v))return v;if(v===null)return false;
if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord2=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
return Number(a)<Number(b)?-1:Number(a)>Number(b)?1:0};
const same=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);
if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=toN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const sm=a=>{const x=nums(a);if(isE(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(!same(x,v))continue;const o=ord2(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>isE(v)?v:Math.trunc(v);
const ext=(a,h)=>{const x=nums(a);if(isE(x))return x;let m=x.length?x[0]:0;
for(const v of x)if(h?v>m:v<m)m=v;return m};
function side(a,l){if(a.length<1||a.length>2)return V;
const t=toT(ev(a[0]));if(isE(t))return t;
const n=a.length===2?wh(toN(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(a.length!==1)return V;
let n=toN(ev(a[0]));if(isE(n))return n;n=fl(n);
if(n<61||n>2958465)return U;const d=new Date(n*864e5+EP);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const F={
SUM:a=>{const y=sm(a);return isE(y)?y:fin(y[0])},
AVERAGE:a=>{const y=sm(a);return isE(y)?y:y[1]?fin(y[0]/y[1]):D},
MIN:a=>ext(a,0),MAX:a=>ext(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q){for(const v of cells(q))if(typeof v=='number')n++;continue}
const v=ev(x);if(typeof v=='number')n++;
else if(typeof v=='boolean'||(typeof v=='string'&&!isE(toN(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;
const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;
const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;
const col=wh(toN(ev(a[2])));if(isE(col))return col;
const ap=a.length===4?toB(ev(a[3])):true;if(isE(ap))return ap;
if(col<1)return V;if(col>q[3]-q[1]+1)return R;
const k=look(v,cells(['g',q[1],q[2],q[1],q[4]]),ap?1:0);
if(k<0)return A;return get(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;
const q=rc(a[0]);if(!q)return V;
let row=wh(toN(ev(a[1])));if(isE(row))return row;let col=1;
if(a.length===3){col=wh(toN(ev(a[2])));if(isE(col))return col}
else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}
if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;
return get(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;
const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;let t=1;
if(a.length===3){t=wh(toN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return A;
const k=look(v,cells(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);
for(const v of q?cells(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)return V;
const t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=[];
for(const x of a){const v=wh(toN(ev(x)));if(isE(v))return v;p.push(v)}
if(p[0]<1900||p[0]>9999)return U;
const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='r')return get(n[1],n[2]);
if(k=='g')return V;
if(k=='n')return M;
if(k=='u'){if(n[1]=='+')return ev(n[2]);const x=toN(ev(n[2]));return isE(x)?x:x===0?0:-x}
if(k=='p'){const x=toN(ev(n[1]));return isE(x)?x:x/100}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):M}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
if(o>='<'&&o!='^'){if(isE(a))return a;if(isE(b))return b;
const c=ord2(a,b);
return o=='='?c===0:o=='<>'?c!==0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y?fin(x/y):D;
if(!x&&!y)return U;if(!x&&y<0)return D;
const p=Math.pow(x,y);return Number.isNaN(p)?U:fin(p)}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return ord.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'values.txt'),wb(readFileSync(join(I,id,'workbook.txt'),'utf8')))}
