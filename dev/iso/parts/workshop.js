/* ======================================================================
   THE WORKSHOP — the parts of other ages that are carpentry, not design:
   chassis, parade ground, garden plots, big wheels. The look comes from the age
   ====================================================================== */
/* the same trim on both walls we can see: f(from, to, light, which) */
const skin=(x0,y0,x1,y1,f)=>{onL(y1,()=>f(x0,x1,LY,0));onR(x1,()=>f(-y1,-y0,LX,1))};
const ledge=(x0,y0,x1,y1,z,h,c,o=2,top)=>box(x0-o,y0-o,z,x1+o,y1+o,z+h,c,top);
/* a wheel on the side of a vehicle; r its radius, n its spokes */
const wheelArt=(u,r,S,roll,o={})=>{Ci(u,-r-.3,r+1.4,C('#0E1C20',.7));Ci(u,-r,r,C(o.tyre||'#20272B',.8));Ci(u,-r,r*.64,C(o.hub||'#D5DBD6',S+.15));const n=o.n||3,q=(roll||0)/6.7;for(let i=0;i<n;i++){const a=q+i*TAU/n;ln([[u,-r],[u+Math.cos(a)*r*.58,-r+Math.sin(a)*r*.58]],C(o.spoke||'#4A5254',.8),o.sw||1.2)}Ci(u,-r,r*.17,C(o.spoke||'#4A5254',.8))};
/* tall open wheels: rim, spokes, daylight between */
const cartWheel=(u,r,S,roll,c='#8A3F24',n=10)=>{g.strokeStyle=C(c,S+.06);g.lineWidth=2.2;g.beginPath();g.arc(u,-r,r-1,0,TAU);g.stroke();const q=(roll||0)/6.7;g.lineWidth=1;for(let i=0;i<n;i++){const a=q+i*TAU/n;ln([[u,-r],[u+Math.cos(a)*(r-1.4),-r+Math.sin(a)*(r-1.4)]],C(c,S),1)}Ci(u,-r,2.2,C(BRASS,S+.2))};
/* lamps for any face: square or round, white ahead and red behind */
const facesOf=(q,c,o={})=>{const z=o.z||15,v=o.v||q.w-5,w=o.w||6,h=o.h||4,f=q.fd>0;for(const s of[-1,1]){if(N>.4&&!OUT||!f&&c.brake)glow(f?'#fff0b0':'#ff4a2a',f?12:c.brake?14:7);const k=f?E(o.front||'#FFF6D8','#fffbe6'):c.brake?'#ff5a3a':E(o.back||'#C9362B','#ff4a34');if(o.round)Ci(s*v,-z,w/2,k);else R(s*v-w/2,-z-h/2,w,h,k,o.r==null?.8:o.r);dark()}};
/* any closed car: a body profile, a cab profile, wheels, and the age's own trimmings */
function motor(c,t,o){const q=rig(c,t),{l,w,fd,pt,prism,side,end,S,head}=q,col=o.paint||c.col,k=o.inset==null?3.4:o.inset;q.c=c;q.t=t;
 prism(o.body(l),-w,w,col);if(o.deck)o.deck(q);
 if(o.cab){const P=o.cab(l),n=P.length,A=fd>0?P[n-2]:P[1],B=fd>0?P[n-1]:P[0];prism(P,-w+k,w-k,o.pane||'#2F5F6A',0);
  poly([pt(A[0]+fd*.8,-w+k+1.8,A[1]-.8),pt(A[0]+fd*.8,w-k-1.8,A[1]-.8),pt(B[0]-fd*.4,w-k-.8,B[1]+.8),pt(B[0]-fd*.4,-w+k+.8,B[1]+.8)],E(o.glass||'#BFE6E2',o.glassN||'#3b6076'));
  side(w-k,()=>{g.fillStyle=E(o.glass||'#A9D9D6',o.glassN||'#29465c');g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],-p[1]):g.moveTo(p[0],-p[1]));g.closePath();g.fill();g.save();g.clip();const z=(P[0][1]+P[1][1])/2;(o.heads||[4]).forEach((u,i)=>{if(!i||(c.id||0)%2)head(u,z,(c.id||1)+i*2)});g.restore();const pc=C(o.pillar||col,S);for(const u of o.posts||[])R(u-1.2,-P[1][1]-.6,2.4,P[1][1]-P[0][1]+1,pc);ln([[P[0][0],-P[0][1]],[P[1][0],-P[1][1]]],pc,2.4);ln([[P[n-1][0],-P[n-1][1]],[P[n-2][0],-P[n-2][1]]],pc,2)});
  if(o.lid!==0){const a=P[1],b=P[n-2],h=o.lid||2.2;prism([[a[0]-1.2,a[1]-.4],[a[0]-.4,a[1]+h],[b[0]+.4,b[1]+h],[b[0]+1.6,b[1]-.2]],-w+k-.6,w-k+.6,o.top||c.col2||col)}}
 if(o.above)o.above(q);
 side(w,()=>{if(o.side)o.side(q);for(const u of o.wheels(l))o.wheel?o.wheel(u,q):wheelArt(u,o.r||6.6,S,c.roll,o)});
 end(fd*(l+.3),()=>{o.end?o.end(q):facesOf(q,c,o)});
 if(o.roof){const p=pt(o.at||0,0,o.up||32);g.save();g.translate(p[0],p[1]);o.roof(q);g.restore()}return q}
/* someone at the wheel in the open air */
const rider=(q,u,v,z,o,t)=>{const p=q.pt(u,v,z);g.save();g.translate(p[0],p[1]);g.beginPath();g.rect(-40,-80,80,80.5);g.clip();g.translate(0,14);person({...o,sit:1,m:q.m,front:q.fd>0?1:0,carry:'',arm:o.arm==null?1.2:o.arm,size:o.size||.92},t);g.restore()};
/* the parade: banner bearers, a band in ranks, a float. o.folk(k,i): who marches, k the instrument */
function march(c,t,o){const q=rig(c,t),{pt,fd,m,S,l,w,prism,side,tS}=q;
 if(c.type=='float'){prism([[-l,6],[-l,19],[l-6,19],[l,12],[l,6]],-w,w,o.base||CREAM);side(w,()=>{for(let i=0;i<14;i++){g.fillStyle=C(i%2?o.a||ORNG:o.b||CREAM,S+.1);g.beginPath();g.arc(-l+4+i*8,-17,4,0,PI);g.fill()}R(-l,-19,l*2,2.6,C(BRASS,1));tS(o.word||'MUNICITRON',0,-10,o.ws||6.6,C(o.wc||T0,1),{sp:1})});const p=pt(0,0,19);g.save();g.translate(p[0],p[1]);o.float(t,q);g.restore();for(const[u,k]of[[-38,1],[38,0]]){const e=pt(u,0,19);g.save();g.translate(e[0],e[1]);person({...o.queen(k),front:1,m:1,arm:2.5+Math.sin(t*5+u)*.35,size:.9},t);g.restore()}return}
 const P=[];if(c.type=='banner')P.push([0,-17,0],[0,17,0]);else for(let i=0;i<3;i++)for(const j of o.pairs?[-1,1]:[-1,0,1])P.push([24-i*24,j*(o.pairs?12:15),1+(i+j+1)%4]);P.sort((a,b)=>pt(a[0],a[1],0)[1]-pt(b[0],b[1],0)[1]);
 P.forEach(([u,v,k],i)=>{const p=pt(u,v,0),s0=c.v>1?Math.sin(t*6.4+(k?0:1)):0;g.save();g.translate(p[0],p[1]);Ci(1.5,.4,7,SHADE(),3.2);person({...o.folk(k,i),carry:'',m,front:fd>0?1:0,s:s0,q:Math.cos(t*6.4),arm:k?1.5:null},t);if(k)o.play(k,m,t);g.restore()});
 if(c.type=='banner'){const a=pt(0,-17,0),b=pt(0,17,0),w0=Math.sin(t*3)*2;poly([[a[0],a[1]-47],[b[0],b[1]-47],[b[0]+w0,b[1]-26],[a[0]+w0,a[1]-26]],C(o.cloth||CREAM,1));poly([[a[0],a[1]-47],[b[0],b[1]-47],[b[0],b[1]-44],[a[0],a[1]-44]],C(o.hem||ORNG,1));g.save();const dx=b[0]-a[0],dy=b[1]-a[1],fl=dx<0?-1:1;g.transform(dx*fl/34,dy*fl/34,0,1,(a[0]+b[0])/2,(a[1]+b[1])/2);txt(o.say?o.say[0]:'FOUNDERS’',0,-38,6.6,C(o.ink||T0,1));txt(o.say?o.say[1]:'DAY',0,-31,6,C(o.ink2||RUST,1));g.restore();ln([a,[a[0],a[1]-50]],C(BRASS,1),1.6);ln([b,[b[0],b[1]-50]],C(BRASS,1),1.6)}}
/* the same house on another plan: turned to look down the other street, or drawn smaller */
const turned=f=>{const a=LX;g.save();g.scale(-1,1);LX=LY;LY=a;try{f()}finally{LY=LX;LX=a;g.restore()}};
const small=(k,x,y,X,Y,f)=>{const a=iso(x,y),b=iso(X,Y);g.save();g.translate(a[0],a[1]);g.scale(k,k);g.translate(-b[0],-b[1]);f();g.restore()};
/* where the house of lot v stands: 0 along the street, 1 turned, 2 a small one with an outbuilding */
const PLAN=[0,1,2,0,1,2],HOMEX=[42,44,30,20,44,30],HOMEY=[44,14,40,50,14,46],HOMETREES=[[[12,60,0],[166,128,1],[14,118,4]],[[20,22,1],[166,130,4],[10,130,2],[20,78,0]],[[14,40,2],[16,96,0],[168,126,4]],[[156,40,0],[162,100,1],[10,132,4]],[[14,36,4],[22,92,3],[168,122,0]],[[164,72,2],[12,132,0],[164,116,3]]];
function homeAt(v,H,draw,live,d=62){const p=PLAN[v],x=HOMEX[v],y=HOMEY[v];
 if(p==1)add('house'+v,[x,y,x+62,y+110],H,()=>turned(()=>draw(y,x,v)),live?t=>turned(()=>live(y,x,v,t)):0);
 else if(p==2){const Y=y+62-50;add('house'+v,[x,Y,x+88,y+62],H*.84,()=>small(.8,x,Y,x,y,()=>draw(x,y,v)),live?t=>small(.8,x,Y,x,y,()=>live(x,y,v,t)):0);add('shed'+v,[122,16,172,44],H*.5,()=>small(.45,122,16,x,y,()=>draw(x,y,(v+4)%6)))}
 else add('house'+v,[x,y,x+110,y+62],H,()=>draw(x,y,v),live?t=>live(x,y,v,t):0)}
function homePaths(v,path,drive,d=62){const x=HOMEX[v],y=HOMEY[v];if(PLAN[v]==1){lawn(x+d,y+36,x+84,y+48,path);lawn(x+74,y+48,x+84,148,path);if(drive)lawn(132,14,150,148,drive)}else{const k=PLAN[v]==2?.8:1;lawn(x+36*k,y+d,x+48*k,148,path);if(drive)lawn(x+88,y+56,x+106,148,drive)}}
const homeCar=v=>PLAN[v]==1?[140,66]:[HOMEX[v]+97,HOMEY[v]+86];
/* six quiet lots; the age brings the house, the hedge and the neighbours */
function homes(o){for(let v=0;v<6;v++){const hx=HOMEX[v],hy=HOMEY[v],trn=PLAN[v]==1,L=o.lawn||['#98C4A3'];tpl('home'+v,0,150,176,30,{quiet:1});
 add('lawn'+v,[2,2,174,148],1,()=>{lawn(2,2,174,148,L[v%L.length]);homePaths(v,o.path||'#E3D7B6',o.drive===0?0:o.drive||'#D2C7A4',o.d);if(o.yard)trn?turned(()=>o.yard(hy,hx,v)):o.yard(hx,hy,v);if(LS.s<.5)for(let i=0;i<(o.blooms==null?16:o.blooms);i++){const x=6+hash(i,v+5)*160,y=8+hash(i,v+6)*134;if(x>hx-8&&x<hx+(trn?70:116)&&y>hy-14)continue;const[a,b]=iso(x,y);Ci(a,b,1.4,C((o.petals||[CREAM,ORNG,PINK,BRASS])[i%4],1))}},0,{flat:1});
 if(o.fence)add('hfence'+v,[2,146,hx+32,148],o.fh||14,()=>o.fence(4,147,hx+30,147,v));
 homeAt(v,o.h||76,o.house,o.live);
 for(const[x,y,k]of HOMETREES[v])plant(x,y,k);
 const p=o.park&&o.park[v];if(p){const[cx,cy]=homeCar(v);add('pc'+v,[cx-17,cy-20-(trn?20:0),cx+17,Math.min(146,cy+(trn?44:24))],56,()=>st0.car({type:p[0],col:p[1],col2:p[2],x:cx,y:cy,a:-PI/2,v:0,roll:0,id:v+1},0))}
 for(const f of(o.folk&&o.folk[v])||[])idle(f[0],f[1],f[2],f[3])}}
const st0={get car(){return KIT.car}};
/* a parked vehicle of the age itself: x,y its middle; a a quarter turn count */
const parked=(x,y,a,type,col,col2,id=1)=>{const D=[44,18],q=a%2,X=q?D[1]:D[0],Y=q?D[0]:D[1];add('pk'+x+'.'+y,[x-X,y-Y,x+X,y+Y],60,()=>KIT.car({type,col,col2,x,y,a:a*PI/2,v:0,roll:0,id},0))};
/* a great wheel in the x,z plane: o.cabin(i) draws one car hanging from 0,0 */
function bigWheel(x0,y,cz,r,o){const n=o.n||12,P=(q,k)=>iso(x0+Math.cos(q)*k,y,cz+Math.sin(q)*k);add('wheel',[x0-r-4,y-9,x0+r+4,y+9],cz+r+22,()=>{p3([[x0-r-6,y-16],[x0+r+6,y-16],[x0+r+6,y+18],[x0-r-6,y+18]],Ct(o.pad||'#D9CBA6'));const c=iso(x0,y,cz);for(const s of[-36,36])ln([iso(x0+s,y-8),c],C(o.leg||T0,.6),5)},t=>{const w=t*(o.sp||.22);for(let i=0;i<n;i++)ln([P(w+i*TAU/n,0),P(w+i*TAU/n,r)],C(o.spoke||CREAM,.9),o.sw||1.4);for(const[k,c,lw]of[[r,o.rim||ORNG,3.2],[r-9,o.rim2||CREAM,1.6]]){g.strokeStyle=E(c,o.lit&&k==r?o.lit:c);g.lineWidth=lw;g.beginPath();for(let i=0;i<=48;i++){const p=P(i/48*TAU,k);i?g.lineTo(...p):g.moveTo(...p)}g.stroke()}
  if(o.over)o.over(P,w,t);if(N>.4&&!OUT&&o.bulbs!==0){glow(BRASS,8);for(let i=0;i<24;i++){const p=P(w+i*PI/12,r);Ci(p[0],p[1],2,(i+Math.floor(t*4))%3?'#ffe08a':(o.bulb||'#ff6b8a'))}dark()}
  for(let i=0;i<n;i++){const p=P(w+i*TAU/n,r);g.save();g.translate(p[0],p[1]);o.cabin(i,t);g.restore()}const c=iso(x0,y,cz);for(const s of[-36,36])ln([iso(x0+s,y+8),c],C(o.leg||T0,.9),5.4);Ci(c[0],c[1],7,C(BRASS,1));Ci(c[0],c[1],3,C(RUST,1))})}
/* striped booths */
const booth=(x,y,c,o={})=>add('booth'+x+y,[x-16,y-16,x+16,y+16],56,()=>{const h=o.h||18;box(x-14,y-14,0,x+14,y+14,h,o.wall||CREAM);onL(y+14,()=>{for(let i=0;i<4;i++)R(x-14+i*8,-h,4,h,C(c,LY+.1));R(x-6,-h+4,12,h-4,C(INK,.7))});const p=iso(x,y,h+28),a=iso(x-17,y+17,h),b=iso(x+17,y+17,h),d=iso(x+17,y-17,h);poly([a,b,p],C(c,LY+.2));poly([b,d,p],C(c,LX+.1));const m=k=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];poly([m(.3),m(.62),p],C(o.wall||CREAM,LY+.2));ln([p,[p[0],p[1]-9]],C(INK,.8),1);poly([[p[0],p[1]-9],[p[0]+8,p[1]-6.6],[p[0],p[1]-4]],C(o.flag||RUST,1))});
/* rows of anything on a plain plot */
const rowsOf=(c,c2,f)=>{lawn(2,2,162,148,c);for(let i=0;i<4;i++)lawn(8,20+i*34,156,30+i*34,c2);if(f)f()};
/* beds of vegetables */
const beds=(c,soil,crops)=>{lawn(2,2,162,148,c);for(let i=0;i<3;i++)for(let j=0;j<4;j++){const x=8+i*52,y=8+j*35;p3([[x,y],[x+44,y],[x+44,y+27],[x,y+27]],Ct(soil,.7));for(let k=0;k<4;k++)for(let m=0;m<9;m++){const[a,b]=iso(x+4+m*4.6,y+4+k*6.4);Ci(a,b-1.4,2.1,Ct(crops[(i+j*2)%crops.length],.5),1.7)}}};
/* a pool sunk into the ground; f paints on the water, clipped */
const poolArt=(P,rim,wall,wat,watN)=>{p3(P.map(a=>[a[0],a[1],0]),C(wall,1));g.save();g.beginPath();P.forEach((a,i)=>{const s=iso(a[0],a[1],-7);i?g.lineTo(...s):g.moveTo(...s)});g.clip();p3(P.map(a=>[a[0],a[1],-7]),LS.s>.5?C('#CFE3E6',1):E(wat,watN));g.restore();p3line(P,rim)};
const p3line=(P,c)=>line3(P.concat([P[0]]).map(a=>[a[0],a[1],0]),C(c,1),3);
const ripples=(P,t,n=16,c)=>{if(LS.s>.5)return;const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)+6,x1=Math.max(...xs)-6,y0=Math.min(...ys)+6,y1=Math.max(...ys)-6;g.save();g.beginPath();P.forEach((a,i)=>{const s=iso(a[0],a[1],-7);i?g.lineTo(...s):g.moveTo(...s)});g.clip();g.lineCap='round';for(let i=0;i<n;i++){const[a,b]=iso(x0+hash(i,3)*(x1-x0),y0+hash(i,4)*(y1-y0),-7),w=5+Math.sin(t*1.8+i)*3.4;g.globalAlpha=.7;ln([[a-w,b+Math.sin(t*2+i)*.8],[a,b-1.2],[a+w,b+Math.sin(t*2+i+1)*.8]],E(c||CREAM,'#d8fffb'),1.5)}g.globalAlpha=1;g.lineCap='butt';g.restore()};
/* the winter tree in the park */
const yule=(x,y,o={})=>add('xmas',[x-4,y-4,x+4,y+4],96,0,t=>{if(!CHILL)return;const[a,b]=iso(x,y);R(a-3,b-8,6,8,C('#6B4A33',.9));for(let i=0;i<4;i++){const y=b-6-i*19,w=26-i*5.6,c=o.c||'#1F7563';fill(`M${a-w} ${y}Q${a} ${y+7} ${a+w} ${y}L${a} ${y-32}Z`,C(c,.95));fill(`M${a} ${y+3.6}Q${a+w*.6} ${y+3} ${a+w} ${y}L${a} ${y-32}Z`,C(c,.6))}for(let i=0;i<16;i++){const q=hash(i,8),y=b-8-q*68,w=(1-q)*24;glow(BRASS,8);Ci(a+(hash(i,9)-.5)*w*1.8,y,2.1,(i+Math.floor(t*2))%3?[ORNG,BRASS,CYAN,PINK][i%4]:CREAM);dark()}glow(BRASS,14);spark(a,b-96,8,E(BRASS,'#ffe9a0'),5,2.4);dark()});
/* a ring of jets round a basin */
const jets=(a,b,t,n=10,rx=22,h=30)=>{g.lineCap='round';for(let i=0;i<n;i++){const q=i/n*TAU+.2,ex=Math.cos(q)*rx,ey=Math.sin(q)*rx*.57+14;g.strokeStyle=E('#EFFFFB','#bffcf6');g.globalAlpha=.75;g.lineWidth=1.7;g.setLineDash([7,4]);g.lineDashOffset=-t*34-i*3;g.beginPath();g.moveTo(a,b-3);g.quadraticCurveTo(a+ex*.6,b-h,a+ex,b+ey);g.stroke()}g.setLineDash([]);g.globalAlpha=1;g.lineCap='butt'};
