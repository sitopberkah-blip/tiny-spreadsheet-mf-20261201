import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},isE=v=>v?.e,TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|[<>]=|[-+*/^&=<>%(),]))/g,NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function parse(s,ns){const t=[...s.matchAll(TK)];let i=0;
const op=v=>t[i]?.[5]===v,P={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1},ex=p=>{let a=pc();while(t[i]&&P[t[i][5]]>=p){const o=t[i++][5];a=['b',o,a,ex(P[o]+1)]}return a},
prim=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const p=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)&31,+y.slice(1)]),a=p[0],b=p[1]||a,q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];ns.push(q);return p[1]?['g',...q]:['r',...a]}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['f',w,a]}
if(w=='TRUE'||w=='FALSE')return['l',w[0]=='T'];return['n',w]}
return[ex(0),i++][0]},
pc=()=>{let a=op('-')|op('+')?['u',t[i++][5],pc()]:prim();for(;op('%');i++)a=['p',a];return a};
return ex(0)}
const EP=Date.UTC(1899,11,30),wb=text=>{const at=[];let m;
for(const L of text.split('\n'))if(L){const j=L.indexOf('\t'),ref=L.slice(0,j),c=ref.charCodeAt(0)&31,r=+ref.slice(1),s=L.slice(j+1),f=s[0]=='=',x={ref,c,r,f,q:[]};if(f)x.a=parse(s.slice(1),x.q);else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;at[r*32+c]=x}
const fs=at.filter(x=>x&&x.f),vis=new Set,sl=new Set(fs.filter(x=>x.q.some(q=>x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3]))),
get=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(sl.has(x))return C;if(!x.f|x.v!=void 0)return x.v;if(vis.has(x))return C;vis.add(x);try{x.v=ev(x.a)??0}catch(e){x.v=e}vis.delete(x);return x.v},
fin=x=>isFinite(x)?x:U,T=v=>{if(isE(v))throw v;return v},
toN=v=>typeof v=='number'?v:v==null?0:isE(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?+m[1]/(m[2]?100:1):V,
toT=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15),
toB=v=>typeof v=='boolean'?v:isE(v)?v:v==null?0:typeof v=='number'?v!=0:/^true$/i.test(v)?1:/^false$/i.test(v)?0:V,
rk=v=>+(typeof v=='string')+2*(typeof v=='boolean'),df=v=>typeof v=='number'?0:typeof v=='string'?'':false,
ord2=(a,b)=>{a??=df(b);b??=df(a);const x=rk(a)-rk(b);if(x)return x;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)},
rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null,cells=(q,j)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=(j||q[3]);c++)o.push(get(c,r));return o},
nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){T(v);typeof v=='number'&&o.push(v)}}else o.push(T(toN(ev(n))))}return o},
look=(v,l,t)=>{let g=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null|isE(x)|rk(x)!=rk(v))continue;const o=ord2(x,v);if(!t&&!o)return k;if(t&&(t<0?o>=0:o<=0))g=k;else if(t)break}return g},
wh=v=>isE(v)?v:Math.trunc(v),N=a=>wh(toN(ev(a))),ar=(g,l,h)=>a=>a.length<l|a.length>h?V:g(a),
vr=a=>{const v=T(ev(a[0]));if(v==null)return A;const q=T(rc(a[1])||V);return[q,v]},
gp=(a,g)=>g(nums(a)),S=x=>x.reduce((s,v)=>s+v,0),
side=(a,l)=>{const t=T(toT(ev(a[0])));const n=T(a[1]?N(a[1]):1);if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):''},
part=(a,k)=>{let n=T(toN(ev(a[0])));n|=0;if(n<61|n>2958465)return U;const d=new Date(n*864e5+EP);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
F={SUM:a=>gp(a,x=>fin(S(x))),AVERAGE:a=>gp(a,x=>x.length?fin(S(x)/x.length):D),MIN:a=>gp(a,x=>x.length?Math.min(...x):0),MAX:a=>gp(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))typeof v=='number'&&n++;continue}let v;try{v=ev(x)}catch(e){continue}if(typeof v=='number'|typeof v=='boolean')n++;else if(typeof v=='string'&&NT.test(v))n++}return n},IF:ar(a=>{const c=T(toB(ev(a[0])));return c?ev(a[1]):a[2]?ev(a[2]):false},2,3),VLOOKUP:ar(a=>{const[q,v]=T(vr(a)),col=T(N(a[2])),ap=a[3]?T(toB(ev(a[3]))):true;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=look(v,cells(q,q[1]),ap?1:0);if(k<0)return A;return get(q[1]+col-1,q[2]+k)},3,4),INDEX:ar(a=>{const q=T(rc(a[0])||V);let row=T(N(a[1])),col=1;if(a[2])col=T(N(a[2]));else if(q[2]==q[4]&&q[3]>q[1]){col=row;row=1}if(row<1|col<1)return V;if(row>q[4]-q[2]+1|col>q[3]-q[1]+1)return R;return get(q[1]+col-1,q[2]+row-1)},2,3),MATCH:ar(a=>{const[q,v]=T(vr(a));let t=T(a[2]?N(a[2]):1);t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=look(v,cells(q),t);return k<0?A:k+1},2,3),CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)])s+=T(toT(v))}return s},LEFT:ar(a=>side(a,1),1,2),RIGHT:ar(a=>side(a,0),1,2),LEN:ar(a=>T(toT(ev(a[0]))).length,1,1),DATE:ar(a=>{const p=a.map(x=>T(N(x)));if(p[0]<1900|p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s>=61&&s<=2958465?s:U},3,3),YEAR:ar(a=>part(a,0),1,1),MONTH:ar(a=>part(a,1),1,1),DAY:ar(a=>part(a,2),1,1)},
ev=n=>{const k=n[0],x=n[1];if(k=='l')return x;if(k=='r')return get(x,n[2]);if(k=='g')return V;if(k=='n')return M;if(k=='u')return x=='+'?ev(n[2]):-T(toN(ev(n[2])))||0;if(k=='p')return T(toN(ev(x)))/100;if(k=='f'){const g=F[x];return g?g(n[2]):M}
const a=ev(n[2]),b=ev(n[3]),o=x;if(o=='&')return T(toT(a))+T(toT(b));
if(o>='<'&&o!='^'){T(a);T(b);const c=ord2(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const y=T(toN(a)),z=T(toN(b));if(o=='+')return fin(y+z);if(o=='-')return fin(y-z);if(o=='*')return fin(y*z);if(o=='/')return z?fin(y/z):D;if(!y)return z<0?D:z?0:U;return fin(y**z)},
fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;return fs.map(x=>x.ref+'\t'+fmt(get(x.c,x.r))+'\n').join('')};
for(const id of f.readdirSync(I).sort())f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
