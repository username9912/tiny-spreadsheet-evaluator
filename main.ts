import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,q=v=>!!v?.e,[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c})),TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)(?![\w.(])|([A-Za-z][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y,cr=s=>[s.charCodeAt(0)-64,+s.slice(1)],Mn=Math.min,Mx=Math.max,fin=n=>isFinite(n)?n:NU,ty=v=>typeof v==='number'?0:typeof v==='string'?1:2,sr=s=>s<61||s>2958465?NU:s;
const parse=src=>{const ts=[],refs=[];let m,i=0;TK.lastIndex=0;while(m=TK.exec(src))ts.push(m);const at=v=>ts[i]?.[5]===v,bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const p=cr(t[3].replaceAll('$',''));if(at(':')){i++;const u=cr(ts[i++][3].replaceAll('$','')),c1=Mn(p[0],u[0]),r1=Mn(p[1],u[1]),c2=Mx(p[0],u[0]),r2=Mx(p[1],u[1]);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)refs.push(r*32+c);return['r',c1,r1,c2,r2]}refs.push(p[1]*32+p[0]);return['c',p[0],p[1]]}
if(t[4]){const w=t[4].toUpperCase();if(!at('('))return['l',w==='TRUE'?true:w==='FALSE'?false:NM];const args=[];for(i++;!at(')');at(',')&&i++)args.push(cmp());i++;return['f',w,args]}
const e=cmp();i++;return e};
const pct=()=>{let a=at('-')||at('+')?['u',ts[i++][5],pct()]:prim();while(at('%'))i++,a=['%',a];return a},cmp=bin(bin(bin(bin(bin(pct,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return[cmp(),refs]};
const tn=v=>{if(q(v))return v;if(ty(v)===0)return v;if(ty(v)===2)return v?1:0;const s=v.trim(),m=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?(%?)$/.exec(s);return m?+s.replace('%','')/(m[3]?100:1):VA},ti=v=>{const n=tn(v);return q(n)?n:Math.trunc(n)},tt=v=>q(v)?v:v==null?'':ty(v)===1?v:ty(v)===2?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const tb=v=>{if(q(v))return v;if(ty(v)===2)return v;if(ty(v)===0)return v!==0;const s=v.toUpperCase();return s==='TRUE'?true:s==='FALSE'?false:VA};
const cv=(a,b)=>{if(a==null)a=b==null?0:[0,'',false][ty(b)];if(b==null)b=[0,'',false][ty(a)];if(ty(a)!==ty(b))return ty(a)-ty(b);if(ty(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const lk=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){const x=list[k];if(x==null||q(x)||ty(x)!==ty(v))continue;const c=cv(x,v);if(t===0){if(c===0)return k}else if(t>0?c<=0:c>=0)f=k;else break}return f};
const book=text=>{
const cells=new Map();
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=cr(ref),x={};if(s[0]==='=')[x.a,x.refs]=parse(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x)}
const succ=k=>cells.get(k).refs.filter(j=>cells.get(j)?.a),cyc=new Set();
for(const[k,x]of cells)if(x.a){const seen=new Set(),st=succ(k);while(st.length){const j=st.pop();if(j===k){cyc.add(k);break}if(!seen.has(j))seen.add(j),st.push(...succ(j))}}
const get=(c,r)=>{const k=r*32+c,x=cells.get(k);if(cyc.has(k))return CI;if(!x?.a)return x?x.v:null;if(!x.d)(x.d=1),(x.val=ev(x.a)??0);return x.val};
const ir=n=>n[0]==='c'||n[0]==='r',rc=n=>n[0]==='c'?[n[1],n[2],n[1],n[2]]:[n[1],n[2],n[3],n[4]],co=n=>{const[c1,r1,c2,r2]=rc(n),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(get(c,r));return o};
const ev=n=>{const k=n[0];if(k==='l')return n[1];if(k==='c')return get(n[1],n[2]);if(k==='r')return VA;
if(k==='u'||k==='%'){const v=ev(k==='u'?n[2]:n[1]);if(k==='u'&&n[1]==='+')return v;const x=tn(v);return q(x)?x:k==='u'?-x||0:x/100}
if(k==='f')return call(n[1],n[2]);
const a=ev(n[2]);if(q(a))return a;const b=ev(n[3]);if(q(b))return b;const op=n[1];
if(op==='&')return tt(a)+tt(b);
if('=<>'.includes(op[0])){const c=cv(a,b),o2=op==='='?'===':op==='<>'?'!==':op;return eval(`(${c})${o2}0`)}
const x=tn(a);if(q(x))return x;const y=tn(b);if(q(y))return y;
if(op==='/')return y===0?DV:fin(x/y);
if(op==='^')return x===0?(y===0?NU:y<0?DV:0):fin(Math.pow(x,y));
return fin(eval(`(${x})${op}(${y})`))};
const vr=(args,vi,ri2)=>{const v=ev(args[vi]);if(q(v))return v;if(v==null)return NA;if(!ir(args[ri2]))return VA;return[v,rc(args[ri2])]};
const call=(name,args)=>{const A=args.length,[a0,a1,a2,a3]=args;
switch(name){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{if(!A)return VA;const ns=[];for(const a of args){if(ir(a))for(const v of co(a)){if(q(v))return v;if(ty(v)===0)ns.push(v)}else{const n=tn(ev(a));if(q(n))return n;ns.push(n)}}if(name==='MIN')return ns.length?Mn(...ns):0;if(name==='MAX')return ns.length?Mx(...ns):0;const s=ns.reduce((p,v)=>p+v,0);if(!isFinite(s))return NU;return name==='SUM'?s:ns.length?s/ns.length:DV}
case'COUNT':{if(!A)return VA;let n=0;for(const a of args){if(ir(a)){for(const v of co(a))if(ty(v)===0)n++}else{const v=ev(a);if(v!=null&&!q(v)&&(ty(v)!==1||!q(tn(v))))n++}}return n}
case'IF':{if(A<2||A>3)return VA;const b=tb(ev(a0));if(q(b))return b;return b?ev(a1):a2?ev(a2):false}
case'VLOOKUP':{if(A<3||A>4)return VA;const z=vr(args,0,1);if(q(z))return z;const col=ti(ev(a2));if(q(col))return col;const ap=a3?tb(ev(a3)):true;if(q(ap))return ap;const[c1,r1,c2,r2]=z[1];if(col<1)return VA;if(col>c2-c1+1)return RF;const k=lk(z[0],co(['r',c1,r1,c1,r2]),ap?1:0);return k<0?NA:get(c1+col-1,r1+k)}
case'INDEX':{if(A<2||A>3)return VA;if(!ir(a0))return VA;let r=ti(ev(a1));if(q(r))return r;const[c1,r1,c2,r2]=rc(a0);let c=1;if(a2){c=ti(ev(a2));if(q(c))return c}else if(r1===r2&&c2>c1)(c=r),(r=1);if(r<1||c<1)return VA;if(r>r2-r1+1||c>c2-c1+1)return RF;return get(c1+c-1,r1+r-1)}
case'MATCH':{if(A<2||A>3)return VA;const z=vr(args,0,1);if(q(z))return z;let t=1;if(a2){const x=ti(ev(a2));if(q(x))return x;t=Math.sign(x)}const[c1,r1,c2,r2]=z[1];if(c2>c1&&r2>r1)return NA;const k=lk(z[0],co(a1),t);return k<0?NA:k+1}
case'CONCAT':{if(!A)return VA;let s='';for(const a of args){if(ir(a))for(const v of co(a)){if(q(v))return v;s+=tt(v)}else{const v=ev(a);if(q(v))return v;s+=tt(v)}}return s}
case'LEFT':case'RIGHT':{if(!A||A>2)return VA;const t=tt(ev(a0));if(q(t))return t;const n=a1?ti(ev(a1)):1;if(q(n))return n;if(n<0)return VA;return name==='LEFT'?t.slice(0,n):n?t.slice(-n):''}
case'LEN':{if(A!==1)return VA;const t=tt(ev(a0));return q(t)?t:t.length}
case'DATE':{if(A!==3)return VA;const z=args.map(a=>ti(ev(a))),e=z.find(q);if(e)return e;const[y,m,d]=z;if(y<1900||y>9999)return NU;const dt=new Date(0);dt.setUTCFullYear(y,m-1,d);return sr(dt.getTime()/864e5+25569)}
case'YEAR':case'MONTH':case'DAY':{if(A!==1)return VA;const x=tn(ev(a0));if(q(x))return x;const s=Math.floor(x);if(q(sr(s)))return NU;const dt=new Date((s-25569)*864e5);return name==='YEAR'?dt.getUTCFullYear():name==='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
}return NM};
return[...cells].filter(([,x])=>x.a).map(([k])=>{const c=k%32,r=k>>5,v=get(c,r);return String.fromCharCode(64+c)+r+'\t'+(q(v)?v.e:v==null?'0':ty(v)===1?JSON.stringify(v):ty(v)===2?v?'TRUE':'FALSE':String(v||0))+'\n'}).join('')};
for(const id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',book(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
