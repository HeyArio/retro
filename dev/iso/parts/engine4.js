/* ======================================================================
   THE STAGE — who stands in front of whom, and one frame of the town
   ====================================================================== */
const behind=(a,b)=>{const p=a.x1<=b.x0+.01||a.y1<=b.y0+.01,q=b.x1<=a.x0+.01||b.y1<=a.y0+.01;if(p&&!q)return 1;if(q&&!p)return-1;if(p&&q)return 0;if(a.z0>=20!=b.z0>=20)return a.z0<b.z0?1:-1;return a.x0+a.x1+a.y0+a.y1<b.x0+b.x1+b.y0+b.y1?1:-1};
const apart=(p,q)=>p[0]>q[2]||q[0]>p[2]||p[1]>q[3]||q[1]>p[3];
let FLAT=[],STAT=[],PRV=[],COLS=new Map,DIRTY=1;
const COL=70;
/* still things are compared once; what moves is compared with its column only */
function settle(w){FLAT=[];STAT=[];for(const I of w.insts)for(const n of I.nodes)(n.flat?FLAT:STAT).push(n);for(const n of w.street)STAT.push(n);for(const n of w.railN||(w.railN=railNodes(w)))STAT.push(n);
 STAT.sort((a,b)=>a.x0+a.y0-b.x0-b.y0);const n=STAT.length;PRV=STAT.map(()=>[]);COLS=new Map;STAT.forEach((a,i)=>{a.i=i;for(let c=Math.floor(a.sb[0]/COL);c<=Math.floor(a.sb[2]/COL);c++){const l=COLS.get(c);l?l.push(i):COLS.set(c,[i])}});
 for(let i=0;i<n;i++){const a=STAT[i];for(let j=i+1;j<n;j++){const b=STAT[j];if(apart(a.sb,b.sb))continue;const r=behind(a,b);if(r>0)PRV[j].push(i);else if(r<0)PRV[i].push(j)}}DIRTY=0}
function order(mv){const n=STAT.length,m=mv.length,X=new Array(n),M=mv.map(()=>[]),add=(l,k,v)=>l[k]?l[k].push(v):l[k]=[v];const seen=new Int32Array(n).fill(-1);
 for(let k=0;k<m;k++){const a=mv[k];for(let c=Math.floor(a.sb[0]/COL);c<=Math.floor(a.sb[2]/COL);c++){const l=COLS.get(c);if(l)for(const i of l){if(seen[i]===k)continue;seen[i]=k;const b=STAT[i];if(apart(a.sb,b.sb))continue;const r=behind(a,b);if(r>0)add(X,i,k);else if(r<0)M[k].push(i)}}
  for(let j=k+1;j<m;j++){const b=mv[j];if(apart(a.sb,b.sb))continue;const r=behind(a,b);if(r>0)M[j].push(n+k);else if(r<0)M[k].push(n+j)}}
 const st=new Uint8Array(n+m),o=[];const go=i=>{if(st[i])return;st[i]=1;if(i<n){const p=PRV[i];for(let q=0;q<p.length;q++)go(p[q]);const x=X[i];if(x)for(const k of x)go(n+k);o.push(STAT[i])}else{for(const j of M[i-n])go(j);o.push(mv[i-n])}};for(let i=0;i<n+m;i++)go(i);return o}

/* ---- days out of the ordinary ------------------------------------------------- */
let SHOW=[['banner',ORNG],['band',ORNG],['float',PINK],['band',T2],['float',BRASS],['conv',ORNG]];
function guest(type,col,r,s,max){const c={id:200+W.convoy.length+Math.floor(T*7)%50,type,col,col2:CREAM,v:max*.8,roll:0,max,hide:0,wait:0,k:0,si:0,r,s,x:0,y:0,a:0,i:W.convoy.length};place(c);return c}
function events(dt){const w=W,p=S.parade,f=S.fire;
 if(p&&p.active&&!w.par&&w.main){w.par=1;w.clears.set(w.main.n,T);const r=trip(w,crnd,1,w.main,p.dir>0?0:2),r0=Math.max(0,span0(w,r));SHOW.forEach(([t,c],i)=>{const g0=guest(t,c,r,r0+60-i*112,24);g0.show=1;w.convoy.push(g0)})}
 if(w.par&&!w.convoy.some(c=>c.show)&&!(p&&p.active)){w.par=0;w.clears.delete(w.main.n)}
 const I=f&&f.phase&&f.b?w.insts.find(q=>q.u.b===f.b):null;w.burn=I;
 if(I&&!w.truck&&f.phase<3){const n=I.l.r?I.l.j+1:I.l.j,h=road(w,'H',n);if(h&&!w.clears.has(n)){const d=I.l.r?2:0,r=trip(w,crnd,1,h,d),X=I.x+80,hold=d==0?X-h.lo+(h.rim?EXT:0):h.hi-X;w.clears.set(n,T);const c=guest('fire','#D8402B',r,Math.max(40,hold-620),104);c.hold=hold;w.convoy.push(c);w.truck={c,n}}}
 if(w.truck){const c=w.truck.c;if(!I||f.phase==3)c.hold=null;if(c.hide||c.hold==null&&c.gone0==null){if(!c.hide)c.gone0=T;w.clears.delete(w.truck.n)}if(c.hide)w.truck=null}}
/* how far along a straight trip the view begins */
function span0(w,r){for(let s=0;s<r.len;s+=30){const p=spot(r,s,0);if(Math.abs((p[0]-p[1])*KX-w.cx)<760&&p[0]+p[1]>w.v0)return s-40}return 0}
function blaze(I){const m=hull0(I.t),k=I.k,z=m.h*k,x0=I.X+(m.x0-I.t.ax)*k,x1=I.X+(m.x1-I.t.ax)*k,y1=I.y+(m.y1-I.t.ay)*k,b=S.fire.burn,[a,c]=iso((x0+x1)/2,y1-14,z);
 for(let i=0;i<9;i++){const q=(T*.5+i/9)%1;Ci(a+Math.sin(i*2.1+T)*8+q*34,c-24-q*92,(6+q*22)*b,C(i%2?'#5B5560':'#7A737A',.9,+(.62*(1-q)).toFixed(2)))}
 glow('#ff8a2a',22);for(let i=0;i<7;i++){const u=(i-3)*9,h=(24+Math.sin(T*9+i*1.7)*9+hash(i,5)*16)*b,w0=8*b+2;for(const[s,col]of[[1,'#F2542D'],[.62,'#FFB03A'],[.3,'#FFF0B0']])fill(`M${a+u-w0*s} ${c+3}Q${a+u-w0*1.2*s} ${c-h*.5*s} ${a+u+Math.sin(T*7+i)*4} ${c-h*s}Q${a+u+w0*1.2*s} ${c-h*.4*s} ${a+u+w0*s} ${c+3}Z`,col)}dark();
 const t=W.truck&&W.truck.c;if(t&&t.hold!=null&&t.v<2&&Math.abs(t.hold-t.s)<8&&!still){const s=iso(t.x,t.y,34),mx0=(s[0]+a)/2,my=Math.min(s[1],c)-64;g.lineCap='round';for(const[wd,col]of[[5,C('#9FDDE4',1,.55)],[2,C('#F4FFFF',1,.9)]]){g.strokeStyle=col;g.lineWidth=wd;g.setLineDash([12,7]);g.lineDashOffset=-T*150;g.beginPath();g.moveTo(...s);g.quadraticCurveTo(mx0,my,a,c-6);g.stroke()}g.setLineDash([]);g.lineCap='butt';for(let i=0;i<6;i++){const q=(T*1.4+i/6)%1;Ci(a+(hash(i,3)-.5)*44,c-8-q*26,3+q*9,C('#EAF8F6',1,+(.6*(1-q)).toFixed(2)))}}}

/* ---- one step of town life ------------------------------------------------------ */
function live(dt){const w=W;let n=Math.max(1,Math.ceil(dt/.034));const h=dt/n;w.fleet=Math.round(15+Math.min(1,S.busy)*(FLEET.length-15));for(;n>0;n--){T+=h;traffic(h);const fr=S.whistle>0;for(const q of w.walkers)stroll(q,h,fr)}
 events(dt);const rain=S.weather[1]>.35,cold=S.weather[2]>.5,crowd=Math.round(w.walkers.length*(.42+.58*Math.min(1,S.busy))*(rain?.7:1)*(cold?.8:1)*(LIVE[2]>.6?.6:1));for(const q of w.walkers){q.vis=Math.max(0,Math.min(1,(q.vis||0)+(q.id<crowd?dt:-dt)));q.um=rain&&!q.bot;if(q.id==3)q.bot=S.robot?1:0}
 for(const b of w.boats)sail(b,dt)}

/* ---- one frame --------------------------------------------------------------------- */
const inView=(n,v)=>n.sb[0]<v[2]&&n.sb[2]>v[0]&&n.sb[1]<v[3]&&n.sb[3]>v[1];
function shiftOf(){return[800-W.cx*Z,TOP-W.top*Z]}
function drawTown(main,s,dt){S=s;S.train=s.trainLen;still=s.still;TICK++;BUDGET=(TICK<4||W.age<4)?400:7;const w=W;
 TICKER=s.ticker||'ALL QUIET';HOUR=s.hour;ROCK=s.rocket;REEL=s.reel;MUSIC=s.music;CHILL=s.month==11||s.month<2?1:0;SEASON=s.month>=8&&s.month<=10?1:s.month==11||s.month<2?2:s.month>=3&&s.month<=4?3:0;WIND=Math.min(3,Math.abs(s.gust||0));OUT=0;
 G(main);const px=main.canvas.width/VW,r=Math.max(.35,Math.min(3,Math.ceil(px*Z*1.02*20)/20));if(r!==RES){RES=r;for(const q of SPR.values())for(const k in q.c)q.c[k].width=0;SPR.clear()}
 lights(s);if(!still||w.age<1)live(Math.min(.1,dt));w.age=(w.age||0)+1;
 for(const I of w.insts){const n=lotState(I);if(n!==I.name||I.site!==I.was){const built=I.name&&I.was&&!I.site&&!I.fell;raise(I,n);if(built)I.pop=T;DIRTY=1}I.fell=I.fall;I.out=dimAt(I.ox+0);I.grow=s.grow?s.grow(800+(I.l.dx)*Z,I.l.r?.3:.05):1}
 if(DIRTY)settle(w);
 g.save();g._k=px*Z;const[tx,ty]=shiftOf();g.translate(tx,ty);g.scale(Z,Z);g.lineJoin='miter';
 const v=[-tx/Z-60,w.top-260,(VW-tx)/Z+60,w.top+(VH-TOP)/Z+40],flags=(s.extraLamps?1:0)+(s.iced?2:0)+(s.outage&&s.outage.phase==1?4:0);
 if(w.flags!==flags||w.gres!==RES){const old=SPR.get('gnd'+w.flags);if(old){for(const k in old.c)old.c[k].width=0;SPR.delete('gnd'+w.flags)}w.flags=flags;w.gres=RES}
 const gb=[v[0]-40,w.top-210,v[2]-v[0]+80,(VH-TOP)/Z+270];BUDGET+=60;blit(sprite('gnd'+flags,gb,()=>{const o=OUT;if(flags&4)OUT=1;g.save();g.beginPath();g.rect(gb[0],w.top,gb[2],gb[3]);g.clip();ground();g.restore();outskirts();OUT=o}));BUDGET-=60;
 if(s.weather[1]>.02)blit(sprite('wet',[gb[0],w.top,gb[2],gb[3]-210],wetRoads),0,0,0,s.weather[1]);
 const farC=[];for(const c of w.cars.concat(w.convoy))if(!c.hide&&c.e)farC.push(c);wayCars(farC);if(w.rail&&w.rail.rim)blit(sprite('wayrail',[wayPt(1,w.rail.c,EXT)[0]-60,w.top-230,OUTL*KX+190,330],wayRail));
 for(const n of FLAT)if(inView(n,v)&&(n.I.grow===undefined||n.I.grow>.2))drawNode(n);
 const mv=[];for(const c of w.cars.concat(w.convoy)){if(c.hide||c.e)continue;const n=carNode(c);if(inView(n,v)){beams(c);mv.push(n)}}
 for(const q of w.walkers){if(!(q.vis>.01))continue;const n=nodeOf(q,q.x+(q.dy?q.off:0),q.y+(q.dx?q.off:0),4,4,48,12,q.fn||(q.fn=t=>walker(q,t)));if(inView(n,v))mv.push(n)}
 for(const b of w.boats)if(!b.gone&&b.y+b.x>w.v0-200){const n=boatNode(b);if(inView(n,v))mv.push(n)}trainNodes(mv);
 SKYQ.length=0;const mid=s.grow?s.grow:0;for(const n of order(mv)){if(!n.mv&&!inView(n,v))continue;drawNode(n)}void mid;
 for(const f of SKYQ)f();if(w.burn&&w.burn.t&&s.fire&&s.fire.phase)blaze(w.burn);
 for(const I of w.insts)if(I.pop&&T-I.pop<1.1&&!still){const q=(T-I.pop)/1.1,[a,b]=iso(I.X+I.t.w/2,I.y-60,I.t.h*.8);g.globalAlpha=1-q;for(let i=0;i<12;i++){const u=i*TAU/12,R0=30+q*70;spark(a+Math.cos(u)*R0,b+Math.sin(u)*R0*.7-q*20,6*(1-q)+2,i%2?C(BRASS,1):C(ORNG,1),4,1.8)}g.globalAlpha=1}
 if(LIVE[2]<.6&&!still&&s.weather[1]+s.weather[2]<.5){g.globalAlpha=.07*(1-LIVE[2]);g.fillStyle='#0b4350';for(let i=0;i<3;i++){const x=v[0]-300+((T*9+i*900)%(v[2]-v[0]+700)),y=w.top+110+i*170;g.beginPath();g.ellipse(x,y,150,50,-.2,0,TAU);g.ellipse(x+110,y+18,110,40,-.2,0,TAU);g.ellipse(x-90,y+24,90,32,-.2,0,TAU);g.fill()}g.globalAlpha=1}
 g.restore();tidy()}
/* ---- the plug the simulation puts in ------------------------------------------------- */
function fit2(vh,groundY){VH=groundY;TOP=vh*(vh<480?.3:.285);Z=Math.max((groundY-TOP)/531,.5);TOP+=vh*.07;return TOP-(OUTH-12)*Z}
/* ======================================================================
   THE AGES — 1958 is built in; every other age is a file of its own
   (js/iso/<age>.js) that hands over a kit: palette, plots, people, traffic
   ====================================================================== */
const PAL0={INK,T0,T1,T2,T3,MINT,CREAM,SAND,BRASS,ORNG,PINK,CYAN,RUST};
const KITS={};
KITS.atompunk={pal:PAL0,sk:SK,hair:HAIR,gl:GL,TPL,TALL,MID,FO,dressed,fleet:FLEET,cars:CAR,car,street:['hydrant','mail','bench','phone','news','hydrant','bench','mail'],prop,lamp,post:()=>{R(-1.4,-20,2.8,20,C(T0,.85),1);Ci(0,-21,3,C(BRASS,.95))},signal:signalArt,tree:tree0,dog,robot,umb:UMB,gr:GR0,rim,boat:BOAT,beam:beamArt,pylon:pylonArt,halt:haltArt,train:trainArt,show:SHOW,decked:DECKED,light:STN};
KIT=KITS.atompunk;
const API={};                                      // what an age may draw with; filled in by the build
function wear(name){const k=KITS[name];KIT=k;({INK,T0,T1,T2,T3,MINT,CREAM,SAND,BRASS,ORNG,PINK,CYAN,RUST}={...PAL0,...k.pal});SK=k.sk;HAIR=k.hair;GL=k.gl;TPL=k.TPL;TALL=k.TALL;MID=k.MID;FO=k.FO;FLEET=k.fleet;CAR=k.cars;GR=k.gr;UMB=k.umb;SHOW=k.show;DECKED=k.decked;STN=k.light;HEAR=k.hear||null;NT=GR.night||[.25,.36,.47,6,13,30];memo.clear()}
/* an age reports for duty; whatever it leaves out it borrows from 1958 */
function enrol(name,build){const was=Object.keys(KITS).find(n=>KITS[n]===KIT),own=TPL,base=KITS.atompunk;let hear=null;TPL={};try{const k=build(API,f=>{hear=f});for(const n of['home0','home1','home2','home3','home4','home5','park','lido','ball','orchard','garden','tower','drivein','R.saucer','R.rocket','R.atom','L.saucer','L.rocket','L.atom','L.wheel',...k.TALL,...k.MID])if(!TPL[n])throw new Error('iso '+name+': no plot '+n);
  KITS[name]={...base,decked:{},...k,TPL,hear,gr:{...GR0,...k.gr},prop:{...k.prop},boat:{...BOAT,...k.boat}};if(hear)hear(g)}finally{TPL=own;cur=null}void was}
window.MUNICITRON_ISO={
 horizon:fit2,
 has:n=>!!KITS[n],
 kit:enrol,
 plan(o,first){wear(o.era||'atompunk');for(const n of STAT.concat(FLAT))if(n.p){n.p.lc=n.p.lx=null}EPM='';T=0;cn=1;wn=1;S=first;SPR.clear();DIRTY=1;planTown(o);for(let i=0;i<15;i++)launch(W.cars[i],W.cars,1);W.cars.forEach((c,i)=>{if(!c.hide)c.wait=0});for(const q of W.walkers)q.vis=q.id<40?1:0},
 draw:drawTown,
 forget(){SPR.clear();RES=0;EPM='';if(!W)return;for(const o of W.cars.concat(W.convoy,W.walkers))o.st=null;for(const n of STAT.concat(FLAT))if(n.p){n.p.lc=n.p.lx=null;if(n.p.lb===0)delete n.p.lb}W.railN=null;DIRTY=1},
 at:b=>{const I=W&&W.insts.find(q=>q.u.b===b);if(!I)return null;const[tx,ty]=shiftOf(),[a,c]=iso(I.X+80,I.y-60);return[tx+a*Z,ty+c*Z]},
 /* for the workbench: one drawing on a sheet of paper */
 stamp(c,name,x,y,k,L,t=1.3){const keep=g,o=TPL[name],[a,b]=iso(o.ax,o.ay);G(c);g._k=k;setLight(...L);g.save();g.translate(x,y);g.scale(k,k);g.translate(-a,-b);const P=o.parts.filter(p=>!p.flat),done=new Set,go=p=>{if(done.has(p))return;done.add(p);for(const q of P)if(q!==p&&behind(q,p)>0)go(q);one(p)},one=p=>{if(p.tree!=null){g.save();g.translate(...iso(p.tx,p.ty));KIT.tree(p.tree%20,SEASON);g.restore()}else{if(p.draw)p.draw();if(p.live)p.live(t)}};o.parts.filter(p=>p.flat).forEach(one);P.forEach(go);g.restore();G(keep);setLight(...LIVE)},
 debug:()=>({wayPt,API,G,setLight,LIVE,W,T,SPR,STAT,FLAT,spot,CAR,KIT,KITS,signal,step(dt){live(dt)},Z,TOP,TPL})
};
