/* ======================================================================
   THE OUTSKIRTS — past the last corner the streets run on, narrowing,
   between houses and trees until they are lost at the horizon. A road is
   straight in the plan; wayAt() says how far up the paper it has got and
   how small things are there.
   ====================================================================== */
const hm=(a,b,t)=>'#'+mx(hx(a),hx(b),t).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const OUTL=210,OUTH=OUTL*KY,WAY=(()=>{const n=64,t=[[0,0,1]],k=q=>1-.9*Math.pow(q,1.5);let e=0;for(let i=1;i<=n;i++){e+=OUTL/n/k((i-.5)/n);t.push([e,OUTL*i/n,k(i/n)])}return t})(),EXT=WAY[64][0];
function wayAt(e){if(e<=0)return[e,1];let a=0,b=64;while(b-a>1){const m=a+b>>1;WAY[m][0]<=e?a=m:b=m}const A=WAY[a],B=WAY[b],u=Math.min(1,(e-A[0])/(B[0]-A[0]));return[A[1]+(B[1]-A[1])*u,A[2]+(B[2]-A[2])*u]}
/* a point e beyond the last corner of a road, v to its side */
function wayPt(H,c,e,v=0){const lo=W.v0-c,[p,k]=wayAt(e),b=H?iso(lo-p,c):iso(c,lo-p),d=H?iso(0,v):iso(v,0);return[b[0]+d[0]*k,b[1]+d[1]*k,k]}
/* every street that reaches the edge of the drawing where it can be seen */
function waysOut(w){if(w.ways)return w.ways;const o=[],add=(H,c,wet)=>{const x=wayPt(H,c,0)[0]-w.cx;if(Math.abs(x)<1500)o.push({H,c,wet,x})};for(let j=-6;j<=6;j++)if(!(w.sea<0&&j>w.q))add(1,380+PY*j,0);for(let i=-7;i<=7;i++)if(!(w.sea>0&&i>w.q))add(0,450+PX*i,i===w.river);return w.ways=o}
function wayBand(r,a,b,c,e0=-90,e1=EXT){const L=[],R1=[],n=e1-e0>200?26:3;for(let i=0;i<=n;i++){const e=e0+(e1-e0)*i/n,p=wayPt(r.H,r.c,e,a),q=wayPt(r.H,r.c,e,b);L.push([p[0],p[1]]);R1.unshift([q[0],q[1]])}poly(L.concat(R1),c)}
/* is this spot, h above the town's edge, clear of every road and of the water? */
function wayClear(w,x,h,m){const q=h/OUTH,k=1-.9*Math.pow(q,1.5);for(const r of waysOut(w)){const cx=w.cx+r.x+(r.H?-1:1)*OUTL*KX*q;if(Math.abs(x-cx)<136*k+m)return 0}if(w.sea){const s=w.cx+quayRim(w)+(w.sea>0?1:-1)*OUTL*KX*q;if((x-s)*w.sea>-m-30)return 0}return 1}
const quayRim=w=>{const Q=quay(w);return(w.sea>0?iso(Q,w.v0-Q):iso(w.v0-Q,Q))[0]-w.cx};
function stampLot(name,x,y,k){const o=TPL[name];if(!o)return;const[a,b]=iso(o.ax+o.w/2,o.ay-60);g.save();g.translate(x,y);g.scale(k,k);g.translate(-a,-b);
 const P=o.parts.filter(p=>!p.flat),done=new Set,one=p=>{if(p.tree!=null){g.save();g.translate(...iso(p.tx,p.ty));KIT.tree(p.tree%20,SEASON);g.restore()}else if(p.draw)p.draw()},go=p=>{if(done.has(p))return;done.add(p);for(const q of P)if(q!==p&&behind(q,p)>0)go(q);one(p)};o.parts.filter(p=>p.flat).forEach(one);P.forEach(go);g.restore()}
function outskirts(){const w=W,near=[...w.ints.values()].filter(t=>Math.abs(t.x+t.y-w.v0)<330).map(t=>(t.x-t.y)*KX),nearX=x=>{let d=9;for(const c of near)d=Math.min(d,(Math.abs(x-c)-190)/80);return Math.max(0,Math.min(1,d))},y0=w.top,L=w.cx-1400,far=OUTH-3,hz=GR.haze||GR.walk;
 // the land, in three flat steps toward the air
 const land=(h,am,ph,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(L,y0+3);for(let x=L;x<=L+2800;x+=40)g.lineTo(x,y0-h-Math.sin(x*.0061+ph+w.seed%7)*am-Math.sin(x*.0137+ph)*am*.5);for(let x=L+2800;x>=L;x-=20)g.lineTo(x,y0+(h<OUTH*.3?3+(10+Math.sin(x*.021+w.seed%5)*7+Math.sin(x*.053)*4)*nearX(x):3));g.fill()};
 g.save();g.translate(w.cx,y0-far);g.scale(.72,.72);g.translate(-w.cx,-y0-3);KIT.rim();g.restore();
 land(far-2,0,0,Ct(hm(GR.grass,hz,.42),.9));land(OUTH*.62,7,1,Ct(hm(GR.grass,hz,.2),.9));land(OUTH*.27,6,3,Ct(GR.grass,.9));
 // water runs on to the far shore
 if(w.sea){const s=w.sea,Y=y0+36,X=w.cx+quayRim(w),q=(o,y)=>[X+s*((y0-y)*KX/KY+o),y],T2=y0-far+2,e=w.cx+s*1500,quad=(o0,o1,c,k=.1)=>poly([q(o0,Y),q(o0*k,T2),o1===null?[e,T2]:q(o1*k,T2),o1===null?[e,Y]:q(o1,Y)],c);quad(0,null,C(S.iced?GR.ice:GR.sea,1));quad(0,30*KX,C(GR.stone,LX+.14));quad(30*KX,120*KX,C(S.iced?GR.ice2:GR.deep,1),.25)}
 const O=waysOut(w),dry=O.filter(r=>!r.wet),wk=Ct(GR.walk,.8),lip=Ct(GR.lip,.5),rd=C(GR.road,1,1,.22),dk=C(GR.gut,1,1,.2);
 for(const r of O)if(r.wet){wayBand(r,-75,75,wk,-62);wayBand(r,-50,50,C(S.iced?GR.ice:GR.sea,1));wayBand(r,-50,-37,C(GR.stone,LX+.12));wayBand(r,-37,-22,C(S.iced?GR.ice2:GR.deep,1))}
 for(const r of dry)wayBand(r,-75,75,wk,-62);for(const r of dry)wayBand(r,-53,52,lip,-72);for(const r of dry)wayBand(r,-50,50,rd,-82);for(const r of dry)wayBand(r,-50,-46,dk);
 if(GR.dash)for(const r of dry)for(let e=6;e<EXT-40;e+=34)wayBand(r,-1.4,1.4,midC(),e,e+18);
 // who lives out here: far ones first
 const it=[];for(const[h,gap,k]of[[OUTH*.84,74,.3],[OUTH*.6,150,.46],[OUTH*.3,270,.62]])for(let i=0;i*gap<2600;i++){const x=L+60+i*gap+hash(i,h)*gap*.5;if(hash(i,h+3)<.72&&wayClear(w,x,h,150*k))it.push([x,y0-h,k,'home'+Math.floor(hash(i,h+7)*6)])}
 for(const[h,gap,k]of[[OUTH*.9,17,.24],[OUTH*.72,34,.36],[OUTH*.46,52,.54],[OUTH*.18,60,.74],[OUTH*.03,29,.86]])for(let i=0;i*gap<2700;i++){const x=L+i*gap+hash(i,h+1)*gap*.7;if(hash(i,h+2)<.8&&wayClear(w,x,h,9*k))it.push([x,y0-h+hash(i,h+4)*5,k,Math.floor(hash(i,h+5)*20)])}
 it.sort((a,b)=>a[1]-b[1]);for(const[x,y,k,n]of it){if(typeof n=='string'){stampLot(n,x,y,k);continue}g.save();g.translate(x,y);g.scale(k,k);KIT.tree(n,SEASON);g.restore()}}
/* what drives out there, and the overhead line that goes with it */
function wayCars(list){list.sort((a,b)=>b.e-a.e);for(const c of list){const r=c.rd,H=r.ax=='H',[a,b,k]=wayPt(H,r.c,c.e,(H?c.y:c.x)-r.c),[x,y]=iso(c.x,c.y);g.save();g.translate(a,b);g.scale(k,k);g.translate(-x,-y);carArt(c,T);g.restore()}}
const wayEnd=e=>Math.max(0,Math.min(1,(EXT-e)/70));
function wayRail(){const w=W,r=w.rail;if(!r||!r.rim)return;const L=[];for(let k=Math.floor((r.lo-450)/RP)+1;;k--){const x=450+k*RP+RP/2,e=r.lo-x;if(e<=0)continue;if(e>EXT-10)break;L.push([k,e])}
 for(const[k,e]of L.reverse()){const[a,b,s]=wayPt(1,r.c,e);g.save();g.translate(a,b);g.scale(s,s);if(((k%4)+4)%4==2)KIT.pylon();KIT.beam(RP);g.restore()}}
/* rain lies on the far streets too: one shape, so that it is no darker where two of them meet */
function wayWet(){const w=W;g.save();g.beginPath();g.rect(w.cx-4000,w.top-OUTH-4,8000,OUTH+4);g.clip();g.beginPath();for(const r of waysOut(w)){if(r.wet)continue;const L=[],R1=[];for(let i=0;i<=26;i++){const e=-160+(EXT+160)*i/26,p=wayPt(r.H,r.c,e,-75),q=wayPt(r.H,r.c,e,75);L.push(p);R1.unshift(q)}const P=L.concat(R1);if(r.H)P.reverse();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}g.fillStyle='rgba(12,52,66,.3)';g.fill('nonzero');g.restore()}
