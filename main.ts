import fs from'node:fs';
const X=c=>({e:c}),E=v=>v&&v.e!==undefined,tx=c=>{throw X(c)},th=v=>{if(E(v))throw v;return v},tr=f=>{try{return f()}catch(x){return E(x)?x:X(1)}},F=v=>isFinite(v)?v:tx(5),K=v=>+v===v?0:v+''===v?1:2,fl=Math.floor,mn=Math.min,mx=Math.max;
let C,A,M,Y,S,P,ED;
const V=k=>k in A?Y[k]?X(6):k in M?M[k]:M[k]=tr(()=>e(A[k])):C[k]??null;
const N=v=>{const k=K(v);if(!k)return v;if(k==2)return v?1:0;const s=v.trim();return/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?%?$/i.test(s)?parseFloat(s)/100**s.endsWith('%'):tx(1)};
const T=v=>v==null?'':K(v)<1?+v.toPrecision(15)+'':K(v)<2?v:v?'TRUE':'FALSE';
const B=v=>v==null?false:K(v)<1?v!=0:K(v)<2?(v=v.toUpperCase(),v=='TRUE'?true:v=='FALSE'?false:tx(1)):v;
const G=g=>Math.trunc(N(e(g)));
const Q=(a,b)=>(K(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b));
const R=n=>'rg'.includes(n[0]),D=n=>n[0]=='r'?[n[1]%26,n[1]/26|0,n[1]%26,n[1]/26|0]:n.slice(1);
const H=(v,n,t)=>{const d=D(n);let b=-1,i=0;o:for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++,i++){const x=V(r*26+c);if(x==null||E(x)||K(x)!=K(v))continue;const q=Q(x,v);if(t?q*t>0:!q){if(!t)b=i;break o}if(t)b=i}return b};
const j=(A,a,b=a)=>{for(const g of A)if(R(g)){const d=D(g);for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)a(V(r*26+c))}else b(tr(()=>e(g)))};
const bd=(d,r,c)=>{if(r<1||c<1)tx(1);if(r>d[3]-d[1]+1||c>d[2]-d[0]+1)tx(2)},gc=(d,r,c)=>th(V((d[1]+r-1)*26+d[0]+c-1));
const ds=(y,m,d)=>{y-=m<=2;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*((m+9)%12)+2)/5)+d-693900};
const NM='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),MN='11111123221113111',MX='00000034332213111';
const e=n=>{const t=n[0],o=n[1];let a,b;
if(t=='l')return th(o);
if(t=='r')return th(V(o));
if(t=='g')tx(1);
if(t=='u'){a=e(n[2]);return o=='+'?a:(a=N(a),o=='-'?F(-a||0):F(a/100))}
if(t=='o'){a=e(n[2]);
if(o=='&')return T(a)+T(e(n[3]));
if('+-*/^'.includes(o)){a=N(a);b=N(e(n[3]));return o=='+'?F(a+b):o=='-'?F(a-b):o=='*'?F(a*b):o=='/'?b?F(a/b):tx(0):a==0?b==0?tx(5):b<0?tx(0):0:F(a**b)}
b=e(n[3]);if(a==null)a=[0,'',false][K(b)];if(b==null)b=[0,'',false][K(a)];const c=K(a)-K(b)||Q(a,b);return!c?o=='='||o[1]=='=':c<0?o[0]=='<':o[0]=='>'||o=='<>'}
const A=n[2],i=NM.indexOf(o),m=A.length;if(i<0)tx(3);if(m<+MN[i]||+MX[i]&&m>+MX[i])tx(1);
if(i<4){const a=[];j(A,v=>E(v)?th(v):+v===v&&a.push(v),v=>a.push(N(th(v))));if(i>1)return a.length?Math[i==2?'min':'max'](...a):0;const s=a.reduce((x,y)=>x+y,0);if(i&&!a.length)tx(0);return F(i?s/a.length:s)}
if(i==4){let k=0;j(A,v=>+v===v&&k++,v=>v!=null&&!E(v)&&!E(tr(()=>N(v)))&&k++);return k}
if(i==5){let s='';j(A,v=>s+=T(th(v)));return s}
if(i==6)return B(e(A[0]))?e(A[1]):m>2?e(A[2]):false;
if(i==7||i==9){const v=e(A[0]);if(v==null)tx(4);if(!R(A[1]))tx(1);const d=D(A[1]);if(i==9){let t=m>2?G(A[2]):1;t=(t>0)-(t<0);if(d[3]>d[1]&&d[2]>d[0])tx(4);const i2=H(v,A[1],t);return i2<0?tx(4):i2+1}const col=G(A[2]),ap=m>3?B(e(A[3])):true;bd(d,1,col);const i2=H(v,['g',d[0],d[1],d[0],d[3]],ap?1:0);return i2<0?tx(4):gc(d,i2+1,col)}
if(i==8){if(!R(A[0]))tx(1);const d=D(A[0]);let row=G(A[1]),col=1;if(m>2)col=G(A[2]);else if(d[1]==d[3]&&d[2]>d[0]){col=row;row=1}bd(d,row,col);return gc(d,row,col)}
if(i<12){const s=T(e(A[0])),q=m>1?G(A[1]):1;return q<0?tx(1):i==10?s.slice(0,q):q?s.slice(-q):''}
if(i==12)return T(e(A[0])).length;
if(i==13){const a=A.map(G);if(a[0]<1900||a[0]>9999)tx(5);const tm=a[0]*12+a[1]-1,yy=fl(tm/12),s=ds(yy,tm-yy*12+1,a[2]);return s<61||s>2958465?tx(5):s}
let v=fl(N(e(A[0])));if(v<61||v>2958465)tx(5);let y=1900+fl(v/365.2425);while(ds(y+1,1,1)<=v)y++;while(ds(y,1,1)>v)y--;let mo=1;while(ds(y,mo+1,1)<=v)mo++;return[y,mo,v-ds(y,mo,1)+1][i-14]};
const y=()=>{while(S[P]<=' ')P++};
const p=m=>{y();let l;const c=S[P];
if(c=='-'||c=='+'){P++;l=['u',c,p(6)]}
else if(c=='('){P++;l=p();P++}
else if(c=='"'){P++;let o='';while(S[P]!='"'||S[P+1]=='"')o+=S[P]=='"'?(P+=2,'"'):S[P++];P++;l=['l',o]}
else if(/[\d.]/.test(c)){const mt=/^[\d.]+(e[+-]?\d+)?/i.exec(S.slice(P));P+=mt[0].length;l=['l',parseFloat(mt[0])]}
else{const w=d(),U=w.toUpperCase();y();
if(S[P]=='('){P++;const A=[];y();while(S[P]!=')'){if(S[P]==','){A.push(['l',null]);P++}else{A.push(p());y();if(S[P]==','){P++;y();if(S[P]==')')break}}y()}P++;l=['f',U,A]}
else{const q=x(w);if(q){y();if(S[P]==':'){P++;y();const q2=x(d());l=['g',mn(q[0],q2[0]),mn(q[1],q2[1]),mx(q[0],q2[0]),mx(q[1],q2[1])]}else l=['r',q[1]*26+q[0]]}else l=['l',U=='TRUE'||U=='FALSE'?U[0]=='T':X(3)]}}
for(;;){y();if(S[P]=='%'){P++;l=['u','%',l];continue}const mt=/^(<>|<=|>=|[=<>&+*/^-])/.exec(S.slice(P));if(!mt)return l;const o=mt[0],q='&+-*/^'.indexOf(o[0]),pr=q<0?1:+'233445'[q];if(pr<m)return l;P+=o.length;l=['o',o,l,p(pr+1)]}};
const d=()=>{let w='';while(S[P]&&/[\w$]/.test(S[P]))w+=S[P++];return w};
const x=w=>{const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m&&m[2]>0&&m[2]<1000?[(m[1].charCodeAt(0)&31)-1,+m[2]]:null};
const w=(n,a)=>{const t=n[0];if(t=='r')A[n[1]]&&a.push(n[1]);else if(t=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)A[r*26+c]&&a.push(r*26+c)}else for(const g of t=='f'?n[2]:t=='u'?[n[2]]:t=='o'?n.slice(2):[])w(g,a)};
const go=(x,k,sn)=>ED[x].some(y=>y==k||!sn[y]&&(sn[y]=1,go(y,k,sn)));
const EV=process.env,I=EV.MAKEFUN_INPUT_DIR||'/input',O=EV.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I)){C={};A={};
for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(ln){const[ref,ct]=ln.split('\t'),k=+ref.slice(1)*26+ref.charCodeAt(0)-65;ct[0]=='='?(S=ct.slice(1),P=0,A[k]=p()):C[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct[0]=='T':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct}
ED={};for(const k in A){const a=[];w(A[k],a);ED[k]=a}
Y={};for(const k in A)go(k,k,{})&&(Y[k]=1);
M={};let out='';for(const k in A){const v=V(k);out+=String.fromCharCode(65+k%26)+fl(k/26)+'\t'+(E(v)?'#'+'DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ')[v.e]:v==null?'0':K(v)<1?v+'':K(v)<2?JSON.stringify(v):v?'TRUE':'FALSE')+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
