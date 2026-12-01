import fs from'node:fs';
const X=c=>({e:c}),E=v=>v&&v.e!==undefined,F=v=>isFinite(v)?v:X(5),K=v=>+v===v?0:v+''===v?1:2,fl=Math.floor,mn=Math.min,mx=Math.max;
let C,A,M,Y,S,P;
const V=k=>k in A?Y[k]?X(6):k in M?M[k]:M[k]=e(A[k]):C[k]??null;
const N=v=>{const k=K(v);if(E(v)||!k)return v;if(k==2)return v?1:0;const s=v.trim();return/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?%?$/i.test(s)?parseFloat(s)/(s.endsWith('%')?100:1):X(1)};
const T=v=>E(v)?v:v==null?'':K(v)==0?+v.toPrecision(15)+'':K(v)==1?v:v?'TRUE':'FALSE';
const B=v=>E(v)?v:v==null?false:K(v)==0?v!=0:K(v)==2?v:(v=v.toUpperCase(),v=='TRUE'?true:v=='FALSE'?false:X(1));
const J=v=>{v=N(v);return E(v)?v:Math.trunc(v)},G=g=>{const v=e(g);return E(v)?v:J(v)};
const Q=(a,b)=>{if(K(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const W=(a,b)=>{if(a==null)a=[0,'',false][K(b)];if(b==null)b=[0,'',false][K(a)];return K(a)-K(b)||Q(a,b)};
const R=n=>'rg'.includes(n[0]),D=n=>n[0]=='r'?[n[1]%26,n[1]/26|0,n[1]%26,n[1]/26|0]:n.slice(1);
const L=n=>{const d=D(n),a=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)a.push(V(r*26+c));return a};
const H=(v,a,t)=>{let b=-1;for(let i=0;i<a.length;i++){const c=a[i];if(c==null||E(c)||K(c)!=K(v))continue;const q=Q(c,v);t?q*t>0?i=a.length:b=i:!q&&(b=i,i=a.length)}return b};
const j=(A,a,b=a)=>{for(const g of A)if(R(g)){for(const v of L(g)){const r=a(v);if(r)return r}}else{const r=b(e(g));if(r)return r}};
const e=n=>{const t=n[0],o=n[1];let a,b;
if(t=='l')return n[1];if(t=='r')return V(n[1]);if(t=='g')return X(1);
if(t=='u'){a=e(n[2]);return E(a)||o=='+'?a:(a=N(a),E(a)?a:o=='-'?F(-a||0):F(a/100))}
if(t=='f')return f(o,n[2]);
a=e(n[2]);if(E(a))return a;
if(o=='&'){b=e(n[3]);return E(b)?b:T(a)+T(b)}
if('+-*/^'.includes(o)){a=N(a);if(E(a))return a;b=e(n[3]);if(E(b))return b;b=N(b);if(E(b))return b;return o=='+'?F(a+b):o=='-'?F(a-b):o=='*'?F(a*b):o=='/'?b==0?X(0):F(a/b):a==0&&b==0?X(5):a==0&&b<0?X(0):F(a**b)}
b=e(n[3]);if(E(b))return b;const c=W(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0};
const NM='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),MN='11111123221113111',MX='00000034332213111';
const f=(nm,A)=>{const i=NM.indexOf(nm);if(i<0)return X(3);const n=A.length;if(n<+MN[i]||+MX[i]&&n>+MX[i])return X(1);
if(i<4){const a=[],r=j(A,v=>E(v)?v:(+v===v&&a.push(v),null),v=>E(v)?v:E(v=N(v))?v:(a.push(v),null));if(r)return r;if(i>1)return a.length?Math[i==2?'min':'max'](...a):0;const s=a.reduce((x,y)=>x+y,0);return i?a.length?F(s/a.length):X(0):F(s)}
if(i==4){let k=0;j(A,v=>(+v===v&&k++,null),v=>(!E(v)&&v!=null&&(K(v)!=1||!E(N(v)))&&k++,null));return k}
if(i==5){let s='';const r=j(A,v=>E(v)?v:(s+=T(v),null));return r||s}
if(i==6){const c=B(e(A[0]));return E(c)?c:c?e(A[1]):n>2?e(A[2]):false}
if(i==7){let v=e(A[0]);if(E(v))return v;if(v==null)return X(4);if(!R(A[1]))return X(1);const col=G(A[2]);if(E(col))return col;let ap=true;if(n>3){ap=B(e(A[3]));if(E(ap))return ap}const d=D(A[1]);if(col<1||col>d[2]-d[0]+1)return X(col<1?1:2);const i2=H(v,L(['g',d[0],d[1],d[0],d[3]]),ap?1:0);return i2<0?X(4):V((d[1]+i2)*26+d[0]+col-1)}
if(i==8){if(!R(A[0]))return X(1);const d=D(A[0]);let a=G(A[1]);if(E(a))return a;let row=a,col=1;if(n>2){col=G(A[2]);if(E(col))return col}else if(d[1]==d[3]&&d[2]>d[0]){row=1;col=a}if(row<1||col<1||row>d[3]-d[1]+1||col>d[2]-d[0]+1)return X(row<1||col<1?1:2);return V((d[1]+row-1)*26+d[0]+col-1)}
if(i==9){let v=e(A[0]);if(E(v))return v;if(v==null)return X(4);if(!R(A[1]))return X(1);let t=1;if(n>2){t=G(A[2]);if(E(t))return t;t=(t>0)-(t<0)}const d=D(A[1]);if(d[3]>d[1]&&d[2]>d[0])return X(4);const i2=H(v,L(A[1]),t);return i2<0?X(4):i2+1}
if(i<12){let s=T(e(A[0]));if(E(s))return s;let m=1;if(n>1){m=G(A[1]);if(E(m))return m}return m<0?X(1):i==10?s.slice(0,m):s.slice(s.length>m?s.length-m:0)}
if(i==12){const v=T(e(A[0]));return E(v)?v:v.length}
if(i==13){const a=A.map(G),b=a.find(E);if(b)return b;if(a[0]<1900||a[0]>9999)return X(5);const tm=a[0]*12+a[1]-1,yy=fl(tm/12),mm=tm-yy*12,y3=yy-(mm<2),er=fl(y3/400),o=y3-er*400,s=er*146097+o*365+fl(o/4)-fl(o/100)+fl((153*((mm+10)%12)+2)/5)+a[2]-693900;return s<61||s>2958465?X(5):s}
let v=N(e(A[0]));if(E(v))return v;v=fl(v);if(v<61||v>2958465)return X(5);const z=v+693899,er=fl(z/146097),o=z-er*146097,y4=fl((o-fl(o/1460)+fl(o/36524)-fl(o/146096))/365),doy=o-(365*y4+fl(y4/4)-fl(y4/100)),p2=fl((5*doy+2)/153),dd=doy-fl((153*p2+2)/5)+1,mo=p2<10?p2+3:p2-9;return[y4+er*400+(mo<=2),mo,dd][i-14]};
const y=()=>{while(S[P]<=' ')P++};
const p=m=>{let l=u();for(;;){y();const t=S.slice(P,P+2),o=t=='<>'||t=='<='||t=='>='?t:'=<>&+-*/^'.includes(S[P])?S[P]:null;if(!o)return l;const q=o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:1;if(q<m)return l;P+=o.length;l=['o',o,l,p(q+1)]}};
const u=()=>{y();const c=S[P];let x;if(c=='-'||c=='+'){P++;x=['u',c,u()]}else x=z();for(;;){y();if(S[P]!='%')return x;P++;x=['u','%',x]}};
const d=()=>{let w='';while(S[P]&&/[\w$]/.test(S[P]))w+=S[P++];return w};
const x=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m&&m[2]>=1&&m[2]<=999?[(m[1].charCodeAt(0)&31)-1,+m[2]]:null};
const z=()=>{y();const c=S[P];
if(c=='('){P++;const v=p();y();P++;return v}
if(c=='"'){P++;let o='';while(S[P]!='"'||S[P+1]=='"'){if(S[P]=='"'){o+='"';P+=2}else o+=S[P++]}P++;return['l',o]}
if(c>='0'&&c<='9'||c=='.'){const m=/^[\d.]+(e[+-]?\d+)?/i.exec(S.slice(P));P+=m[0].length;return['l',parseFloat(m[0])]}
const w=d();y();
if(S[P]=='('){P++;const A=[];y();if(S[P]==')')P++;else for(;;){y();if(S[P]==','){A.push(['l',null]);P++}else if(S[P]==')'){P++;break}else{A.push(p());y();if(S[P]==',')P++;else{P++;break}}y();if(S[P]==')'){P++;break}}return['f',w.toUpperCase(),A]}
const q=x(w);if(q){y();if(S[P]==':'){P++;y();const q2=x(d());return['g',mn(q[0],q2[0]),mn(q[1],q2[1]),mx(q[0],q2[0]),mx(q[1],q2[1])]}return['r',q[1]*26+q[0]]}
const U=w.toUpperCase();return U=='TRUE'||U=='FALSE'?['l',U[0]=='T']:['l',X(3)]};
const w=(n,a)=>{const t=n[0];if(t=='r')A[n[1]]&&a.push(n[1]);else if(t=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const k=r*26+c;A[k]&&a.push(k)}}else for(const g of t=='f'?n[2]:t=='u'?[n[2]]:t=='o'?n.slice(2):[])w(g,a)};
const EV=process.env,I=EV.MAKEFUN_INPUT_DIR||'/input',O=EV.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){C={};A={};
for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(ln){const[ref,ct]=ln.split('\t'),k=+ref.slice(1)*26+ref.charCodeAt(0)-65;if(ct[0]=='='){S=ct.slice(1);P=0;A[k]=p()}else C[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?parseFloat(ct):ct}
const ED={};for(const k in A){const a=[];w(A[k],a);ED[k]=a}
Y={};for(const k in A){const sn={},st=[...ED[k]];while(st.length){const x=st.pop();if(x==k){Y[k]=1;break}if(!sn[x]){sn[x]=1;st.push(...ED[x])}}}
M={};let out='';for(const k in A){const v=V(k);out+=String.fromCharCode(65+k%26)+fl(k/26)+'\t'+(E(v)?'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ')[v.e]:v==null?'0':K(v)==0?v+'':K(v)==1?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
