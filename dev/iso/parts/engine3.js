/* ======================================================================
   THE GROUND — lawns, streets, water; painted once per light
   ====================================================================== */
let Z=.7,TOP=170,VW=1600,VH=600;                  // scale, horizon on the screen, view size
const rect3=(x0,y0,x1,y1,c)=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],c);
/* the look of the ground in 1958; an age may change any line of it */
const GR0={grass:'#A9CDB0',tuft:'#7FB391',cell:'#D9CFAE',grid:'#CBBF98',walk:'#EADFC2',curb:'#C9BD98',lip:'#FBF3DE',road:'#5C8482',gut:'#4A7070',hole:'#6B9492',sea:'#3E9AA6',deep:'#2F8593',ice:'#CFE3E6',ice2:'#B9D3D8',stone:'#B8AC8A',lamp:'255,205,110',dash:1,zebra:1,pave:1,over:0,under:0,cross:0,mid:0,crane:0};
const midC=()=>C(GR.mid?GR.mid[1]:BRASS,1);
/* how each age marks the place to walk across: u runs with the walker, v across the crossing */
const CROSS={
 stones(P,q,c){for(let i=0;i<6;i++){const u=-46+i*15.6,s=(i%2)*3-1.5;q(u,-9+s,u+12,9+s,c[i%2])}},
 setts(P,q,c){q(-48,-11,48,11,c[1]);for(let i=0;i<12;i++)for(let k=0;k<3;k++)q(-47+i*8,-10+k*7,-41+i*8,-4.6+k*7,c[0])},
 lines(P,q,c){q(-48,-11,48,-8,c[0]);q(-48,8,48,11,c[0]);for(let i=0;i<5;i++){const u=-38+i*19;p3([[...P(u-6,0)],[...P(u,-5)],[...P(u+6,0)],[...P(u,5)]],C(c[1],1))}},
 studs(P,q,c){for(let i=0;i<12;i++)for(const v of[-10,10]){const[a,b]=iso(...P(-45+i*8.2,v));Ci(a,b,2.7,C(c[1],1),1.7);Ci(a,b-.7,2,C(c[0],1),1.2)}},
 chevron(P,q,c){for(let i=0;i<7;i++){const u=-46+i*13;p3([P(u,-11),P(u+6,-11),P(u+12,0),P(u+6,11),P(u,11),P(u+6,0)],C(c[i%2],1))}},
 ladder(P,q,c){q(-48,-12,48,-9,c[0]);q(-48,9,48,12,c[0]);for(let i=0;i<7;i++)q(-45+i*14,-9,-40+i*14,9,c[1])},
 neon(P,q,c){for(let i=0;i<9;i++)p3([P(-46+i*10.6,-11),P(-42+i*10.6,-11),P(-42+i*10.6,11),P(-46+i*10.6,11)],E(c[i%2],c[i%2]))},
 discs(P,q,c){for(let i=0;i<6;i++){const[a,b]=iso(...P(-40+i*16,0));Ci(a,b,9.4,C(c[i%2],1),5.4);Ci(a,b,5.2,C(GR.road,1),3)}},
 leaves(P,q,c){for(let i=0;i<7;i++){const u=-41+i*13.6,s=i%2?1:-1;p3([P(u-6,-9*s),P(u+3,-8*s),P(u+6,0),P(u+5,9*s),P(u-3,7*s),P(u-6,0)],C(c[i%2],1))}},
 caps(P,q,c){for(let i=0;i<6;i++){const[a,b]=iso(...P(-40+i*16,i%2?4:-4)),r=i%3?8:10;Ci(a,b,r,C(c[0],1),r*.577);Ci(a-2,b-1,2,C(c[1],1),1.2);Ci(a+3,b+1,1.6,C(c[1],1),1)}},
 hexes(P,q,c){for(let i=0;i<6;i++){const u=-40+i*16,h=(r,k)=>p3([0,1,2,3,4,5].map(n=>P(u+Math.cos(n*PI/3)*r,Math.sin(n*PI/3)*r*1.1)),k);h(8.6,E(c[0],c[0]));h(5,C(GR.road,1));h(2.4,E(c[1],c[1]))}},
 lozenge(P,q,c){for(let i=0;i<5;i++){const u=-38+i*19;p3([P(u-9,0),P(u,-11),P(u+9,0),P(u,11)],C(c[0],1));p3([P(u-5,0),P(u,-6),P(u+5,0),P(u,6)],C(c[1],1))}}};
function crossAt(x,y,H){const c=GR.cross,P=H?(u,v)=>[x+v,y+u]:(u,v)=>[x+u,y+v],q=(a,b,d,e,k)=>p3([P(a,b),P(d,b),P(d,e),P(a,e)],C(k,1));CROSS[c[0]](P,q,c.slice(1))}
let GR=GR0;
const quay=w=>w.sea>0?450+PX*w.q+76:380+PY*w.q+76;
const crossings=(w,r)=>[...w.ints.values()].filter(t=>(r.ax=='H'?t.j:t.i)===r.n);
function ground(){const w=W,far=4200,v0=w.v0,Q=w.sea?quay(w):0;g.fillStyle=Ct(GR.grass,.9);g.fillRect(w.cx-4000,w.top-4,8000,3000);
 if(LS.s<.5)for(let i=0;i<520;i++){const a=w.cx-1500+hash(i,1)*3000,b=w.top+hash(i,2)*900;fill(`M${a-4} ${b}l2 -4l1.4 4l2 -5l1.4 5z`,C(GR.tuft,1))}if(GR.under)GR.under(w)
 const cells=[];for(let i=-7;i<=7;i++)for(let j=-6;j<=6;j++){const x=450+PX*i+75,y=380+PY*j+75;if((x+y)<v0-900||x+y>v0+2100||w.sea>0&&i>=w.q||w.sea<0&&j>=w.q)continue;cells.push([x,y])}
 for(const[x,y]of cells){rect3(x,y,x+365,y+300,Ct(GR.cell,.8));if(GR.pave&&LS.s<.5)onT(0,()=>{g.fillStyle=C(GR.grid,1);for(let a=x;a<x+365;a+=22)g.fillRect(a,y,1,300);for(let b=y+10;b<y+300;b+=22)g.fillRect(x,b,365,1)})}
 const Hs=[],Vs=[];for(let j=-6;j<=6;j++)if(!(w.sea<0&&j>w.q))Hs.push(380+PY*j);for(let i=-7;i<=7;i++)if(!(w.sea>0&&i>w.q))Vs.push(450+PX*i);const rv=w.river==null?null:450+PX*w.river,ex=w.sea>0?450+PX*w.q+50:far,ey=w.sea<0?380+PY*w.q+50:far;
 const wk=Ct(GR.walk,.8),lip=Ct(GR.lip,.5),rd=C(GR.road,1,1,.22),dk=C(GR.gut,1,1,.2);
 for(const y of Hs)rect3(-far,y-75,ex+25,y+75,wk);for(const x of Vs)rect3(x-75,-far,x+75,ey+25,wk);
 if(GR.pave&&LS.s<.5)onT(0,()=>{g.fillStyle=C(GR.curb,1);const a0=Math.floor((v0-2400)/24)*24;for(const y of Hs)for(let d=a0;d<Math.min(ex+25,a0+5200);d+=24){g.fillRect(d,y-75,1,25);g.fillRect(d,y+50,1,25)}for(const x of Vs)for(let d=a0;d<Math.min(ey+25,a0+5200);d+=24){g.fillRect(x-75,d,25,1);g.fillRect(x+50,d,25,1)}});
 for(const y of Hs)rect3(-far,y-53,ex+1,y+51,lip);for(const x of Vs)if(x!==rv)rect3(x-53,-far,x+51,ey+1,lip);
 for(const y of Hs)rect3(-far,y-50,ex,y+50,rd);for(const x of Vs)if(x!==rv)rect3(x-50,-far,x+50,ey,rd);
 for(const y of Hs){let a=-far;for(const x of Vs.concat(far)){if(x===rv)continue;rect3(a,y-50,Math.min(x-50,ex),y-46,dk);a=x+50}}for(const x of Vs){if(x===rv)continue;let a=-far;for(const y of Hs.concat(far)){rect3(x-50,a,x-46,Math.min(y-50,ey),dk);a=y+50}}
 const off=(d,a)=>a.every(q=>q===rv||Math.abs(d-q)>92),B=midC(),K=C(CREAM,1),d0=Math.floor((v0-2600)/34)*34;
 if(GR.over)GR.over({w,Hs:Hs,Vs:Vs.filter(x=>x!==rv),rv,ex,ey,d0,off,far});
 if(GR.dash)for(const y of Hs)for(let d=d0;d<Math.min(ex-70,d0+5600);d+=34)if(off(d+9,Vs))rect3(d,y-1.2,d+18,y+1.2,B);if(GR.dash)for(const x of Vs)if(x!==rv)for(let d=d0;d<Math.min(ey-70,d0+5600);d+=34)if(off(d+9,Hs))rect3(x-1.2,d,x+1.2,d+18,B);
 for(const y of Hs)for(const x of Vs){if(x===rv)continue;const e=w.sea>0&&x+50>=ex,s=w.sea<0&&y+50>=ey;if(GR.cross){crossAt(x-65,y,1);if(!e)crossAt(x+65,y,1);crossAt(x,y-65,0);if(!s)crossAt(x,y+65,0)}else if(GR.zebra)for(let i=0;i<8;i++){const q=-45+i*12;rect3(x-76,y+q,x-54,y+q+6.5,K);if(!e)rect3(x+54,y+q,x+76,y+q+6.5,K);rect3(x+q,y-76,x+q+6.5,y-54,K);if(!s)rect3(x+q,y+54,x+q+6.5,y+76,K)}
  if(GR.dash){rect3(x-84,y+2,x-80.5,y+48,K);if(!e)rect3(x+80.5,y-48,x+84,y-2,K);rect3(x-48,y-84,x-2,y-80.5,K);if(!s)rect3(x+2,y+80.5,x+48,y+84,K)}if(GR.hole)for(const[a,b]of[[-150,12],[24,160],[150,-14]]){if(e&&a>90||s&&b>90)continue;const[c,d]=iso(x+a,y+b);Ci(c,d,8,dk,4.6);Ci(c,d,6,C(GR.hole,1),3.4)}}
 const water=C(S.iced?GR.ice:GR.sea,1),deep=C(S.iced?GR.ice2:GR.deep,1),wall=(p,q,c)=>p3([[...p,0],[...q,0],[...q,-15],[...p,-15]],C(GR.stone,c));
 if(rv!=null){rect3(rv-50,-far,rv+50,far,water);p3([[rv-50,-far,0],[rv-50,far,0],[rv-50,far,-15],[rv-50,-far,-15]],C(GR.stone,LX+.1));rect3(rv-50,-far,rv-22,far,deep);p3([[rv-50,-far,0],[rv-50,far,0],[rv-37,far,0],[rv-37,-far,0]],C(GR.stone,LX+.12));for(const x of[rv-53,rv+50])rect3(x,-far,x+3,far,K);
  for(const y of Hs){rect3(rv-54,y-75,rv+54,y+75,wk);rect3(rv-54,y-50,rv+54,y+50,rd);rect3(rv-54,y-50,rv+54,y-46,dk);if(GR.dash)for(let d=-48;d<50;d+=34)rect3(rv+d,y-1.2,rv+d+18,y+1.2,B);rect3(rv-50,y+75,rv+50,y+104,'rgba(6,40,52,.3)')}}
 if(w.sea){const a=w.sea>0?[Q,-far,far,far]:[-far,Q,far,far];rect3(...a,water);if(w.sea>0){rect3(Q,-far,Q+15,far,C(GR.stone,LX+.14));rect3(Q+15,-far,Q+60,far,deep);rect3(Q-3,-far,Q,far,K)}else{rect3(-far,Q,far,Q+15,C(GR.stone,LX+.2));rect3(-far,Q+15,far,Q+60,deep);rect3(-far,Q-3,far,Q,K)}
  for(let i=0;i<40;i++){const d=v0-1400+i*66;if(w.sea>0){rect3(Q-9,d,Q-5,d+5,C(INK,1))}else rect3(d,Q-9,d+5,Q-5,C(INK,1))}}
 if(LS.k*.6+LS.n>.4&&!OUT){const pool=(x,y,r,c)=>{const[a,b]=iso(x,y);for(const k of[1,.66,.36])Ci(a,b,r*k,c,r*k*.577)};for(const l of w.lamps)if(!l.extra||S.extraLamps)pool(l.px,l.py,66,`rgba(${GR.lamp},${(.13*(LS.n+LS.k*.5)).toFixed(3)})`)}}
/* rain lies on the streets: darker, with the light smeared down into them */
function wetRoads(){const w=W,far=4200;const ex=w.sea>0?450+PX*w.q+50:far,ey=w.sea<0?380+PY*w.q+50:far;wayWet();g.save();g.beginPath();g.rect(w.cx-4000,w.top,8000,4000);g.clip();g.beginPath();const add4=(a,b,c,d)=>{[[a,b],[c,b],[c,d],[a,d]].forEach((q,i)=>{const s=iso(...q);i?g.lineTo(...s):g.moveTo(...s)});g.closePath()};for(let j=-6;j<=6;j++)if(!(w.sea<0&&j>w.q))add4(-far,380+PY*j-75,ex,380+PY*j+75);for(let i=-7;i<=7;i++)if(!(w.sea>0&&i>w.q)&&i!==w.river)add4(450+PX*i-75,-far,450+PX*i+75,ey);g.fillStyle='rgba(12,52,66,.3)';g.fill('nonzero');g.restore();
 for(const l of w.lamps){if(l.extra&&!S.extraLamps)continue;const[a,b]=iso(l.px,l.py);g.globalAlpha=.3+.3*N;R(a-15,b+6,4,30,E('#EAF2EA','#ffd98a'),2);R(a+11,b+6,4,30,E('#EAF2EA','#ffd98a'),2)}g.globalAlpha=.4;for(let i=0;i<260;i++){const a=w.cx-1200+hash(i,3)*2400,b=w.top+20+hash(i,9)*560;Ci(a,b,8+hash(i,4)*14,C('#BFDDE0',.95,.35),2+hash(i,5)*3)}g.globalAlpha=1}
/* the far edge: a line of trees, roofs and a water tower against the sky */
function rim(){const w=W,y=w.top+5;for(let i=0;i<230;i++){const x=w.cx-1700+i*15+hash(i,2)*9,h=13+hash(i,4)*17,k=['#5E9E8C','#6FAE96','#528F80','#7DB79C'][i%4];if(hash(i,6)<.1){const c=['#F2E2BC','#E9C9A8','#C9705A'][i%3];R(x-11,y-21,22,21,C(c,.9));fill(`M${x-14} ${y-20}L${x} ${y-32}L${x+14} ${y-20}Z`,C(RUST,.8,1,.7));R(x-5,y-15,4,6,E('#5F9694','#ffd98a'));R(x+3,y-15,4,6,E('#5F9694','#ffd98a'));continue}g.fillStyle=C(k,.92,1,.5);g.beginPath();g.ellipse(x,y-h*.5,9+hash(i,5)*7,h*.72,0,0,TAU);g.fill()}
 const x=w.cx+(hash(w.seed%91,3)-.5)*1100;for(const d of[-12,0,12])ln([[x+d,y],[x+d*.6,y-46]],C(T0,.8),2);R(x-17,y-68,34,24,C(CREAM,.92),4);fill(`M${x-18} ${y-66}Q${x} ${y-88} ${x+18} ${y-66}Z`,C(ORNG,.9));R(x-17,y-59,34,5,C(T1,.95))}

/* ---- boats ------------------------------------------------------------------- */
function hull(o,L,B,h,c,deck){const h2=B/2,P=[[-L/2,-h2],[L/2-B*.9,-h2],[L/2-B*.3,-h2*.55],[L/2,0],[L/2-B*.3,h2*.55],[L/2-B*.9,h2],[-L/2,h2]],m=(q,s=1)=>o.ax?[o.x+q[1]*s,o.y+q[0]*o.dir*s]:[o.x+q[0]*o.dir*s,o.y+q[1]*s];let a=P.map(q=>m(q,.94)),b=P.map(q=>m(q));let ar=0;b.forEach((q,i)=>{const r=b[(i+1)%b.length];ar+=q[0]*r[1]-r[0]*q[1]});if(ar<0){a.reverse();b.reverse()}lid(a.map(q=>[(q[0]-o.x)*1.12+o.x,(q[1]-o.y)*1.12+o.y]),-14.5,'#8FCBD0');band(b,-14,h,c);lid(b,h,deck);return m}
const upon=(o,m,u0,v0,u1,v1,z0,z1,c,top)=>{const a=m([u0,v0]),b=m([u1,v1]);box(Math.min(a[0],b[0]),Math.min(a[1],b[1]),z0,Math.max(a[0],b[0]),Math.max(a[1],b[1]),z1,c,top)};
const BOAT={sail(o,t){const m=hull(o,46,14,-6,o.c,'#D9A35A'),p=iso(o.x,o.y),r=Math.sin(t*1.1+o.id)*.05;void m;g.save();g.translate(p[0],p[1]+4);g.rotate(r);ln([[0,0],[0,-62]],C(CREAM,.9),1.6);fill('M1.5 -60Q24 -30 22 -6L1.5 -5Z',C(CREAM,1));fill('M-1.5 -54Q-15 -28 -16 -7L-1.5 -6Z',C(o.c==CREAM?ORNG:o.c,.9));fill('M0 -62L10 -59L0 -56Z',C(RUST,1));g.restore()},
 tug(o,t){const m=hull(o,58,22,-4,RUST,'#D9A35A');upon(o,m,-10,-7,14,7,-4,14,CREAM,T1);const a=m([-2,0]);drum(a[0],a[1],4,14,30,ORNG,INK);puffs(a[0],a[1],30,t,4,.7);const b=m([8,0]);pole(b[0],b[1],14,30,INK,1.2)},
 ferry(o,t){const m=hull(o,122,34,-2,CREAM,'#D9A35A');upon(o,m,-52,-14,34,14,-2,13,T1,CREAM);upon(o,m,-44,-11,22,11,13,26,CREAM,ORNG);for(const[u,v]of[[-52,14]]){const a=m([u,v]),b=m([34,v]);if(o.ax)onR(Math.max(a[0],b[0],m([0,-14])[0]),()=>{const s=Math.min(-a[1],-b[1]);for(let i=0;i<8;i++)R(s+4+i*10.4,-10,6,6,E('#A9D9D6','#ffe6a4'))});else onL(Math.max(a[1],b[1]),()=>{const s=Math.min(a[0],b[0]);for(let i=0;i<8;i++)R(s+4+i*10.4,-10,6,6,E('#A9D9D6','#ffe6a4'))})}const c=m([-14,0]);drum(c[0],c[1],7,26,46,ORNG,INK);puffs(c[0],c[1],46,t,4,.9);const f=m([26,0]);pole(f[0],f[1],-2,40,INK,1.4);flag(f[0],f[1],40,t,RUST)},
 liner(o,t){const m=hull(o,250,52,20,T0,CREAM);const s=(z0,z1,c)=>0;void s;upon(o,m,-104,-20,70,20,20,34,CREAM);upon(o,m,-92,-17,56,17,34,46,CREAM);upon(o,m,-20,-13,40,13,46,56,CREAM,T2);const w=(u0,n,z,v)=>{const a=m([u0,v]),b=m([u0+n*10,v]);if(o.ax){const X=Math.max(m([0,v])[0],m([0,-v])[0]);onR(X,()=>{const q=Math.min(-a[1],-b[1]);for(let i=0;i<n;i++)R(q+2+i*10,-z,5.6,5.6,glassCol(i,z))})}else{const Y=Math.max(m([0,v])[1],m([0,-v])[1]);onL(Y,()=>{const q=Math.min(a[0],b[0]);for(let i=0;i<n;i++)R(q+2+i*10,-z,5.6,5.6,glassCol(i,z))})}};w(-102,17,30,20);w(-90,14,43,17);for(const u of[-62,-34,-6]){const a=m([u,0]);drum(a[0],a[1],8,46,74,ORNG,INK);drum(a[0],a[1],8.4,66,74,INK,0)}const a=m([-62,0]);puffs(a[0],a[1],74,t,5,1.2);const f=m([-118,0]);pole(f[0],f[1],20,48,CREAM,1.4);flag(f[0],f[1],48,t,ORNG)}};
function boats(w,rnd){if(!w.sea)return w.river==null?[]:[{kind:'tug',x:450+PX*w.river,y:w.top-200,ax:1,dir:1,v:15,c:RUST,id:1,L:58,B:22,lo:w.v0-450-PX*w.river-60,hi:2*(w.top+720)-450-PX*w.river},{kind:'sail',x:450+PX*w.river+12,y:w.top+260,ax:1,dir:-1,v:9,c:BRASS,id:2,L:46,B:14,lo:w.v0-450-PX*w.river-60,hi:2*(w.top+720)-450-PX*w.river}];
 const ax=w.sea>0?1:0,q=quay(w),mid=2*(w.top+330)-q,o=[],mk=(kind,off,d,v,dir,c,L,B)=>o.push({kind,ax,x:ax?q+off:mid+d,y:ax?mid+d:q+off,v,dir,c,id:o.length,L,B,lo:mid-800,hi:mid+900});
 mk('liner',62,-40+rnd()*60,0,rnd()<.5?1:-1,T0,250,52);mk('sail',150,140,8,1,ORNG,46,14);mk('sail',215,-120,7,-1,CREAM,46,14);mk('sail',300,60,9,1,BRASS,46,14);mk('tug',185,330,13,-1,RUST,58,22);mk('ferry',250,0,0,1,CREAM,122,34);return o}
function sail(b,dt){if(b.kind=='ferry'){const f=S.ferry;b.gone=!f||!f.active;if(!b.gone){const u=Math.max(0,Math.min(1,(f.x-(S.harbor.side>0?S.harbor.shore:0))/(S.harbor.side>0?1600-S.harbor.shore:S.harbor.shore)));b.dir=f.dir>0?1:-1;const p=b.lo+250+u*1000;b.ax?b.y=p:b.x=p}return}
 if(S.iced||!b.v)return;const k=b.ax?'y':'x';b[k]+=b.v*b.dir*dt;if(b[k]>b.hi)b[k]=b.lo;if(b[k]<b.lo)b[k]=b.hi}
function boatNode(b){const n=b.nd||(b.nd={mv:1,z0:-14,wx:30,live:t=>{const y=Math.sin(t*1.3+b.id*2)*1.2;g.save();g.translate(0,y);KIT.boat[b.kind](b,t);g.restore()}});const L=b.L/2,B=b.B/2,X=b.ax?B:L,Y=b.ax?L:B;n.x0=b.x-X;n.x1=b.x+X;n.y0=b.y-Y;n.y1=b.y+Y;n.h=b.kind=='liner'?100:70;n.sb=bounds(n);return n}

/* ======================================================================
   MOVERS — cars, walkers, the monorail
   ====================================================================== */
const nodeOf=(o,x,y,rx,ry,h,wx,live)=>{const n=o.nd||(o.nd={mv:1,z0:0,live});n.x0=x-rx;n.x1=x+rx;n.y0=y-ry;n.y1=y+ry;n.h=h;n.wx=wx;n.sb=bounds(n);return n};
const edgeFade=(x,y)=>Math.max(0,Math.min(1,(x+y-W.v0-20)/34));
function carNode(c){const D=CAR[c.type],co=Math.abs(Math.cos(c.a)),si=Math.abs(Math.sin(c.a));return nodeOf(c,c.x,c.y,D.L/2*co+D.W/2*si,D.L/2*si+D.W/2*co,c.type=='float'?86:58,10,c.fn||(c.fn=t=>carArt(c,t)))}
function carArt(c,t){const f0=c.e?wayEnd(c.e):1;if(f0<=0)return;g.globalAlpha=f0;const q=c.a/(PI/2),sq=Math.abs(q-Math.round(q))<.001,D=CAR[c.type],show=c.type=='banner'||c.type=='band'||c.type=='float';if(!sq){KIT.car(c,t);g.globalAlpha=1;return}
 const e=(D.L+D.W)/2,b=show?[-e*KX-20,-e*KY-90,e*KX*2+40,e+110]:[-e*KX-14,-e*KY-64,e*KX*2+28,e+80],[x,y]=iso(c.x,c.y);let n,f,o={};
 if(show){n=12;f=Math.floor(t*12)%12;o={v:c.v}}else{const r=((Math.floor((c.roll/6.7)/(TAU/3)*4)%4)+4)%4,bl=(c.type=='police'||c.type=='fire')&&Math.sin(t*9)>0?1:0;n=c.type=='police'||c.type=='fire'?16:8;f=r+(c.brake?4:0)+bl*8;o={r,bl}}
 pose(c,c.type+(((Math.round(q)%4)+4)%4),n,f,b,x,y,()=>{const k={x:c.x,y:c.y,roll:c.roll,v:c.v};c.x=c.y=0;c.v=show?o.v:0;c.roll=show?0:o.r/4*TAU/3*6.7;KIT.car(c,show?f/12*TAU/6.4*2:o.bl?.1:.5);Object.assign(c,k)});g.globalAlpha=1}
function beams(c){if(KIT.nobeam)return;if(N<.3||c.e)return;const D=CAR[c.type];if(c.type=='banner'||c.type=='band')return;const f=[Math.cos(c.a),Math.sin(c.a)],s=[-f[1],f[0]];for(const k of[1,.62]){const L=125*k,w=34*k+8,p=(u,v)=>[c.x+f[0]*u+s[0]*v,c.y+f[1]*u+s[1]*v];p3([p(D.L/2,-13),p(D.L/2+L,-w),p(D.L/2+L+10,0),p(D.L/2+L,w),p(D.L/2,13)],`rgba(255,236,170,${(.1*N).toFixed(3)})`)}const a=(u,v)=>[c.x+f[0]*u+s[0]*v,c.y+f[1]*u+s[1]*v];p3([a(-D.L/2,-15),a(-D.L/2,15),a(-D.L/2-20,18),a(-D.L/2-20,-18)],`rgba(255,80,50,${((c.brake?.34:.15)*N).toFixed(3)})`)}
let UMB=[ORNG,T2,PINK,BRASS,CREAM,'#3E6F8E'];
function walkArt(q,t,m,front,s,c){g.save();Ci(1.5,.4,7,SHADE(),3.2);if(q.dog){g.save();g.translate(m*20,front?10:-10);Ci(0,0,8,SHADE(),2.6);KIT.dog(q.go?t:0,m,front);g.restore();ln([[m*6,-15],[m*23,(front?10:-10)-9]],C(INK,1),.8)}g.translate(0,-Math.abs(c)*.9);if(q.bot)KIT.robot(t,m,front,s);else person({...q.o,m,front,s,q:c,umb:q.um?UMB[q.id%6]:0,carry:q.um?'':q.o.carry,hat:q.um?'':q.o.hat},t);g.restore()}
function walker(q,t){const f0=edgeFade(q.x,q.y)*q.vis;if(f0<=.01)return;const px=q.dy?q.off:0,py=q.dx?q.off:0,[a,b]=iso(q.x+px,q.y+py),m=q.dx>0||q.dy<0?1:-1,front=q.dx>0||q.dy>0||(!q.dx&&!q.dy)?1:0,f=q.go?((Math.floor(q.p/TAU*16)%16)+16)%16:16,big=q.dog||q.um||q.bot||q.o.carry=='balloon';if(f0<1)g.globalAlpha=f0;
 pose(q,m+'/'+front+'/'+(q.um?1:0),17,f,big?[-52,-90,104,108]:[-30,-62,60,72],a,b,()=>walkArt(q,f/16*2,m,front,f==16?0:Math.sin((f+.5)/16*TAU),f==16?0:Math.cos((f+.5)/16*TAU)));g.globalAlpha=1}

/* the monorail: a beam down the middle of one street, a train that keeps the old timetable */
const RP=PX/8;
function railNodes(w){const r=w.rail,o=[];if(!r)return o;const span=RP;for(let k=Math.floor((r.lo-450)/span)-1;450+k*span<r.hi;k++){const x=450+k*span+span/2;if(r.rim&&x<=r.lo)continue;const al=1;const n={x0:x-span/2,x1:x+span/2,y0:r.c-6,y1:r.c+6,z0:RZ-10,h:RZ+2,wx:6,bx:x};n.live=()=>{const[a,b]=iso(x,r.c);blit(sprite('beam',[-50,-130,100,80],()=>KIT.beam(span)),a,b,0,al)};n.sb=bounds(n);n.sb[3]-=RZ-30;o.push(n);if(((k%4)+4)%4!=2)continue;
   const px=x,road=[450+Math.round((px-450)/PX)*PX].some(v=>Math.abs(v-px)<70);if(!road){const p={x0:px-5,x1:px+5,y0:r.c-5,y1:r.c+5,z0:0,h:RZ,wx:10};p.live=()=>{const[a,b]=iso(px,r.c);blit(sprite('pylon',[-30,-110,60,125],()=>KIT.pylon()),a,b,0,al)};p.sb=bounds(p);o.push(p)}}
 const sx=w.stop=stopX(w),y=r.c;const st={x0:sx-74,x1:sx+74,y0:y+13,y1:y+58,z0:RZ-12,h:RZ+58,wx:20};st.live=()=>{const[a,b]=iso(sx,y);blit(sprite('halt',[-140,-200,290,260],()=>KIT.halt()),a,b)};st.sb=bounds(st);o.push(st);
 for(let i=0;i<3;i++){const px=sx-30+i*26,py=y+32+i*5;const p={mv0:1,x0:px-2,x1:px+2,y0:py-2,y1:py+2,z0:RZ-4,h:RZ+44,wx:14};const q={o:FO[[0,9,4][i]],id:i};p.live=t=>{if(S.waiting<=i)return;const[a,b]=iso(px,py,RZ-5);pose(q,'w',1,0,[-30,-62,60,72],a,b,()=>person({...q.o,m:-1,front:0},0))};p.sb=bounds(p);p.on=1;o.push(p)}
 return o}
const railAt=(w,x)=>{const r=w.rail,a=r.lo-(r.rim?EXT:160),b=Math.min(r.hi,r.c+(w.cx+1250)/KX)+160;return a+(x+S.train)/(1600+2*S.train)*(b-a)};
const stopX=w=>{const x=railAt(w,S.station),c=450+Math.round((x-450)/PX)*PX;return Math.abs(x-c)<150?c+(x<c?-165:165):x};
function trainNodes(list){const w=W,m=S.monorail;if(!w.rail||!m||!m.active)return;const y=w.rail.c;let x=railAt(w,m.x);const s=railAt(w,S.station);x+=(w.stop-s)*Math.max(0,1-Math.abs(x-s)/420);
 for(let i=0;i<3;i++){const cx=x-(i-1)*78,k=w.tr=w.tr||[{},{},{}],n=nodeOf(k[i],cx,y,38.5,13,RZ+40,16,0);n.z0=RZ;const e=i==0?1:i==2?-1:0,art=(a,b,al)=>blit(sprite('train'+e,[-60,-160,120,110],()=>KIT.train(e)),a,b,0,al),d=w.rail.rim?w.rail.lo-cx:0;if(d>0){const f=wayEnd(d);if(f<=0)continue;const[a,b,s]=wayPt(1,y,d);g.save();g.translate(a,b);g.scale(s,s);art(0,0,f);g.restore();continue}n.live=()=>art(...iso(cx,y),1);n.sb=bounds(n);list.push(n)}}
