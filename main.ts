import{mkdirSync as K,readdirSync as D,readFileSync as R,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const V={e:'#VALUE!'},J={e:'#DIV/0!'},U={e:'#NUM!'},A={e:'#N/A'},Y={e:'#REF!'},M={e:'#NAME?'},C={e:'#CIRC!'};
const isE=v=>v&&v.e;
const th=v=>{throw v};
const fin=x=>isFinite(x)?x:th(U);
const H=(a,i)=>Math.trunc(N(ev(a[i])));const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let S,G,q,u,Fs;
const N=v=>typeof v=='number'?v:v==null?0:isE(v)?th(v):typeof v=='boolean'?+v:(q=NT.exec(v))?+q[1]/(q[2]?100:1):th(V);
const T=v=>typeof v=='string'?v:v==null?'':isE(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:isE(v)?th(v):v==null?false:typeof v=='number'?v!=0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:th(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,o)=>v==null?typeof o=='number'?0:typeof o=='string'?'':false:v;
const cmp=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||isE(x)||rk(x)!=r)continue;const o=cmp(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};

const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt()-64,+s.slice(1)];
const tok=s=>{const t=[];while(q=TOK.exec(s))t.push(q);return t};
const ps=s=>{const ts=tok(s);let i=0;
const is=v=>ts[i]?.[5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5])){const o=ts[i++][5];a=['b',o,a,nx()]}return a};
const pr=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':').map(cc),a=p[0],b=p[1]||a;return p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1],a[0],a[1]]}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(is('(')){i++;const a=[];while(!is(')')){a.push(cm());is(',')&&i++}i++;return['f',w,a]}return['l',({TRUE:true,FALSE:false})[w]??M]}
const e=cm();i++;return e};
const un=()=>is('-')||is('+')?['n',ts[i++][5],un()]:pr();
const pc=()=>{let a=un();while(is('%')){i++;a=['p',0,a]}return a};
let cm=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cm=bin(cm,o);
return cm()};
const dp=(n,o)=>{const k=n[0];if(k=='r'||k=='g'){for(const h of Fs)if(h.c>=n[1]&&h.c<=n[3]&&h.r>=n[2]&&h.r<=n[4])o.add(h.k)}else if(k=='f'){for(const a of n[2])dp(a,o)}else if(k=='b'){dp(n[2],o);dp(n[3],o)}else if(n[2])dp(n[2],o)};
const rc=n=>'gr'.includes(n[0])?[n[1],n[2],n[3],n[4]]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const val=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.a||x.v!==undefined)return x.v;if(G.has(x.k))return C;try{return x.v=ev(x.a)??0}catch(e){return x.v=e}};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){if(isE(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(N(ev(n)))}return o};
const side=(a,l)=>{if(a.length-1>>1)return V;const t=T(ev(a[0])),n=a.length==2?H(a,1):1;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(a.length-1)return V;let n=Math.trunc(N(ev(a[0])));if(n<61||n>2958465)return U;const d=new Date(864e5*n-22091616e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const gs=a=>{const x=nums(a);return[x.reduce((s,v)=>s+v,0),x.length]};
const mm=(a,h)=>{const x=nums(a);return x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x.length?x[0]:0)};
const F={
SUM:a=>fin(gs(a)[0]),
AVERAGE:a=>{const g=gs(a);return g[1]?fin(g[0]/g[1]):J},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(typeof v=='number')n++}else{let v;try{v=ev(x)}catch{continue}if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}}return n},
IF:a=>{if(a.length-2>>1)return V;const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length-3>>1)return V;const v=ev(a[0]);if(isE(v))throw v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=H(a,2),p=a.length==4?B(ev(a[3])):true;if(c<1)return V;if(c>q[2]-q[0]+1)return Y;const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length-2>>1)return V;const q=rc(a[0]);if(!q)return V;let r=H(a,1),c=1;if(a.length==3)c=H(a,2);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Y;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length-2>>1)return V;const v=ev(a[0]);if(isE(v))throw v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3)t=Math.sign(H(a,2));if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,cells(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cells(q):[ev(n)])s+=T(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length-1)return V;return T(ev(a[0])).length},
DATE:a=>{if(a.length-3)return V;const p=a.map((_,i)=>H(a,i));if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])+22091616e5)/864e5;return s<61||s>2958465?U:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='r')return val(n[1],n[2]);
if(k=='g')return V;
if(k=='n'){const v=ev(n[2]);return n[1]=='+'?v:(q=N(v),-q||0)}
if(k=='p')return(q=N(ev(n[2])),q/100);
if(k=='f')return F[n[1]]?F[n[1]](n[2]):M;
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o=='&')return T(a)+T(b);
if('=<>'.includes(o[0])){if(isE(a))throw a;if(isE(b))throw b;const c=cmp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a),y=N(b),p=o=='^'?Math.pow(x,y):0;
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?y==0?th(J):fin(x/y):x==0&&y==0?U:x==0&&y<0?th(J):fin(p)}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v==null?'0':''+(v||0);
const wb=t=>{S=new Map();const ord=[];Fs=[];
for(const line of t.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=cc(ref),x={c,r,k:r*32+c};if(s[0]=='='){x.a=ps(s.slice(1));ord.push([ref,c,r]);Fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;S.set(x.k,x)}
const dep=new Map();
for(const f of Fs){const o=new Set();dp(f.a,o);dep.set(f.k,[...o])}
G=new Set();
for(const f of Fs){const s=new Set(dep.get(f.k));s.forEach(x=>dep.get(x).forEach(y=>s.add(y)));if(s.has(f.k))G.add(f.k)}
return ord.map(a=>a[0]+'\t'+fmt(val(a[1],a[2]))+'\n').join('')};
for(const id of D(I).sort()){K(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')))}
