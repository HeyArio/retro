/* ======================================================================
   THE TOWN PLAN — streets on a grid, lots along them, one plan per seed.
   x runs down to the right, y down to the left, z straight up.
   ====================================================================== */
const PX=515,PY=450,HALF=62;                      // street spacing; centre line to the middle of a pavement
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let TALL=['hotel','slab','deco','round','flats','brick','news'],
      MID=['court','church','works','cinema','bank','store','rows','market','school','stars','fire','diner','motel','bowl','gas','orbit'];
let W=null;                                       // the town that is standing

/* the drawing should not end on a crossing: the edge is moved to the nearest line well clear of one */
function edgeOf(top){let best=top,score=-1;for(let d=0;d<130;d+=3)for(const s of[1,-1]){const v=(top+s*d)*2;let near=999;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=450+PX*i,y=380+PY*j;if(Math.abs((x-y)*KX-60)<1350)near=Math.min(near,Math.abs(x+y-v))}const q=Math.min(near,130)-d*.12;if(q>score+.01){score=q;best=v/2}}return best}
function planTown(o){
 const rnd=mul((o.seed^0x150C17)>>>0),pick=a=>a[Math.floor(rnd()*a.length)],take=a=>a.splice(Math.floor(rnd()*a.length),1)[0];
 const w={cx:60+(rnd()-.5)*330,top:edgeOf(70+(rnd()-.5)*150),lots:[],insts:[],H:[],V:[],ints:new Map,sea:0,river:null,seed:o.seed,clears:new Map,convoy:[],cars:[],fleet:14};W=w;
 const v0=w.v0=w.top*2,low=w.top+531,X=i=>450+PX*i,Y=j=>380+PY*j,ixOf=(x,y)=>(x-y)*KX-w.cx,iyOf=(x,y)=>(x+y)/2;
 // water first: a harbour takes one corner, a river takes one avenue
 if(o.harbor){const s=o.harbor.side,iy=w.top+390,d=(s>0?400:-400)+w.cx;w.sea=s;w.q=s>0?Math.round(((iy+d/1.732)-450)/PX):Math.round(((iy-d/1.732)-380)/PY)}
 else if(o.river){const iy=w.top+300,c=[-1,0,1].map(k=>Math.round((iy+(w.cx+k*330)/1.732-450)/PX));w.river=pick(c)}
 const wet=(i,j)=>w.sea>0?i>=w.q:w.sea<0?j>=w.q:false; // is this block under the sea?
 for(let j=-5;j<=5;j++){const y=Y(j);if(w.sea<0&&j>w.q)continue;let lo=Math.max(v0-y,y+(w.cx-1450)/KX),hi=Math.min(y+(w.cx+1450)/KX,2*(low+170)-y),T=0;if(w.sea>0&&hi>X(w.q)){hi=X(w.q);T=1}
  if(hi-lo>330)w.H.push({ax:'H',n:j,c:y,lo,hi,T,rim:lo==v0-y})}
 for(let i=-6;i<=6;i++){const x=X(i);if(w.sea>0&&i>w.q)continue;let lo=Math.max(v0-x,x-(w.cx+1450)/KX),hi=Math.min(x-(w.cx-1450)/KX,2*(low+170)-x),T=0;if(w.sea<0&&hi>Y(w.q)){hi=Y(w.q);T=1}
  if(hi-lo>330)w.V.push({ax:'V',n:i,c:x,lo,hi,T,rim:lo==v0-x,wet:i===w.river})}
 for(const h of w.H)for(const v of w.V)if(v.c>h.lo+90&&v.c<h.hi+(h.T?1:-90)&&h.c>v.lo+90&&h.c<v.hi+(v.T?1:-90))w.ints.set(v.n+','+h.n,{i:v.n,j:h.n,x:v.c,y:h.c,wet:v.wet,ph:hash(v.n*3+h.n,o.seed%97)*CT});
 // where two streets would meet right at the edge of the drawing, one stops short
 for(const h of w.H)for(const v of w.V){if(w.ints.has(v.n+','+h.n)||h.c<=v.lo-60||h.c>=v.hi+60||v.c<=h.lo-60||v.c>=h.hi+60)continue;if(!v.T&&h.c>v.hi-91)v.hi=h.c-80;else if(!h.T&&v.c>h.hi-91)h.hi=v.c-80;else if(!v.rim&&h.c<v.lo+91)v.lo=h.c+80;else if(!h.rim&&v.c<h.lo+91)h.lo=v.c+80}
 // every plot of ground that shows
 const rows=[];
 for(let i=-6;i<6;i++)for(let j=-5;j<5;j++){if(wet(i,j))continue;for(let r=0;r<2;r++){const L=[];for(let c=0;c<2;c++){const x=X(i)+78+c*182,y=Y(j)+75+148+r*149,dx=ixOf(x+89,y-75),F=iyOf(x+178,y),B=iyOf(x,y-150);
   const river=w.river!=null&&(i==w.river||i==w.river-1);
   if(x+89+y-75<v0+30||B>low+46||Math.abs(dx)>1560)continue;
   const l={x,y,r,c,i,j,dx,F:F-w.top,d:Math.hypot(dx*.62,(F-w.top-300)*1.15),river};L.push(l);w.lots.push(l)}if(L.length==2)rows.push(L)}}
 const free=l=>!l.use,by=(a,f)=>a.sort((p,q)=>f(p)-f(q)),put=(l,use)=>{l.use=use;return use};
 const wideRow=(test,f)=>{const a=by(rows.filter(q=>q.every(free)&&test(q[0],q[1])),f).slice(0,3);return a.length?pick(a):null};
 const lotFor=(test,f,n=3)=>{const a=by(w.lots.filter(l=>free(l)&&test(l)),f).slice(0,n);return a.length?pick(a):null};
 let q;
 // the park sits in the middle of things, with tall neighbours behind it
 q=wideRow((a,b)=>a.r==1&&a.F>230&&b.F<500&&Math.abs(a.dx)<620,a=>a[0].d)||wideRow(a=>a.F>150,a=>a[0].d);if(q){put(q[0],{wide:1,tpl:'park'});q[1].use=1}
 q=lotFor(l=>l.r==0&&l.F>150&&l.F<430&&Math.abs(l.dx)<430,l=>l.d)||lotFor(()=>1,l=>l.d);put(q,{b:o.city.find(b=>b.nazarban),k:['tower']});
 q=wideRow((a,b)=>a.F>150&&b.F<480&&Math.abs(a.dx)<960&&Math.abs(a.dx)>200,a=>Math.abs(a[0].F-330)+Math.abs(Math.abs(a[0].dx)-520)*.3)||wideRow(a=>a.F>120,a=>a[0].d);
 if(q){put(q[0],{wide:1,mark:'wheel'});q[1].use=1}
 for(const m of['saucer','rocket','atom']){q=lotFor(l=>l.F>120&&l.F<(m=='atom'?480:400)&&Math.abs(l.dx)<900&&Math.abs(l.dx)>120&&(m!='saucer'||l.r==0),l=>l.d,4)||lotFor(l=>l.F<470,l=>l.d);if(q)put(q,{mark:m})}
 // play and gardens along the front, where nothing should stand in the way of the view
 for(const p of['lido','ball']){q=lotFor(l=>l.F>455&&Math.abs(l.dx)<760,l=>Math.abs(l.F-500)+Math.abs(l.dx)*.3,4);if(q)put(q,{tpl:p})}
 // the planned buildings, in the order the crews will raise them, from the middle outward
 let tall=TALL.slice(),mid=MID.slice();const deal=t=>{const a=t?tall:mid;if(!a.length)(t?tall:mid).push(...(t?TALL:MID));return take(a)};
 const order=o.order.filter(b=>!b.nazarban),sites=by(w.lots.filter(l=>free(l)&&l.F<505&&l.F>70&&Math.abs(l.dx)<1010),l=>l.d+rnd()*90);
 while(sites.length<order.length){const l=lotFor(l=>!sites.includes(l),l=>l.d,1);if(!l)break;sites.push(l)}
 order.forEach((b,n)=>{const l=sites[n];if(!l)return;const high=l.F<420&&(l.r==0||l.F<250);const k=[];if(b.next){k.push(deal(0));k.push(deal(high&&tall.length))}else k.push(deal(high&&tall.length&&rnd()<.8));put(l,{b,k,two:!!b.next})});
 for(const l of w.lots)if(free(l))put(l,{tpl:l.F>90&&rnd()<.2?pick(['orchard','garden','orchard']):'home'+Math.floor(rnd()*6)});
 for(const l of w.lots)if(l.use!==1){l.use.old='home'+Math.floor(rnd()*6);w.insts.push({l,u:l.use,x:l.x,y:l.y,nodes:null,name:null,id:w.insts.length})}
 // a street for parades and one for the monorail: the two that cross the most of the view
 const span=h=>{let n=0;for(let x=h.lo;x<h.hi;x+=40){const a=ixOf(x,h.c),b=iyOf(x,h.c)-w.top;if(Math.abs(a)<1000&&b>30&&b<520)n++}return n};
 const best=w.H.slice().sort((a,b)=>span(b)-span(a));w.main=best[0];w.rail=best[1]&&span(best[1])>12?best[1]:null;
 furnish(w,rnd);people(w,rnd);for(let i=0;i<FLEET.length;i++)w.cars.push(newCar(i));w.boats=boats(w,rnd);
 return w}

/* lamps, trees and street furniture, all on the kerb side of the pavement */
function furnish(w,rnd){const N0=[];w.lamps=[];w.street=N0;const near=(v,a)=>a.some(q=>Math.abs(q-v)<118),sea=(x,y)=>w.sea>0?x>450+PX*w.q+70:w.sea<0?y>380+PY*w.q+70:false;
 const thing=(x,y,o)=>{if(x+y<w.v0+16||sea(x,y))return;const n=Object.assign({x0:x-(o.rx||2),y0:y-(o.ry||2),x1:x+(o.rx||2),y1:y+(o.ry||2),z0:0,wx:20,px:x,py:y},o);n.sb=bounds(n);N0.push(n);return n};
 const run=(road,cross,f)=>{const L=Math.floor(road.lo/90);for(let d=L*90;d<road.hi;d+=90){if(near(d,cross))continue;f(d,Math.round(d/90))}};
 const xs=w.V.map(v=>v.c),ys=w.H.map(h=>h.c);
 for(const h of w.H)for(const s of[-1,1])run(h,xs,(d,n)=>{const y=h.c+s*55;if((n+(s>0?1:0))%2)thing(d,y,{kind:'lamp',h:68,extra:((n%4)+4)%4>1});else if(hash(n,h.n*7+s)<.62)thing(d,y,{kind:'tree',tree:Math.floor(hash(n,h.n+s*3)*3.2),h:58,rx:3,ry:3})});
 for(const v of w.V)for(const s of[-1,1])run(v,ys,(d,n)=>{const x=v.c+s*(v.wet?72:55);if((n+(s>0?1:0))%2)thing(x,d,{kind:'lamp',h:68,extra:((n%4)+4)%4>1});else if(hash(n,v.n*5+s)<.62)thing(x,d,{kind:'tree',tree:Math.floor(hash(n,v.n+s*4)*3.2),h:58,rx:3,ry:3})});
 for(const n of N0)if(n.kind=='lamp')w.lamps.push(n);
 const P=KIT.street;
 for(const t of w.ints.values()){if(!t.wet)for(const[dx,dy,d,s]of[[-58,56,'A',1],[58,-56,'A',-1],[-56,-58,'B',-1],[56,58,'B',1]])thing(t.x+dx,t.y+dy,{kind:'signal',t,d,h:62,wx:12});
  let k=Math.floor(rnd()*8);for(const[dx,dy]of[[-59,-96],[-104,60],[106,-58],[59,104]]){const kind=P[k++%8];if(rnd()<.8)thing(t.x+dx,t.y+dy,{kind:'prop',prop:kind,h:42,rx:9,ry:7,wx:26})}}}
const road=(w,ax,n)=>(ax=='H'?w.H:w.V).find(r=>r.n===n);

/* ======================================================================
   TRAFFIC — each junction has its own lights; every car keeps its lane,
   its distance, and the junction clear
   ====================================================================== */
const CYC=[['A',7],['x',3],['B',7],['x',3],['W',2],['w',4.4]],CT=CYC.reduce((a,b)=>a+b[1],0);
let T=0;
function signal(t){if(t.tick===T)return t;t.tick=T;const cl=W.clears.get(t.j);if(cl!=null){t.sig=T-cl>3.2||t.was=='A'?'A':'x';t.left=9;return t}let q=(T+t.ph)%CT;for(const[k,d]of CYC){if(q<d){t.sig=t.was=k;t.left=d-q;return t}q-=d}return t}
let FLEET=[['conv',ORNG,CREAM],['taxi','#FFC94A'],['sedan','#7DBFAE',CREAM],['bus',T2],['wagon','#F2E2BC',T1],['police',INK,CREAM],['sedan','#F08FB0',CREAM],['pick','#3E7F9A'],['van',CREAM],['sedan','#D8402B',CREAM],['conv','#4FC0BE',CREAM],['taxi','#FFC94A'],
 ['wagon','#7DBFAE','#B9773F'],['sedan','#F2E2BC',T1],['conv','#F08FB0',CREAM],['bus',ORNG],['pick','#D8402B'],['sedan','#4FA0A8',CREAM],['taxi','#FFC94A'],['van','#F08FB0'],['sedan','#FFC94A',INK],['wagon','#C9705A',CREAM],['conv','#D8402B',CREAM],['sedan','#7DBFAE',INK],['taxi','#FFC94A'],['pick','#C9A27A'],['sedan','#F08FB0',CREAM],['wagon','#4FC0BE',CREAM]];
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]];           // E S W N: a right turn is one step on
/* a trip: straight runs joined by right turns, with the stop lines met on the way */
function trip(w,rnd,big,only,dir){
 const doors=[];for(const h of w.H)for(const d of[0,2])if(!(d==2&&h.T))doors.push([h,d]);for(const v of w.V)if(!v.wet)for(const d of[1,3])if(!(d==3&&v.T))doors.push([v,d]);
 let[r,d]=only?[only,dir]:doors[Math.floor(rnd()*doors.length)];if(!only&&r.ax=='H'&&W.clears.has(r.n))return null;const P=[],S=[];let len=0,home=null;
 const push=p=>{p.s0=len;len+=p.len;P.push(p)};let along=(d==0||d==1)?r.lo-(r.rim?EXT:0):r.hi;if(big&&!only&&r.T&&d<2)return null;home=r.rim&&(d==0||d==1);
 for(let hop=0;hop<14;hop++){const f=DIRS[d],sg=f[0]+f[1],lane=r.c+25*(r.ax=='H'?(d==0?1:-1):(d==1?-1:1));
  const at=s=>r.ax=='H'?[s,lane]:[lane,s];const list=[...w.ints.values()].filter(t=>(r.ax=='H'?t.j:t.i)===r.n&&((r.ax=='H'?t.x:t.y)-along)*sg>90).sort((a,b)=>((r.ax=='H'?a.x-b.x:a.y-b.y))*sg);
  let turn=null,from=len;for(const t of list){const c=r.ax=='H'?t.x:t.y;if(!t.wet)S.push({s:from+(c-along)*sg-84,t,dir:r.ax=='H'?'A':'B',ap:t.i+'.'+t.j+'.'+d});if(t.wet)continue;const n=road(w,r.ax=='H'?'V':'H',r.ax=='H'?t.i:t.j),nd=(d+1)%4,room=(nd<2?n.hi-(r.ax=='H'?t.y:t.x):(r.ax=='H'?t.y:t.x)-n.lo);const end=r.T&&sg>0&&t===list[list.length-1];
   if(end||!big&&!only&&room>300&&rnd()<.3){turn=[t,n,nd,c];break}}
  if(!turn){const e=sg>0?r.hi:r.lo-(r.rim?EXT:0);push({x:at(along)[0],y:at(along)[1],d,rd:r,len:Math.abs(e-along)});return{P,S,len,rimIn:home,rimOut:r.rim&&sg<0}}
  const[t,n,nd,c]=turn,g2=DIRS[nd],Px=c-25*sg,s1=Px-40*sg;push({x:at(along)[0],y:at(along)[1],d,rd:r,len:(s1-along)*sg});const a=d*PI/2,b0=at(s1);push({turn:1,cx:b0[0]-Math.sin(a)*40,cy:b0[1]+Math.cos(a)*40,a,d:nd,len:40*PI/2});
  const o=r;r=n;d=nd;const e=(r.ax=='H'?b0[0]:b0[1])+40*(g2[0]+g2[1]);along=e}
 return{P,S,len}}
function spot(r,s,hint){const P=r.P;let k=hint|0;while(k<P.length-1&&s>P[k].s0+P[k].len)k++;while(k>0&&s<P[k].s0)k--;const p=P[k],q=s-p.s0;if(p.turn){const b=p.a+q/40;return[p.cx+Math.sin(b)*40,p.cy-Math.cos(b)*40,b,k]}const f=DIRS[p.d];return[p.x+f[0]*q,p.y+f[1]*q,p.d*PI/2,k]}
let cn=1;const crnd=()=>hash(cn++,57.3);
function newCar(i){const[type,col,col2]=FLEET[i],c={id:i,type,col,col2,v:0,roll:0,max:58+hash(i,8)*16,x:0,y:0,a:0,hide:1,wait:i*.15,k:0};return c}
const place=c=>{const p=spot(c.r,c.s,c.k);c.x=p[0];c.y=p[1];c.a=p[2];c.k=p[3];const q=c.r.P[c.k];c.e=0;if(!q.turn){c.rd=q.rd;if(q.rd.rim)c.e=Math.max(0,q.rd.lo-(q.rd.ax=='H'?c.x:c.y))}while(c.si<c.r.S.length&&c.r.S[c.si].s<c.s-112)c.si++;const s=c.r.S[c.si];c.ap=s?s.ap:'end'+c.id};
/* two streets can also meet out past the edge, where there are no lights: whoever is first there goes, the other road waits */
function meetsOf(rd){if(rd.meets)return rd.meets;const o=[];if(rd.rim)for(const q of rd.ax=='H'?W.V:W.H){const p=rd.lo-q.c;if(q.wet||!q.rim||p<=0||p>=OUTL)continue;let i=1;while(i<64&&WAY[i][1]<p)i++;const A=WAY[i-1],B=WAY[i];o.push({key:rd.ax=='H'?rd.n+'.'+q.n:q.n+'.'+rd.n,e:A[0]+(B[0]-A[0])*(p-A[1])/(B[1]-A[1])})}return rd.meets=o}
function giveWay(c,all,hl){const p=c.r.P[c.k];let room=500;if(c.mt)c.mt=c.mt.filter(m=>c.s<=m.s+58+hl);if(p.turn||!p.rd.rim)return room;const H=p.rd.ax=='H',sg=p.d<2?1:-1;
 for(const m of meetsOf(p.rd)){const s=p.s0+(p.rd.lo-m.e-(H?p.x:p.y))*sg;if(s>p.s0+p.len||s<p.s0)continue;const to=s-64-hl-c.s;if(to>150||c.s>s+58+hl||c.mt&&c.mt.some(q=>q.key==m.key))continue;
  const held=all.some(o=>o!==c&&!o.hide&&o.mt&&o.mt.some(q=>q.key==m.key&&q.ax!=p.rd.ax)),full=all.some(o=>o!==c&&!o.hide&&o.rd===p.rd&&o.r.P[o.k].d==p.d&&o.v<14&&Math.abs((H?o.x-c.x:o.y-c.y)*sg-to-104-2*hl)<CAR[o.type].L/2+hl+20);
  if(to<-14||to<60&&!held&&!full)(c.mt=c.mt||[]).push({key:m.key,ax:p.rd.ax,s});else if(held||full)room=Math.min(room,Math.max(0,to))}return room}
function launch(c,cars,warm){const r=trip(W,crnd,CAR[c.type].L>96);if(!r)return 0;const s=warm?crnd()*r.len*.9:0,p=spot(r,s,0);const near=o=>o!==c&&!o.hide&&!(o.e&&o.rd!==r.P[0].rd)&&Math.hypot(o.x-p[0],o.y-p[1])<(warm?170:190);if(cars.some(near)||W.convoy.some(near))return 0;
 if(warm){for(const q of r.S)if(s>q.s-130&&s<q.s+220)return 0}else{const q=r.S[0];if(q&&q.s-CAR[c.type].L/2<34){const t=signal(q.t);if(t.sig!=q.dir||t.left<4||cars.some(o=>!o.hide&&inBox(o,q.t,60)))return 0}}c.r=r;c.s=s;c.k=0;c.si=0;c.v=46;c.mt=null;place(c);{const all=cars.concat(W.convoy);giveWay(c,all,CAR[c.type].L/2);if(c.mt&&all.some(o=>o!==c&&!o.hide&&o.mt&&o.mt.some(q=>c.mt.some(m=>q.key==m.key&&q.ax!=m.ax)))){c.mt=null;return 0}}c.hide=0;return 1}
/* is any of this car still in the junction? */
const inBox=(o,t,m)=>{const co=Math.abs(Math.cos(o.a)),si=Math.abs(Math.sin(o.a)),D=CAR[o.type];return Math.abs(o.x-t.x)<m+D.L/2*co+D.W/2*si&&Math.abs(o.y-t.y)<m+D.L/2*si+D.W/2*co};
function drive(c,dt,all){const r=c.r,hl=CAR[c.type].L/2;let room=500;
 for(let i=c.si;i<r.S.length;i++){const q=r.S[i],to=q.s-(c.s+hl);if(to<-14||to<-2&&c.v>18)continue;if(to>240)break;const t=signal(q.t);
  if(t.sig!=q.dir)room=Math.min(room,Math.max(0,to));else if(t.left<1.6&&(to>c.v*.9||c.v<34))room=Math.min(room,Math.max(0,to));
  else if(to<46)for(const o of all){if(o===c)continue;if(to>=-2&&Math.abs(Math.sin(o.a-c.a))>.5&&inBox(o,q.t,46)){room=Math.min(room,to);break}if(o.v>14)continue;const p=spot(r,q.s+hl+120,c.k),p2=spot(r,q.s+hl+190,c.k);if(Math.hypot(o.x-p[0],o.y-p[1])<44||Math.hypot(o.x-p2[0],o.y-p2[1])<44||Math.hypot(o.x-(p[0]+p2[0])/2,o.y-(p[1]+p2[1])/2)<44){room=Math.min(room,Math.max(0,to));break}}
  break}
 room=Math.min(room,Math.max(0,giveWay(c,all,hl)));
 if(c.hold!=null&&c.hold>c.s)room=Math.min(room,c.hold-c.s);
 for(const o of all){if(o===c)continue;const dx=o.x-c.x,dy=o.y-c.y;if(Math.abs(dx)+Math.abs(dy)>340||(c.e||o.e)&&c.rd!==o.rd)continue;const da=o.a-c.a,cs=Math.abs(Math.cos(da)),sn=Math.abs(Math.sin(da)),oh=CAR[o.type].L/2*cs+17*sn,near=20+(o.ap===c.ap?CAR[o.type].L/2*sn:0);
  for(let d=8;d<226;d+=12){const p=spot(r,c.s+d,c.k);if(Math.hypot(o.x-p[0],o.y-p[1])<near){if(d>10||o.s>c.s)room=Math.min(room,Math.max(0,d-hl-oh-14));break}}}
 let bend=c.max;for(let i=c.k;i<r.P.length&&i<c.k+3;i++){const p=r.P[i];if(p.turn&&c.s>p.s0-46&&c.s<p.s0+p.len+12)bend=30}
 const want=Math.min(bend,Math.sqrt(2*52*room));c.brake=want<c.v-1.5||c.v<2?1:0;c.v+=Math.max(-150*dt,Math.min(34*dt,want-c.v));if(c.v<0)c.v=0;c.s+=c.v*dt;c.roll+=c.v*dt;if(c.s>=r.len-2){c.hide=1;c.wait=.4+crnd()*2;return}place(c)}
function traffic(dt){const w=W;const all=w.cars.concat(w.convoy).filter(c=>!c.hide);
 w.cars.forEach((c,i)=>{if(c.hide){if(i<w.fleet&&(c.wait-=dt)<=0&&!launch(c,w.cars))c.wait=.5;return}drive(c,dt,all)});
 for(const c of w.convoy)if(!c.hide)drive(c,dt,all);w.convoy=w.convoy.filter(c=>!c.hide||c.due>0)}

/* ======================================================================
   PEOPLE — a walk from corner to corner, crossing only when it is theirs
   ====================================================================== */
const CORN={NW:[-1,-1],NE:[1,-1],SW:[-1,1],SE:[1,1]},OVER={NW:['NE','SW'],NE:['NW','SE'],SW:['SE','NW'],SE:['SW','NE']};
let wn=1;const wrnd=()=>hash(wn++,91);
const cornerAt=(t,c)=>[t.x+CORN[c][0]*HALF,t.y+CORN[c][1]*HALF];
function people(w,rnd){w.walkers=[];const ts=[...w.ints.values()].filter(t=>Math.abs((t.x-t.y)*KX-w.cx)<1080&&(t.x+t.y)/2>w.top-30&&(t.x+t.y)/2<w.top+640);w.hub=ts;if(!ts.length)return;
 for(let i=0;i<72;i++){const p=KIT.dressed(i),t=ts[Math.floor(hash(i,21)*ts.length)],c=['NW','NE','SW','SE'][Math.floor(hash(i,22)*4)],k=cornerAt(t,c);
  const q={o:p,id:i,t,c,x:k[0],y:k[1],v:21+hash(i,23)*9,p:hash(i,24)*6,off:(hash(i,25)-.5)*11,dx:0,dy:0,wait:0,dog:KIT.dog&&i%9==4};next(q);if(q.to){const f=hash(i,26);q.x+=(q.to[0]-q.x)*f*(q.cross?0:1);q.y+=(q.to[1]-q.y)*f*(q.cross?0:1)}w.walkers.push(q)}}
function dressed(i){const o={...FO[i%12]};if(i>=12){const h=n=>hash(i*2.3+1,n);o.c=[T1,'#E9785A','#6FA8B8','#C9A3C4',BRASS,'#7FB59A','#D8402B',CREAM][Math.floor(h(41)*8)];o.skin=Math.floor(h(42)*4);o.hair=h(43)>.93?5:Math.floor(h(44)*5);o.dot=h(45)>.7;const L=o.k=='lady',M=o.k=='man'||o.k=='coat';if(L){o.hat=['',0,'pill','sun',''][Math.floor(h(46)*5)];o.carry=['bag','shop','bag',''][Math.floor(h(47)*4)];o.cc=[CREAM,RUST,T2,BRASS][Math.floor(h(48)*4)]}if(M){o.hat=h(46)>.45?'fedora':'';o.carry=h(47)>.5?'case':'';o.hc=['#5B4A3A','#2B3A3E','#8A6A48'][Math.floor(h(48)*3)];o.c=['#3E6F8E','#8A5A44','#2F5F63','#B98B52','#6B6F8E','#C9BD98'][Math.floor(h(41)*6)]}}return o}
/* where to from this corner? along a pavement, or over the road */
function next(q){const k=CORN[q.c],T0_=q.t,ways=[],W2=W;
 const reach=(ax,n,from,sg)=>{const r=(ax=='H'?W2.H:W2.V).find(z=>z.n===n);if(!r)return null;let best=null;for(const t of W2.ints.values())if((ax=='H'?t.j:t.i)===n){const c=ax=='H'?t.x:t.y;if((c-from)*sg>90&&(!best||(c-(ax=='H'?best.x:best.y))*sg<0))best=t}if(best)return{t:best};const e=sg>0?r.hi:r.lo+(r.rim?170:0);return(e-from)*sg>90?{end:e,T:r.T&&sg>0}:null};
 {const a=reach('H',T0_.j,T0_.x,k[0]);if(a&&!a.T){if(a.t){const c=(k[0]>0?'W':'E');ways.push({t:a.t,c:(k[1]<0?'N':'S')+c})}else ways.push({out:[a.end,T0_.y+k[1]*HALF]})}}
 {const a=reach('V',T0_.i,T0_.y,k[1]);if(a&&!a.T){if(a.t){const c=(k[1]>0?'N':'S');ways.push({t:a.t,c:c+(k[0]<0?'W':'E')})}else ways.push({out:[T0_.x+k[0]*HALF,a.end]})}}
 const o=OVER[q.c];if(wrnd()<.42||!ways.length){const side=wrnd()<.5?0:1,c=o[T0_.wet?0:side];q.cross=T0_.wet?0:1;q.nc=c;q.nt=T0_;q.to=cornerAt(T0_,c);q.back=0;return}
 const z=ways[Math.floor(wrnd()*ways.length)];q.cross=0;if(z.t){q.nt=z.t;q.nc=z.c;q.to=cornerAt(z.t,z.c);q.back=0}else{const from=cornerAt(T0_,q.c),L=Math.hypot(z.out[0]-from[0],z.out[1]-from[1]),d=Math.min(1,(90+wrnd()*420)/L);q.to=[from[0]+(z.out[0]-from[0])*d,from[1]+(z.out[1]-from[1])*d];q.nt=T0_;q.nc=q.c;q.back=1}}
function stroll(q,dt,frozen){if(frozen){q.go=0;return}if(q.wait>0){q.wait-=dt;q.go=0;return}
 if(q.cross==1){const t=signal(q.t);q.dx=Math.sign(Math.round(q.to[0]-q.x));q.dy=q.dx?0:Math.sign(q.to[1]-q.y);if(t.sig!='W'||W.cars.concat(W.convoy).some(c=>!c.hide&&inBox(c,t,80))){q.go=0;return}q.cross=2}
 const dx=q.to[0]-q.x,dy=q.to[1]-q.y,v=(q.cross==2?30:q.v)*dt;if(Math.abs(dx)+Math.abs(dy)<1.5){q.go=0;if(q.back==1){q.back=2;q.to=cornerAt(q.nt,q.nc);q.wait=1+wrnd()*3;return}q.t=q.nt;q.c=q.nc;q.cross=0;next(q);return}
 if(Math.abs(dx)>1){q.dx=Math.sign(dx);q.dy=0;q.x+=q.dx*Math.min(v,Math.abs(dx))}else{q.dy=Math.sign(dy);q.dx=0;q.y+=q.dy*Math.min(v,Math.abs(dy))}q.p+=v*.30;q.go=1}
