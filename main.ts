import fs from 'node:fs';
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const X=c=>({e:c});
const isE=v=>v&&typeof v=='object';
const fin=v=>isFinite(v)?v:X(5);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let C,M,CY,S,P;
const cv=k=>{const c=C[k];if(!c)return null;if(!c.f)return c.v;if(CY[k])return X(6);if(k in M)return M[k];return M[k]=ev(c.f)};
const tn=v=>{if(isE(v))return v;const t=typeof v;if(t=='number')return v;if(t=='boolean')return v?1:0;if(v==null)return 0;const s=v.trim();if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))return X(1);let n=parseFloat(s);if(s.endsWith('%'))n/=100;return n};
const tt=v=>isE(v)?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?(v==0?'0':String(Number(v.toPrecision(15)))):v;
const tb=v=>{if(isE(v))return v;const t=typeof v;if(t=='boolean')return v;if(t=='number')return v!=0;if(v==null)return false;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:X(1)};
const ti=v=>{v=tn(v);return isE(v)?v:Math.trunc(v)};
const cs=(a,b)=>{const t=typeof a;if(t=='number')return a<b?-1:a>b?1:0;if(t=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1};
const cmp=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=rk(b)==0?0:rk(b)==1?'':false;if(b==null)b=rk(a)==0?0:rk(a)==1?'':false;const r=rk(a)-rk(b);return r?Math.sign(r):cs(a,b)};
const isR=n=>n[0]=='r'||n[0]=='g';
const dm=n=>n[0]=='r'?[n[1]%26,Math.floor(n[1]/26),n[1]%26,Math.floor(n[1]/26)]:[n[1],n[2],n[3],n[4]];
const cells=n=>{const d=dm(n),a=[];for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++)a.push(cv(r*26+c));return a};
const lk=(v,L,t)=>{let b=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c==null||isE(c)||rk(c)!=rk(v))continue;const q=cs(c,v);if(t==0){if(q==0)return i}else if(t>0){if(q>0)break;b=i}else{if(q<0)break;b=i}}return b};
const dc=(y,m,d)=>{y-=m<=2?1:0;const e=Math.floor(y/400),o=y-e*400,p=(m+9)%12,q=Math.floor((153*p+2)/5)+d-1;return e*146097+o*365+Math.floor(o/4)-Math.floor(o/100)+q-719468};
const cd=s=>{const z=s-25569+719468,e=Math.floor(z/146097),o=z-e*146097,y=Math.floor((o-Math.floor(o/1460)+Math.floor(o/36524)-Math.floor(o/146096))/365),doy=o-(365*y+Math.floor(y/4)-Math.floor(y/100)),p=Math.floor((5*doy+2)/153),d=doy-Math.floor((153*p+2)/5)+1,m=p<10?p+3:p-9;return [y+e*400+(m<=2?1:0),m,d]};
function ev(n){const t=n[0];
if(t=='n'||t=='s'||t=='b')return n[1];
if(t=='e')return X(n[1]);
if(t=='k')return null;
if(t=='r')return cv(n[1]);
if(t=='g')return X(1);
if(t=='u'){const v=ev(n[2]);if(isE(v))return v;if(n[1]=='+')return v;const x=tn(v);if(isE(x))return x;return n[1]=='-'?fin(-x||0):fin(x/100)}
if(t=='o'){const o=n[1];
if(o=='&'){let a=ev(n[2]);if(isE(a))return a;a=tt(a);const b=ev(n[3]);if(isE(b))return b;return a+tt(b)}
if(o=='+'||o=='-'||o=='*'||o=='/'||o=='^'){let a=ev(n[2]);if(isE(a))return a;a=tn(a);if(isE(a))return a;let b=ev(n[3]);if(isE(b))return b;b=tn(b);if(isE(b))return b;
if(o=='+')return fin(a+b);if(o=='-')return fin(a-b);if(o=='*')return fin(a*b);
if(o=='/')return b==0?X(0):fin(a/b);
if(a==0&&b==0)return X(5);if(a==0&&b<0)return X(0);const r=Math.pow(a,b);return isNaN(r)?X(5):fin(r)}
let a=ev(n[2]);if(isE(a))return a;const b=ev(n[3]);if(isE(b))return b;const c=cmp(a,b);
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
return call(n[1],n[2])}
function call(nm,A){const n=A.length;
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX'){if(!n)return X(1);const a=[];for(const g of A){if(isR(g)){for(const c of cells(g)){if(isE(c))return c;if(typeof c=='number')a.push(c)}}else{let v=ev(g);if(isE(v))return v;v=tn(v);if(isE(v))return v;a.push(v)}}
if(nm=='MIN')return a.length?Math.min(...a):0;if(nm=='MAX')return a.length?Math.max(...a):0;let s=0;for(const x of a)s+=x;if(nm=='SUM')return fin(s);return a.length?fin(s/a.length):X(0)}
if(nm=='COUNT'){if(!n)return X(1);let c=0;for(const g of A){if(isR(g)){for(const v of cells(g))if(typeof v=='number')c++}else{const v=ev(g);if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'&&!isE(tn(v)))c++}}return c}
if(nm=='CONCAT'){if(!n)return X(1);let s='';for(const g of A){if(isR(g)){for(const v of cells(g)){if(isE(v))return v;s+=tt(v)}}else{const v=ev(g);if(isE(v))return v;s+=tt(v)}}return s}
if(nm=='IF'){if(n<2||n>3)return X(1);let c=ev(A[0]);if(isE(c))return c;c=tb(c);if(isE(c))return c;return c?ev(A[1]):n>2?ev(A[2]):false}
if(nm=='VLOOKUP'){if(n<3||n>4)return X(1);let v=ev(A[0]);if(isE(v))return v;if(v==null)return X(4);if(!isR(A[1]))return X(1);let col=ev(A[2]);if(isE(col))return col;col=ti(col);if(isE(col))return col;let ap=true;if(n>3){ap=ev(A[3]);if(isE(ap))return ap;ap=tb(ap);if(isE(ap))return ap}const d=dm(A[1]);if(col<1)return X(1);if(col>d[2]-d[0]+1)return X(2);const lst=[];for(let r=d[1];r<=d[3];r++)lst.push(cv(r*26+d[0]));const i=lk(v,lst,ap?1:0);return i<0?X(4):cv((d[1]+i)*26+d[0]+col-1)}
if(nm=='INDEX'){if(n<2||n>3)return X(1);if(!isR(A[0]))return X(1);const d=dm(A[0]);let row,col;let a=ev(A[1]);if(isE(a))return a;a=ti(a);if(isE(a))return a;if(n>2){row=a;col=ev(A[2]);if(isE(col))return col;col=ti(col);if(isE(col))return col}else if(d[1]==d[3]&&d[2]>d[0]){row=1;col=a}else{row=a;col=1}if(row<1||col<1)return X(1);if(row>d[3]-d[1]+1||col>d[2]-d[0]+1)return X(2);return cv((d[1]+row-1)*26+d[0]+col-1)}
if(nm=='MATCH'){if(n<2||n>3)return X(1);let v=ev(A[0]);if(isE(v))return v;if(v==null)return X(4);if(!isR(A[1]))return X(1);let t=1;if(n>2){t=ev(A[2]);if(isE(t))return t;t=ti(t);if(isE(t))return t;t=Math.sign(t)}const d=dm(A[1]);if(d[3]>d[1]&&d[2]>d[0])return X(4);const i=lk(v,cells(A[1]),t);return i<0?X(4):i+1}
if(nm=='LEFT'||nm=='RIGHT'){if(n<1||n>2)return X(1);let s=ev(A[0]);if(isE(s))return s;s=tt(s);let m=1;if(n>1){m=ev(A[1]);if(isE(m))return m;m=ti(m);if(isE(m))return m}if(m<0)return X(1);return nm=='LEFT'?s.slice(0,m):s.slice(s.length>m?s.length-m:0)}
if(nm=='LEN'){if(n!=1)return X(1);const v=ev(A[0]);return isE(v)?v:tt(v).length}
if(nm=='DATE'){if(n!=3)return X(1);const a=[];for(const g of A){let v=ev(g);if(isE(v))return v;v=ti(v);if(isE(v))return v;a.push(v)}if(a[0]<1900||a[0]>9999)return X(5);const tm=a[0]*12+a[1]-1,yy=Math.floor(tm/12),mm=tm-yy*12;const s=dc(yy,mm+1,1)+a[2]-1+25569;return s<61||s>2958465?X(5):s}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(n!=1)return X(1);let v=ev(A[0]);if(isE(v))return v;v=tn(v);if(isE(v))return v;v=Math.floor(v);if(v<61||v>2958465)return X(5);const d=cd(v);return nm=='YEAR'?d[0]:nm=='MONTH'?d[1]:d[2]}
return X(3)}
const sk=()=>{while(P<S.length&&S[P]<=' ')P++};
function pC(){let l=pA();for(;;){sk();let o=null;const c=S[P];if(c=='=')o='=';else if(c=='<')o=S[P+1]=='>'?'<>' :S[P+1]=='='?'<=':'<';else if(c=='>')o=S[P+1]=='='?'>=':'>';if(!o)return l;P+=o.length;l=['o',o,l,pA()]}}
function pA(){let l=pD();for(;;){sk();if(S[P]!='&')return l;P++;l=['o','&',l,pD()]}}
function pD(){let l=pM();for(;;){sk();const c=S[P];if(c!='+'&&c!='-')return l;P++;l=['o',c,l,pM()]}}
function pM(){let l=pW();for(;;){sk();const c=S[P];if(c!='*'&&c!='/')return l;P++;l=['o',c,l,pW()]}}
function pW(){let l=pP();for(;;){sk();if(S[P]!='^')return l;P++;l=['o','^',l,pP()]}}
function pP(){let x=pS();for(;;){sk();if(S[P]!='%')return x;P++;x=['u','%',x]}}
function pS(){sk();const c=S[P];if(c=='-'||c=='+'){P++;return ['u',c,pS()]}return pR()}
function pR(){sk();const c=S[P];
if(c=='('){P++;const x=pC();sk();P++;return x}
if(c=='"'){P++;let o='';for(;;){if(S[P]=='"'){if(S[P+1]=='"'){o+='"';P+=2}else{P++;break}}else o+=S[P++]}return ['s',o]}
if((c>='0'&&c<='9')||(c=='.'&&S[P+1]>='0'&&S[P+1]<='9')){const m=/^(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?/.exec(S.slice(P));P+=m[0].length;return ['n',parseFloat(m[0])]}
const m=/^\$?[A-Za-z]+\$?\d*/.exec(S.slice(P));const w=m[0];P+=w.length;sk();
if(S[P]=='('){P++;const A=[];sk();if(S[P]==')'){P++}else{for(;;){sk();if(S[P]==','){A.push(['k']);P++;sk();if(S[P]==')'){P++;break}continue}if(S[P]==')'){P++;break}A.push(pC());sk();if(S[P]==','){P++;sk();if(S[P]==')'){P++;break}continue}if(S[P]==')'){P++;break}}}return ['f',w.replace(/\$/g,'').toUpperCase(),A]}
const r=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);
if(r){const c1=r[1].toUpperCase().charCodeAt(0)-65,r1=+r[2];if(r1>=1&&r1<=999){sk();if(S[P]==':'){P++;sk();const r2m=/^\$?([A-Za-z])\$?(\d+)/.exec(S.slice(P));P+=r2m[0].length;const c2=r2m[1].toUpperCase().charCodeAt(0)-65,r2=+r2m[2];return ['g',Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)]}return ['r',r1*26+c1]}}
const u=w.toUpperCase();if(u=='TRUE')return ['b',true];if(u=='FALSE')return ['b',false];return ['e',3]}
const walk=(n,st)=>{const t=n[0];if(t=='r'){if(C[n[1]]&&C[n[1]].f)st[n[1]]=1}else if(t=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const k=r*26+c;if(C[k]&&C[k].f)st[k]=1}}else if(t=='u')walk(n[2],st);else if(t=='o'){walk(n[2],st);walk(n[3],st)}else if(t=='f')for(const a of n[2])walk(a,st)};
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I).sort()){const txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');C={};const F=[];
for(const ln of txt.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1),k=(+ref.slice(1))*26+ref.charCodeAt(0)-65;
if(ct[0]=='='){S=ct.slice(1);P=0;const a=pC();C[k]={f:a};F.push([ref,k])}
else if(ct[0]=="'")C[k]={v:ct.slice(1)};
else if(ct=='TRUE')C[k]={v:true};else if(ct=='FALSE')C[k]={v:false};
else if(/^-?\d+(\.\d+)?$/.test(ct))C[k]={v:parseFloat(ct)};else C[k]={v:ct}}
const E={};for(const [ref,k] of F){const st={};walk(C[k].f,st);E[k]=Object.keys(st)}
CY={};for(const [ref,k] of F){const seen={},st=[...E[k]];while(st.length){const x=+st.pop();if(x==k){CY[k]=1;break}if(seen[x])continue;seen[x]=1;for(const y of E[x])st.push(y)}}
M={};let out='';for(const [ref,k] of F){const v=cv(k);out+=ref+'\t'+(isE(v)?EC[v.e]:v==null?'0':typeof v=='number'?String(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
