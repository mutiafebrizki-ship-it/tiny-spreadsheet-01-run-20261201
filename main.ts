import f from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',A=E.MAKEFUN_OUTPUT_DIR||'/output';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],e=i=>({e:EC[i]}),K=v=>v&&v.e,fn=x=>x*0===0?x:e(5),T=v=>K(v)?v:Math.trunc(v);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*(%?)\s*$/;
const N=v=>{if(K(v))return v;if(v===null)return 0;if(typeof v!='string')return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):e(1)};
const X=v=>{if(K(v))return v;if(v===null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const L=v=>{if(K(v))return v;if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?1:u=='FALSE'?0:e(1)};
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const D=(v,t)=>v??(typeof t=='number'?0:typeof t=='string'?'':false);
const O=(a,b)=>{a=D(a,b);b=D(b,a);const x=R(a),y=R(b);if(x!==y)return x-y;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a-b};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const RR=/\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![\w.(])/g;
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const PR='112233445';
function B(o,a,b){
if(o==='&'){const s=X(a);if(K(s))return s;const t=X(b);return K(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(K(a))return a;if(K(b))return b;const r=O(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=N(a);if(K(x))return x;const y=N(b);if(K(y))return y;
if(o==='+')return fn(x+y);if(o==='-')return fn(x-y);if(o==='*')return fn(x*y);
if(o==='/')return!y?e(0):fn(x/y);
if(!x&&!y)return e(5);if(!x&&y<0)return e(0);
const p=Math.pow(x,y);return Number.isNaN(p)?e(5):fn(p)}
function V(text){
const C=[],M=new Map();
for(const ln of text.split('\n')){const t=ln.indexOf('\t');if(t<0)continue;
const c=ln.charCodeAt(0)-64,r=+ln.slice(1,t),s=ln.slice(t+1),f=s[0]==='=';
const z={c,r,f,s,R:ln.slice(0,t),v:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s};M.set(r*32+c,z);C.push(z)}
const F=C.filter(x=>x.f),Z=new Map();
for(const x of F){const o=new Set();
for(const m of x.s.slice(1).matchAll(RR)){const p=m[0].replaceAll('$','').split(':');
if(p.length===1){const a=Y(p[0]),g=M.get(a[1]*32+a[0]);if(g&&g.f)o.add(g)}
else{const a=Y(p[0]),b=Y(p[1]);for(const g of F)if(g.c>=Math.min(a[0],b[0])&&g.c<=Math.max(a[0],b[0])&&g.r>=Math.min(a[1],b[1])&&g.r<=Math.max(a[1],b[1]))o.add(g)}}
Z.set(x,[...o])}
const H=new Set();
const R2=(v,S,X)=>{for(const w of Z.get(v))if(w===X||!S.has(w)&&R2(w,S.add(w),X))return 1;return 0};
for(const x of F)if(R2(x,new Set([x]),x))H.add(x);
const V0=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(H.has(x))return e(6);if(x.v===undefined){let v;try{v=P(x.s.slice(1))}catch{v=e(1)}x.v=v===null?0:v}return x.v};
const C2=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V0(c,r));return o};
const sm=x=>x.reduce((s,v)=>s+v,0);
const N2=a=>{const o=[];for(const t of a){const q=t[1];if(q){for(const v of C2(q)){if(K(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(t[0]);if(K(v))return v;o.push(v)}}return o};
const J=(v,L,t)=>{let f=-1,k=-1;for(const x of L){k++;if(x===null||K(x)||R(x)!==R(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const S2=(a,l)=>{const t=X(a[0][0]);if(K(t))return t;const n=a.length===2?T(N(a[1][0])):1;if(K(n))return n;if(n<0)return e(1);return t.slice(l?0:t.length-n,l?n:undefined)};
const P2=(a,k)=>{let n=N(a[0][0]);if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e(5);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const w=(f,l,h)=>a=>a.length<l||a.length>h?e(1):f(a);
const G=(a,g)=>{const x=N2(a);return K(x)?x:g(x)};
const FN={
SUM:a=>G(a,x=>fn(sm(x))),
AVERAGE:a=>G(a,x=>x.length?fn(sm(x)/x.length):e(0)),
MIN:a=>G(a,x=>x.length?x.reduce((m,v)=>v<m?v:m,1/0):0),
MAX:a=>G(a,x=>x.length?x.reduce((m,v)=>v>m?v:m,-1/0):0),
COUNT:a=>{let n=0;for(const t of a){const q=t[1];if(q){for(const v of C2(q))if(typeof v==='number')n++}else{const v=t[0];if(v!==null&&!K(N(v)))n++}}return n},
IF:w(a=>{const c=L(a[0][0]);if(K(c))return c;return c?a[1][0]:a.length===3?a[2][0]:false},2,3),
VLOOKUP:w(a=>{const v=a[0][0];if(K(v))return v;if(v===null)return e(4);const q=a[1][1];if(!q)return e(1);const c=T(N(a[2][0]));if(K(c))return c;const p=a.length===4?L(a[3][0]):true;if(K(p))return p;if(c<1)return e(1);if(c>q[2]-q[0]+1)return e(2);const k=J(v,C2([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?e(4):V0(q[0]+c-1,q[1]+k)},3,4),
INDEX:w(a=>{const q=a[0][1];if(!q)return e(1);let r=T(N(a[1][0]));if(K(r))return r;let c=1;if(a.length===3){c=T(N(a[2][0]));if(K(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}return r<1||c<1?e(1):r>q[3]-q[1]+1||c>q[2]-q[0]+1?e(2):V0(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:w(a=>{const v=a[0][0];if(K(v))return v;if(v===null)return e(4);const q=a[1][1];if(!q)return e(1);let t=1;if(a.length===3){t=T(N(a[2][0]));if(K(t))return t;t=Math.sign(t)}const k=q[1]!==q[3]&&q[0]!==q[2]?-1:J(v,C2(q),t);return k<0?e(4):k+1},2,3),
CONCAT:a=>{let s='';for(const t of a){const q=t[1];for(const v of q?C2(q):[t[0]]){const u=X(v);if(K(u))return u;s+=u}}return s},
LEFT:w(a=>S2(a,1),1,2),RIGHT:w(a=>S2(a,0),1,2),
LEN:w(a=>{const t=X(a[0][0]);return K(t)?t:t.length},1,1),
DATE:w(a=>{const p=[];for(const t of a){const v=T(N(t[0]));if(K(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return e(5);const s=Math.round(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;return s<61||s>2958465?e(5):s},3,3),
YEAR:w(a=>P2(a,0),1,1),MONTH:w(a=>P2(a,1),1,1),DAY:w(a=>P2(a,2),1,1)};
function P(s){const W=[];let m,a=0;while(a<s.length){TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;W.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}
let i=0,Q;const j=v=>W[i]&&W[i][0]===4&&W[i][1]===v,q=v=>{if(!j(v))throw 0;i++};
const E=n=>{let a=U();for(;;){const t=W[i];if(!t||t[0]^4)break;const o=t[1],p=+PR['=<>&+-*/^'.indexOf(o[0])];if(!(p>=n))break;i++;a=B(o,a,E(p+1))}return a};
const U=()=>{if(j('-')||j('+')){const s=W[i++][1],v=U();if(s==='+')return v;const x=N(v);return K(x)?x:-x}let a=R0();while(j('%')){i++;const x=N(a);a=K(x)?x:x/100}return a};
const k=()=>{const s=i;return[E(1),s+1===i&&W[s][0]===2?Q:null]};
const R0=()=>{const t=W[i++];if(!t)throw 0;if(t[0]<2)return t[1];
if(t[0]===2){const p=t[1].split(':'),a=Y(p[0]);if(p.length===1)return Q=[a[0],a[1],a[0],a[1]],V0(a[0],a[1]);const c=Y(p[1]);return Q=[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],e(1)}
if(t[0]===3){if(j('(')){i++;const y=[];if(!j(')')){y.push(k());while(j(',')){i++;y.push(k())}}q(')');const f=FN[t[1]];return f?f(y):e(3)}if(t[1]==='TRUE')return true;if(t[1]==='FALSE')return false;return e(3)}
if(t[1]==='('){const u=E(1);q(')');return u}throw 0};
const t=E(1);if(W[i])throw 0;return t}
return F.map(x=>{const v=V0(x.c,x.r);return x.R+'\t'+(K(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v??0)+'\n'}).join('')}
for(const id of f.readdirSync(I)){let w;try{w=f.readFileSync(I+'/'+id+'/workbook.txt','utf8')}catch{continue}
f.mkdirSync(A+'/'+id,{recursive:true});f.writeFileSync(A+'/'+id+'/values.txt',V(w))}
