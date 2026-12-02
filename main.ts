import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const v=process.env,I=v.MAKEFUN_INPUT_DIR||'/input',O=v.MAKEFUN_OUTPUT_DIR||'/output'
const E=i=>({e:'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[i]}),X=v=>v?.e,J=x=>isFinite(x)?x:E(5)
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],NR=/^\s*([+-]?[\d.]+[eE]?[+-]?\d*)\s*(%?)\s*$/
const DS=(y,m,d)=>Date.UTC(y,m,d)/864e5+25569,PR=o=>+'111233445'['=<>&+-*/^'.indexOf(o[0])]
function P(s){const t=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m)
const o=v=>t[i]?.[5]===v
function z(d){let a
if(o('-')||o('+'))a=['n',t[i++][5],z(6)]
else if(o('(')){i++;a=z(0);i++}
else{const g=t[i++]
if(g[1])a=['l',+g[1]];else if(g[2])a=['l',g[2].slice(1,-1).replace(/""/g,'"')]
else if(g[3]){const[p,q=p]=g[3].replace(/\$/g,'').split(':').map(at);a=['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
else{const w=g[4].toUpperCase();if(o('(')){const h=[];for(i++;!o(')');o(',')&&i++)h.push(z(0));i++;a=['f',w,h]}else a=w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w]}}
while(o('%')){i++;a=['p',0,a]}
while(t[i]&&t[i][5]&&PR(t[i][5])>d){const p=t[i++][5];a=['b',p,a,z(PR(p))]}return a}
return z(0)}
function W(t){const M=[],D=[]
for(const l of t.split('\n')){if(!l)continue;const[rf,s]=l.split('\t'),[c,r]=at(rf),x={c,r};if(s[0]=='=')x.a=P(s.slice(1)),D.push([rf,c,r]);else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x}
const F=M.filter(x=>x&&x.a)
const nm=f=>{const o=[],w=n=>{if(n[0]=='g')o.push(n[1]);else if(n[0]=='f')n[2].forEach(w);else if(n[0]!='l'&&n[0]!='m')for(const c of n.slice(2))w(c)};w(f.a);return F.filter(g=>o.some(r=>g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3]))}
const C=new Set()
for(const f of F){const s=new Set([f]),k=nm(f);while(k.length){const g=k.pop();if(g===f){C.add(f);break}if(!s.has(g)){s.add(g);k.push(...nm(g))}}}
const V=(c,R)=>{const x=M[R*32+c];if(!x)return null;if(!x.a)return x.v;if(C.has(x))return E(6);if(x.v===undefined&&(x.v=Y(x.a))===null)x.v=0;return x.v}
const N=v=>{if(v===+v)return v;if(v==null)return 0;if(X(v))return v;if(v===!!v)return v?1:0;const m=NR.exec(v);if(!m)return E(1);const n=+m[1];return n!==n?E(1):m[2]?n/100:n}
const S=v=>v===v+''?v:v==null?'':X(v)?v:v===!!v?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15))
const B=v=>v===!!v?v:X(v)?v:v==null?false:v===+v?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E(1)
const R=v=>v===+v?0:v===v+''?1:2
const bl=(v,w)=>v==null?(w===+w?0:w===w+''?'':false):v
const O=(a,b)=>{a=bl(a,b);b=bl(b,a)
const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0}
const Q=n=>n[0]=='g'?n[1]:null
const A=q=>{const o=[];for(let R=q[1];R<=q[3];R++)for(let c=q[0];c<=q[2];c++)o.push(V(c,R));return o}
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||R(x)!==R(v))continue;const o=O(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const H=v=>X(v)?v:Math.trunc(v),w=(a,i)=>H(N(Y(a[i])))
const pt=(a,k)=>{const n=w(a,0);if(X(n))return n;if(n<61||n>2958465)return E(5);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const sd=(a,l)=>{const t=S(Y(a[0]));if(X(t))return t;const n=a.length==2?w(a,1):1;if(X(n))return n;if(n<0)return E(1);return l?t.slice(0,n):n==0?'':t.slice(-n)}
const Y2=x=>x.reduce((s,y)=>s+y,0),Ag=(a,f)=>{const o=[];for(const n of a){const q=Q(n);if(q){for(const v of A(q)){if(X(v))return v;if(v===+v)o.push(v)}}else{const v=N(Y(n));if(X(v))return v;o.push(v)}}return f(o)}
const U={SUM:[9,a=>Ag(a,x=>J(Y2(x)))],AVERAGE:[9,a=>Ag(a,x=>x.length?J(Y2(x)/x.length):E(0))],MIN:[9,a=>Ag(a,x=>x.length?Math.min(...x):0)],MAX:[9,a=>Ag(a,x=>x.length?Math.max(...x):0)],
COUNT:[9,a=>{let n=0;for(const x of a){const q=Q(x);if(q){n+=A(q).filter(v=>v===+v).length;continue}const v=Y(x);if(v===+v||v===!!v||(v===v+''&&!X(N(v))))n++}return n}],
IF:[23,a=>{const c=B(Y(a[0]));return X(c)?c:c?Y(a[1]):a.length==3?Y(a[2]):false}],
VLOOKUP:[34,a=>{const v=Y(a[0]);if(X(v))return v;if(v===null)return E(4);const q=Q(a[1]);if(!q)return E(1);const c=w(a,2);if(X(c))return c;const p=a.length==4?B(Y(a[3])):true;if(X(p))return p;if(c<1)return E(1);if(c>q[2]-q[0]+1)return E(2);const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(4):V(q[0]+c-1,q[1]+k)}],
INDEX:[23,a=>{const q=Q(a[0]);if(!q)return E(1);let R=w(a,1);if(X(R))return R;let c=1;if(a.length==3){c=w(a,2);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=R;R=1}if(R<1||c<1)return E(1);if(R>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(2);return V(q[0]+c-1,q[1]+R-1)}],
MATCH:[23,a=>{const v=Y(a[0]);if(X(v))return v;if(v===null)return E(4);const q=Q(a[1]);if(!q)return E(1);let t=1;if(a.length==3){t=w(a,2);if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(4);const k=L(v,A(q),t);return k<0?E(4):k+1}],
CONCAT:[9,a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?A(q):[Y(n)]){const t=S(v);if(X(t))return t;s+=t}}return s}],
LEFT:[12,a=>sd(a,1)],RIGHT:[12,a=>sd(a,0)],LEN:[11,a=>{const t=S(Y(a[0]));return X(t)?t:t.length}],
DATE:[33,a=>{const p=a.map((_,i)=>w(a,i));for(const n of p)if(X(n))return n;const[y,m,d]=p;if(y<1900||y>9999)return E(5);const o=y*12+m-1,z=Math.floor(o/12),s=DS(z,o-z*12,d);return s>=61&&s<=2958465?s:E(5)}],
YEAR:[11,a=>pt(a,0)],MONTH:[11,a=>pt(a,1)],DAY:[11,a=>pt(a,2)]}
function Y(n){const[k,a,b,c]=n
if(k=='l')return a;if(k=='m')return E(3);if(k=='g')return b?V(a[0],a[1]):E(1)
if(k=='n'){if(a=='+')return Y(b);const x=N(Y(b));return X(x)?x:x==0?0:-x}
if(k=='p'){const x=N(Y(b));return X(x)?x:x/100}
if(k=='f'){const u=U[a];if(!u)return E(3);const n=u[0],h=n%10;return b.length<(n/10|0)||b.length>h&&h<9?E(1):u[1](b)}
if(a=='&'){const s=S(Y(b));if(X(s))return s;const t=S(Y(c));return X(t)?t:s+t}
if(a=='='||a[0]=='<'||a[0]=='>'){const x=Y(b),y=Y(c);if(X(x))return x;if(X(y))return y;const o=O(x,y);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[a]}
const x=N(Y(b));if(X(x))return x;const y=N(Y(c));if(X(y))return y
if(a=='+')return J(x+y);if(a=='-')return J(x-y);if(a=='*')return J(x*y);if(a=='/')return y==0?E(0):J(x/y)
if(x==0&&y==0)return E(5);if(x==0&&y<0)return E(0);const p=Math.pow(x,y);return p!==p?E(5):J(p)}
const Z=v=>X(v)?v.e:v===v+''?JSON.stringify(v):v===!!v?(v?'TRUE':'FALSE'):v==null?'0':''+v
return D.map(([rf,c,r])=>`${rf}\t${Z(V(c,r))}\n`).join('')}
const A=process.argv;if(A[3])writeFileSync(A[3],W(readFileSync(A[2],'utf8')))
else for(const id of readdirSync(I)){if(id[0]!='i')continue;mkdirSync(O+'/'+id,{recursive:!0});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
