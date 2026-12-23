/* ======================================================================
   LIGHT AND PAINT — still things are painted once per light and stamped;
   between two lights the two paintings are laid over one another
   ====================================================================== */
/* midnight, dawn, morning, noon, afternoon, dusk, evening, night: shares of day, dusk, night */
let STN=[[0,0,1],[.45,.55,0],[1,0,0],[1,0,0],[.8,.2,0],[0,1,0],[0,.3,.7],[0,0,1]];
let RES=1,RWANT=0,TICK=0,MIXL=[],PRE=[],LIVE=[1,0,0,0],EPM='',BUDGET=0,SEASON=0,SKYQ=[],still=false,S=null;
const SPR=new Map;
const lid_=(d,k,n,s,x)=>d.toFixed(2)+k.toFixed(2)+s+(x?'x':'');
function lights(s){const m=new Map,snow=s.weather[2],put=(q,w,sn)=>{if(w<.012)return;const id=lid_(q[0],q[1],q[2],sn),o=m.get(id);if(o)o.w+=w;else m.set(id,{id,d:q[0],k:q[1],n:q[2],s:sn,w})};
 let sum=0;for(const w of s.time)sum+=w;const e=Math.min(1,s.ecl*.9),both=(q,w)=>{put(q,w*(1-snow),0);put(q,w*snow,1)};s.time.forEach((w,i)=>both(STN[i],w/sum*(1-e)));if(e>.01)both([0,.15,.85],e);
 let L=[...m.values()].sort((a,b)=>b.w-a.w).slice(0,3),t=0;for(const o of L)t+=o.w;let d=0,k=0,sn=0;for(const o of L){o.w/=t;d+=o.d*o.w;k+=o.k*o.w;sn+=o.s*o.w}MIXL=L;
 const q=v=>Math.round(v*8)/8;d=q(d);k=Math.min(1-d,q(k));LIVE=[d,k,1-d-k,Math.round(sn*4)/4];EPM=LIVE.join();setLight(...LIVE);
 const g0=STN[s.timeTo],sn1=s.weatherTo==2?1:0;PRE=[{id:lid_(...g0,sn1),d:g0[0],k:g0[1],n:g0[2],s:sn1}]}
/* a sprite: where it sits, how to draw it, and its paintings by light */
function sprite(key,b,draw){let s=SPR.get(key);if(!s)SPR.set(key,s={L:b[0],T:b[1],w:b[2],h:b[3],draw,c:{}});s.seen=TICK;return s}
function paint(s,L,out){const id=L.id+(out?'x':''),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(s.w*RES));c.height=Math.max(1,Math.ceil(s.h*RES));const keep=g,o=OUT;G(c.getContext('2d'));g._k=RES;g.setTransform(RES,0,0,RES,-s.L*RES,-s.T*RES);setLight(L.d,L.k,L.n,L.s);OUT=out?1:0;s.draw();G(keep);OUT=o;setLight(...LIVE);c.at=TICK;return s.c[id]=c}
function layer(s,L,out){const id=L.id+(out?'x':''),c=s.c[id];if(c){c.at=TICK;return c}if(BUDGET<=0)return null;const t=performance.now(),p=paint(s,L,out);BUDGET-=performance.now()-t;return p}
function blit(s,x=0,y=0,out=0,al=1){let base=0,any=0;for(const L of MIXL){const c=layer(s,L,out);if(!c)continue;const a=base?L.w/(base+L.w):1;base+=L.w;any=1;if(a*al<1)g.globalAlpha=a*al;g.drawImage(c,s.L+x,s.T+y,c.width/RES,c.height/RES);if(a*al<1)g.globalAlpha=1}
 if(!any){let c=null;for(const k in s.c)if(!c||s.c[k].at>c.at)c=s.c[k];c=c||paint(s,MIXL[0],out);if(al<1)g.globalAlpha=al;g.drawImage(c,s.L+x,s.T+y,c.width/RES,c.height/RES);g.globalAlpha=1}}
function tidy(){for(const s of SPR.values()){if(s.seen>TICK-3)for(const L of PRE){if(BUDGET>0&&!s.c[L.id])layer(s,L,0)}if(TICK%180==0)for(const k in s.c)if(s.c[k].at<TICK-900){s.c[k].width=0;delete s.c[k]}}}
/* signs, bulbs and fidgets: a little cel each, repainted in turn */
let NTH=0;
function extent(p){if(p.idle){const[a,b]=iso(...p.idle);p.k=NTH++;return p.lb=[a-34,b-88,68,96]}
 const c=document.createElement('canvas'),q=.4,b=[p.sb[0]-50,p.sb[1]-50,p.sb[2]+50,p.sb[3]+20];c.width=Math.ceil((b[2]-b[0])*q);c.height=Math.ceil((b[3]-b[1])*q);const keep=g,o=OUT;G(c.getContext('2d',{willReadFrequently:true}));g._k=q;OUT=0;g.setTransform(q,0,0,q,-b[0]*q,-b[1]*q);const was=[CHILL,MUSIC,ROCK];ROCK={phase:0,t:0,y:0};for(const v of[0,1])for(CHILL=0;CHILL<2;CHILL++){MUSIC=v*9;setLight(1-v,0,v,0);for(let i=0;i<6;i++)p.live(i*1.37+.3)}[CHILL,MUSIC,ROCK]=was;setLight(...LIVE);OUT=o;G(keep);
 const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}p.k=NTH++;return p.lb=x1<0?0:[b[0]+x0/q-8,b[1]+y0/q-8,(x1-x0)/q+18,(y1-y0)/q+18]}
function cel(p,t,x,y,out){if(p.id==='L.rocket'&&ROCK.phase){g.save();g.translate(x,y);p.live(t);g.restore();return}if(p.lb===undefined){if(BUDGET<=0){g.save();g.translate(x,y);p.live(t);g.restore();return}const q=performance.now();extent(p);BUDGET-=performance.now()-q}const b=p.lb;if(!b)return;const key=out?'lx':'lc',c=p[key]||(p[key]=document.createElement('canvas'));
 if(c.res!==RES||(TICK+p.k)%4==0&&c.tick!==TICK){const w=Math.ceil(b[2]*RES),h=Math.ceil(b[3]*RES);if(c.res!==RES){c.width=w;c.height=h;c.res=RES}c.tick=TICK;const keep=g;G(c.getContext('2d'));g._k=RES;OUT=out?1:0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(RES,0,0,RES,-b[0]*RES,-b[1]*RES);p.live(t);G(keep);OUT=0}
 g.drawImage(c,b[0]+x,b[1]+y,c.width/RES,c.height/RES)}
/* things that move are painted once per pose into a strip */
function pose(o,key,n,f,b,x,y,draw){const st=o.st||(o.st={c:document.createElement('canvas')}),w=Math.ceil(b[2]*RES),h=Math.ceil(b[3]*RES);
 if(st.key!==key||st.res!==RES||st.ep!==EPM&&(TICK+o.id)%6==0){st.key=key;st.res=RES;st.ep=EPM;st.c.width=w*n;st.c.height=h;st.d=[]}
 if(!st.d[f]){st.d[f]=1;const keep=g;G(st.c.getContext('2d'));g._k=RES;g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(f*w,0,w,h);g.clip();g.setTransform(RES,0,0,RES,f*w-b[0]*RES,-b[1]*RES);draw();g.restore();G(keep)}
 g.drawImage(st.c,f*w,0,w,h,x+b[0],y+b[1],w/RES,h/RES)}

/* ======================================================================
   LOTS — which drawing stands on each, and how far it has got
   ====================================================================== */
const easeIO=q=>q*q*(3-2*q);
function lotState(I){const u=I.u,b=u.b;I.p=1;I.site=0;I.fall=0;if(u.tpl)return u.tpl;
 if(u.mark){const L=S.landmarks.find(l=>l.kind==u.mark);if(L&&L.commissioned){I.p=L.progress;I.site=I.p<1?1:0;I.sq=L.sq?L.sq.x:0;return'L.'+u.mark}return u.mark=='wheel'?'drivein':'R.'+u.mark}
 if(!b)return u.old;I.sq=b.sq?b.sq.x:0;I.sk=b.sk?b.sk.x:0;const k=u.two&&!b.next?u.k[1]:u.k[0];if(b.progress<=0&&!b.rising&&!b.demolishing)return u.old;I.p=b.progress;I.site=b.progress<1||b.demolishing?1:0;I.fall=b.demolishing?1:0;return k}
const hull0=t=>t.parts.reduce((a,p)=>p.draw&&!p.flat&&!p.tree&&(!a||(p.x1-p.x0)*(p.y1-p.y0)*Math.sqrt(p.h)>(a.x1-a.x0)*(a.y1-a.y0)*Math.sqrt(a.h))?p:a,null);
function raise(I,name){const t=TPL[name];I.name=name;I.t=t;I.k=t.k;const slot=t.wide?330:178,X=I.x+Math.max(0,(slot-t.w*t.k)/2)*(t.wide?1.4:1),Y=I.y,[a,b]=iso(X,Y),[c,d]=iso(t.ax,t.ay);I.ox=a-c*t.k;I.oy=b-d*t.k;I.X=X;
 const at=p=>({p,I,x0:X+(p.x0-t.ax)*t.k,x1:X+(p.x1-t.ax)*t.k,y0:Y+(p.y0-t.ay)*t.k,y1:Y+(p.y1-t.ay)*t.k,z0:p.z0,h:p.h*t.k,wx:p.wx,flat:p.flat,sb:[p.sb[0]*t.k+I.ox,p.sb[1]*t.k+I.oy,p.sb[2]*t.k+I.ox,p.sb[3]*t.k+I.oy]});
 I.nodes=[];I.was=I.site;if(!I.site){I.nodes=t.parts.map(at);return}
 const m=hull0(t),n=at(m);I.main=n;n.site=1;n.h+=40;n.sb=[n.sb[0]-20,n.sb[1]-70,n.sb[2]+20,n.sb[3]+14];I.nodes.push({I,dirt:1,flat:1,x0:I.x,y0:Y-148,x1:I.x+slot,y1:Y,z0:0,h:1,sb:bounds({x0:I.x,y0:Y-148,x1:I.x+slot,y1:Y,h:1})},n);
 const cx=n.x0+6,cy=n.y0-9,cr={I,crane:1,x0:cx-4,y0:cy-4,x1:cx+4,y1:cy+4,z0:0,h:m.h+90,cx,cy,wx:120};cr.sb=bounds(cr);I.cr=cr;I.nodes.push(cr)}
/* anything without a flat roof goes up inside a cage of scaffolding */
let DECKED={slab:1,flats:1,brick:1,news:1,store:1,fire:1,school:1,rows:1};
function drawCaged(n){const I=n.I,m=n.p,H=m.h,z=Math.max(2,H*easeIO(I.p)),x0=m.x0-3,y0=m.y0-3,x1=m.x1+3,y1=m.y1+3,s=C(BRASS,.95),sd=C(BRASS,.6),top=Math.min(H+6,z+16),B=iso(x0,y0),L=iso(x0,y1),Rr=iso(x1,y0);
 g.save();g.translate(I.ox,I.oy);g.scale(I.k,I.k);if(I.fall)g.translate(Math.sin(T*46)*1.1,0);
 const nx=Math.max(2,Math.round((x1-x0)/30)),ny=Math.max(2,Math.round((y1-y0)/30)),wall=(a,b,c,d,k,col)=>{for(let i=0;i<=k;i++){const u=i/k,p=a+(c-a)*u,q=b+(d-b)*u;line3([[p,q,0],[p,q,top]],col,1.3)}for(let h=18;h<top;h+=18)line3([[a,b,h],[c,d,h]],col,1.1)};
 wall(x0,y0,x1,y0,nx,sd);wall(x0,y0,x0,y1,ny,sd);
 g.save();g.beginPath();const cy=iso((x0+x1)/2,(y0+y1)/2)[1]-z;g.rect(L[0]-80,cy,Rr[0]-L[0]+160,z+240);g.clip();part(m,0,0,I.out);g.restore();void B;
 const lv=Math.max(0,Math.floor(z/18)*18),pl=C('#C08A55',1),pd=C('#C08A55',.6);p3([[x0,y1-7,lv],[x1,y1-7,lv],[x1,y1,lv],[x0,y1,lv]],pl);p3([[x1-7,y0,lv],[x1,y0,lv],[x1,y1,lv],[x1-7,y1,lv]],pl);p3([[x0,y1,lv-2.4],[x1,y1,lv-2.4],[x1,y1,lv],[x0,y1,lv]],pd);p3([[x1,y1,lv-2.4],[x1,y0,lv-2.4],[x1,y0,lv],[x1,y1,lv]],pd);
 for(const[a,b,i]of[[x0+(x1-x0)*.35,y1-3,0],[x1-3,y0+(y1-y0)*.4,1]]){const[p,q]=iso(a,b,lv);g.save();g.translate(p,q);person({k:'work',c:i?CREAM:ORNG,c2:'#3E6F8E',hat:'cap',hc:BRASS,skin:i*2,m:i?-1:1,front:0,arm:1.2+Math.sin(T*5+i)*.6},T);g.restore()}
 wall(x0,y1,x1,y1,nx,s);wall(x1,y0,x1,y1,ny,s);g.restore();dust(n)}
/* floors go up one at a time; a wall appears no faster than its floor */
function drawSite(n){if(!DECKED[n.I.name])return drawCaged(n);const I=n.I,m=n.p,t=I.t,H=m.h,nf=Math.max(3,Math.round(H/16)),q=Math.min(nf,I.p*nf),f=Math.floor(q),z=Math.min(H,(f+easeIO(Math.min(1,(q-f)*1.5)))*H/nf),x0=m.x0,y0=m.y0,x1=m.x1,y1=m.y1;
 g.save();g.translate(I.ox,I.oy);g.scale(I.k,I.k);if(I.fall)g.translate(Math.sin(T*46)*1.1,0);
 if(z>1){g.save();g.beginPath();[[x0,y1,z],[x1,y1,z],[x1,y0,z],[x1,y0,-20],[x1,y1,-34],[x0,y1,-20]].forEach((p,i)=>{const a=iso(...p);i?g.lineTo(...a):g.moveTo(...a)});g.closePath();g.clip();part(m,0,0,I.out);g.restore()}
 if(I.p<.985){p3([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],C(I.fall?'#8F8468':'#D3C7A2',1));line3([[x0,y1,z],[x1,y1,z],[x1,y0,z]],C(I.fall?'#6F6650':CREAM,1),1.6);const up=I.fall?9:17,k=C(I.fall?'#6F6650':RUST,.8);
  if(I.fall)for(let i=0;i<9;i++){const a=x0+hash(i,1)*(x1-x0-12),b=y0+hash(i,2)*(y1-y0-10);box(a,b,z,a+6+hash(i,3)*9,b+5+hash(i,4)*8,z+3+hash(i,5)*up,'#B8AC8A')}
  else{for(let i=0;i<4;i++)for(let j=0;j<3;j++){const a=x0+4+(x1-x0-8)*i/3,b=y0+4+(y1-y0-8)*j/2;line3([[a,b,z],[a,b,z+up]],k,2)}for(let j=0;j<3;j++){const b=y0+4+(y1-y0-8)*j/2;line3([[x0+4,b,z+up],[x1-4,b,z+up]],k,1.8)}for(let i=0;i<4;i++){const a=x0+4+(x1-x0-8)*i/3;line3([[a,y0+4,z+up],[a,y1-4,z+up]],k,1.8)}
   const s=C(BRASS,.9),lo=Math.max(0,z-46);for(let a=x0+4;a<=x1-2;a+=(x1-x0-8)/5)line3([[a,y1+5,lo],[a,y1+5,z+7]],s,1.2);for(let h=lo;h<=z+4;h+=15)line3([[x0+2,y1+5,h],[x1-2,y1+5,h]],s,1.2);
   for(const[u,v,i]of[[.3,.7,0],[.72,.4,1]]){const[a,b]=iso(x0+(x1-x0)*u,y0+(y1-y0)*v,z);g.save();g.translate(a,b);person({k:'work',c:i?CREAM:ORNG,c2:'#3E6F8E',hat:'cap',hc:BRASS,skin:i*2,m:i?-1:1,front:1,arm:1.2+Math.sin(T*5+i)*.6},T);g.restore()}}}
 g.restore();dust(n)}
function dust(n){const I=n.I,n1=I.fall?16:7,sp=I.fall?1:.45;if(!still)for(let i=0;i<n1;i++){const q2=(T*(I.fall?.7:.4)+hash(i,7))%1,e=i%2,a=e?n.x0+(n.x1-n.x0)*hash(i,8):n.x1+4,b=e?n.y1+4:n.y0+(n.y1-n.y0)*hash(i,9),[c,d]=iso(a,b,q2*24*sp);Ci(c+(e?-1:1)*q2*18,d,(5+q2*17)*sp+2,C('#E3D7B6',1,+(.75*(1-q2)*Math.min(1,q2*8)).toFixed(2)),(4+q2*12)*sp+1.4)}}
function drawCrane(n){const I=n.I,H=I.main.p.h*I.k+58,z=H,[a,b]=iso(n.cx,n.cy),q=GR.crane||[BRASS,ORNG],k=C(q[0],.95),kd=C(q[0],.6);if(q[2]){ln([[a-17,b+3],[a,b-z]],kd,3.6);ln([[a+17,b+3],[a,b-z]],kd,3.6);ln([[a,b+2],[a,b-z-10]],k,5);Ci(a,b-20,15,C(q[1],.9));Ci(a,b-20,11.5,C(q[0],.6));for(let i=0;i<4;i++){const u=i*PI/4;ln([[a-Math.cos(u)*13,b-20-Math.sin(u)*13],[a+Math.cos(u)*13,b-20+Math.sin(u)*13]],C(q[1],.9),1.6)}SKYQ.push(()=>jib(n,z));return}ln([[a-3.4,b],[a-3.4,b-z]],k,1.8);ln([[a+3.4,b+1],[a+3.4,b-z]],kd,1.8);for(let y=0;y<z-8;y+=9)ln([[a-3.4,b-y],[a+3.4,b-y-9],[a+3.4,b-y]],k,.9);R(a-6,b-z-9,12,10,C(q[1],.95),1.5);R(a-4,b-z-7,5,5,E('#A9D9D6','#ffe6a4'));SKYQ.push(()=>jib(n,z))}
function jib(n,z){const I=n.I,q=1.05+Math.sin(T*.55+I.id)*.8,c=Math.cos(q),s=Math.sin(q),P=(r,h=0)=>iso(n.cx+c*r,n.cy+s*r,z+4+h),k=C((GR.crane||[BRASS])[0],.95),wood=(GR.crane||[])[2];if(wood){ln([P(-34,-6),P(108,26)],k,4.4);ln([P(-34,-6),P(0,20),P(108,26)],C(INK,.8),1)}else{ln([P(-38),P(118)],k,2.4);ln([P(-30,9),P(96,7)],k,1.4);for(let r=-30;r<100;r+=11)ln([P(r,0),P(r+5.5,8),P(r+11,0)],k,.8);ln([P(-38),P(0,20),P(112)],C(INK,.8),.9);ln([P(0,0),P(0,20)],k,2)}{const w=P(-34);R(w[0]-6,w[1]-1,12,11,C(INK,.9),1)}
 const r=62+Math.sin(T*.8+I.id*2)*26,h=P(r),drop=z*(1-I.p*.72)*(.55+.12*Math.sin(T*.9)),e=[h[0]+Math.sin(T*1.7)*2.4,h[1]+Math.max(16,drop)];ln([h,e],C(INK,.8),1);if(I.fall)Ci(e[0]+Math.sin(T*3.4)*16,e[1]+5,7.5,C('#33454A',.95));else{ln([[e[0]-13,e[1]+8],[e[0],e[1]],[e[0]+13,e[1]+8]],C(INK,.8),.8);R(e[0]-17,e[1]+7,34,4.4,C(RUST,.95))}Ci(P(0,22)[0],P(0,22)[1],2,Math.sin(T*4)>0?'#ff6b4a':C(RUST,1))}

/* one part of a lot: its painting, then whatever moves on it */
function part(p,x,y,out){if(p.tree!=null){const s=sprite('T'+p.tree%20+'.'+SEASON,[-34,-72,70,80],()=>KIT.tree(p.tree%20,SEASON)),[a,b]=iso(p.tx,p.ty);sway(s,a+x,b+y,p.tx+x);return}
 if(p.draw)blit(sprite(p.key||(p.key=cur0(p)),[p.sb[0]-10,p.sb[1]-6,p.sb[2]-p.sb[0]+20,p.sb[3]-p.sb[1]+12],p.draw),x,y,out);if(p.live)cel(p,T,x,y,out)}
let KEYN=0;const cur0=p=>'P'+(KEYN++)+p.id;
function sway(s,x,y,ph){if(still){blit(s,x,y);return}g.save();g.translate(x,y);g.transform(1,0,Math.sin(T*1.1+ph*.03+y*.02)*.03*(1+WIND)+Math.sin(T*2.7+ph)*.012,1,0,0);blit(s);g.restore()}
let WIND=0;
function drawNode(n){if(n.site)return drawSite(n);if(n.crane)return drawCrane(n);if(n.dirt)return dirt(n);
 if(n.p){const I=n.I;if(I.k!==1||I.sq||I.sk){g.save();g.translate(I.ox,I.oy);g.scale(I.k,I.k);if((I.sq||I.sk)&&!n.flat){const[a,b]=iso(I.t.ax+I.t.w/2,I.t.ay-20);g.translate(a,b);g.transform(1-I.sq*.4,0,-(I.sk||0),1+I.sq,0,0);g.translate(-a,-b)}part(n.p,0,0,I.out);g.restore()}else part(n.p,I.ox,I.oy,I.out);return}
 const[a,b]=n.kind?iso(n.px,n.py):[0,0];
 if(n.kind=='lamp'){if(n.extra&&!S.extraLamps){blit(sprite('post',[-20,-40,40,46],()=>{Ci(0,0,4,C(INK,.8),2);KIT.post()}),a,b);return}blit(sprite('lamp',[-34,-86,68,92],()=>KIT.lamp()),a,b,dimAt(a));return}
 if(n.kind=='tree'){sway(sprite('T'+n.tree+'.'+SEASON,[-34,-72,70,80],()=>KIT.tree(n.tree,SEASON)),a,b,n.px);return}
 if(n.kind=='prop'){blit(sprite(n.prop,[-34,-54,68,72],()=>KIT.prop[n.prop]()),a,b);return}
 if(n.kind=='signal'){const t=signal(n.t),st=t.sig==n.d?(t.left<1.2?1:2):0,wk=t.sig=='W'||t.sig=='w'?1:0,o=dimAt(a);blit(sprite('sig'+st+wk,[-18,-76,36,82],()=>KIT.signal(st,wk)),a,b,o);return}
 n.live(T)}
function dirt(n){lawn(n.x0+2,n.y0+2,n.x1-2,n.y1,'#C2A878');for(let i=0;i<9;i++){const[a,b]=iso(n.x0+12+hash(i,n.x0)*(n.x1-n.x0-24),n.y0+12+hash(i,n.y0)*(n.y1-n.y0-24));Ci(a,b,9+hash(i,3)*12,C('#AD9264',1),5+hash(i,4)*5)}
 for(const[a,b,c,d]of[[n.x0+3,n.y1-1,n.x1-3,n.y1-1],[n.x1-2,n.y0+3,n.x1-2,n.y1-1]]){const L=Math.hypot(c-a,d-b),k=Math.round(L/13);for(let i=0;i<k;i++){const u=i/k,v=(i+.86)/k;p3([[a+(c-a)*u,b+(d-b)*u,0],[a+(c-a)*v,b+(d-b)*v,0],[a+(c-a)*v,b+(d-b)*v,11],[a+(c-a)*u,b+(d-b)*u,11]],C(i%2?ORNG:CREAM,b==d?LY+.1:LX+.1))}}}
/* the grid fault: lots go dark, and come back from the west */
function dimAt(x){const o=S.outage;if(!o||!o.phase)return 0;if(o.phase==1)return 1;return(x-W.cx)*Z+800>o.frontX?1:0}
