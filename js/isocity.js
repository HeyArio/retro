/* ====================================================================
   MUNICITRON — THE ISOMETRIC CITY
   Every age seen from above, in flat colour: three tones to a wall, no
   gradients, one light. js/city.js still runs the simulation (growth,
   census, weather, calendar, events); this file only draws what that says,
   as a town laid out from the same seed. 1958 lives in here; each other
   age is a kit in js/iso/, fetched the first time the dial asks for it.
   Order below: toolkit, wardrobe, people and vehicles, buildings, plots,
   landmarks, town plan, traffic, painting, ground, frame, ages.
   GENERATED from dev/iso — edit there, then run node dev/iso/build.mjs.
   ==================================================================== */
(function () {
'use strict';
/* ---- isometric toolkit: flat colour, three tones, no gradients on buildings ---- */
const TAU=Math.PI*2,PI=Math.PI,KX=.866,KY=.5;
let g,N=0,OUT=0;                                        // current context, night 0..1
let HEAR=null;const G=c=>{g=c;if(HEAR)HEAR(c)};          // an age's own file draws on the same sheet
const FONT='Jost,Futura,"Century Gothic","Trebuchet MS",sans-serif';
let INK='#082B29',T0='#0F4F4B',T1='#166A61',T2='#2B8C80',T3='#7DBFAE',MINT='#BFE0D0',CREAM='#FBF3DE',SAND='#E8DCC0',BRASS='#FFC94A',ORNG='#FF6B3D',PINK='#FF5A96',CYAN='#3FE0D8',RUST='#C9502F';
const hx=h=>h.length<6?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const hash=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7+17.3)*43758.5453;return n-Math.floor(n)};
const memo=new Map;
/* the light: day, dusk and night in shares that add up to one, plus lying snow */
const LS={d:1,k:0,n:0,s:0,id:'8000'};
function setLight(d,k,n,s){LS.d=d;LS.k=k;LS.n=n;LS.s=s;N=k*.8+n;LS.id=[d,k,n,s].map(v=>Math.round(v*8)).join('')}
/* colour under the light: L = 1 top, .74 left wall, .42 right wall. At dusk the
   left walls catch the sun and the right walls fall into violet shade */
let NT=[.25,.36,.47,6,13,30];                     // the dark: what is left of red, green, blue, and what is added
const DV=[.5,.37,.62],DG=[1.05,.74,.55],DT=[.98,.74,.68];
function C(h,L=1,a=1,sn=0){const k=h+'|'+Math.round(L*25)+'|'+LS.id+'|'+a+'|'+sn;let v=memo.get(k);if(v)return v;let raw=hx(h);if(sn&&LS.s)raw=mx(raw,[250,252,248],sn*LS.s);
 let c=mx(raw,[9,48,62],Math.max(0,1-L)*.62);if(L>=1)c=mx(c,[255,248,226],.1);const out=[0,0,0],put=(q,w)=>{for(let i=0;i<3;i++)out[i]+=q[i]*w};
 if(LS.d)put(c,LS.d);
 if(LS.k){const m=L<=.42?DV:L<=.74?mx(DV,DG,(L-.42)/.32):mx(DG,DT,(L-.74)/.26);put(raw.map((q,i)=>Math.min(255,q*m[i]+[12,5,16][i])),LS.k)}
 if(LS.n)put([c[0]*NT[0]+NT[3],c[1]*NT[1]+NT[4],c[2]*NT[2]+NT[5]],LS.n);
 v=`rgba(${out.map(Math.round).join()},${a})`;if(memo.size>9000)memo.clear();memo.set(k,v);return v}
const Ct=(h,s=.88)=>C(h,1,1,s);                   // a top that snow can lie on
let LX=.42,LY=.74;                              // right wall, left wall
const E=(day,night)=>{if(OUT)return C(day,.8);const c=mx(hx(day),hx(night),Math.max(0,Math.min(1,(N-.25)/.5)));return`rgb(${c.map(Math.round).join()})`}; // things that shine: on by dusk, never half-lit khaki
const iso=(x,y,z=0)=>[(x-y)*KX,(x+y)*KY-z];
const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
const p3=(p,c)=>poly(p.map(q=>iso(...q)),c);
const line3=(p,c,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>{const s=iso(...q);i?g.lineTo(...s):g.moveTo(...s)});g.stroke()};
/* draw flat artwork straight onto a wall or a floor */
const onL=(y,f)=>{g.save();g.transform(KX,KY,0,1,-y*KX,y*KY);f();g.restore()};      // wall facing lower left: (x,-z)
const onR=(x,f)=>{g.save();g.transform(KX,-KY,0,1,x*KX,x*KY);f();g.restore()};     // wall facing lower right: (-y,-z)
const onT=(z,f)=>{g.save();g.transform(KX,KY,-KX,KY,0,-z);f();g.restore()};        // floor or roof: (x,y)
const R=(x,y,w,h,c,r=0)=>{g.fillStyle=c;if(r){g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}else g.fillRect(x,y,w,h)};
const Ci=(x,y,r,c,ry=r)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,ry,0,0,TAU);g.fill()};
const ln=(p,c,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const txt=(s,x,y,size,c,{sp=0,al='center',w=800}={})=>{g.font=`${w} ${size}px ${FONT}`;g.textAlign=al;g.textBaseline='middle';g.letterSpacing=sp+'px';g.fillStyle=c;g.fillText(s,x+(al=='center'?sp/2:0),y);g.letterSpacing='0px'};
const glow=(c,b)=>{g.shadowColor=c;g.shadowBlur=N>.4&&!OUT?b*(g._k||1):0},dark=()=>{g.shadowBlur=0};
const neon=(s,x,y,size,c,o={})=>{const on=N>.4&&!OUT,k=on?'#fff4dc':C(o.day||c,.97);glow(c,14);txt(s,x,y,size,k,o);if(on)txt(s,x,y,size,k,o);dark()};
const box=(x0,y0,z0,x1,y1,z1,c,top)=>{p3([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],C(c,LY));p3([[x1,y1,z0],[x1,y0,z0],[x1,y0,z1],[x1,y1,z1]],C(c,LX));p3([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],Ct(top||c))};
const edge=(x0,y0,x1,y1,z,c=CREAM,w=1.4)=>line3([[x0,y1,z],[x1,y1,z],[x1,y0,z]],C(c,1),w);
const parapet=(x0,y0,x1,y1,z,c,top,h=6,t=5)=>{ // a roof with a lip: inner floor sits lower
 p3([[x0,y0,z+h],[x1,y0,z+h],[x1,y1,z+h],[x0,y1,z+h]],Ct(c));p3([[x0+t,y0+t,z+h],[x1-t,y0+t,z+h],[x1-t,y1-t,z+h],[x0+t,y1-t,z+h]],C(c,LX*.8));
 g.save();g.beginPath();[[x0+t,y0+t],[x1-t,y0+t],[x1-t,y1-t],[x0+t,y1-t]].forEach((q,i)=>{const s=iso(q[0],q[1],z+h);i?g.lineTo(...s):g.moveTo(...s)});g.clip();p3([[x0+t,y0+t,z+h],[x1-t,y0+t,z+h],[x1-t,y0+t,z],[x0+t,y0+t,z]],C(c,LY));p3([[x0+t,y0+t,z],[x1-t,y0+t,z],[x1-t,y1-t,z],[x0+t,y1-t,z]],Ct(top));g.restore();
 p3([[x0,y1,z],[x1,y1,z],[x1,y1,z+h],[x0,y1,z+h]],C(c,LY));p3([[x1,y1,z],[x1,y0,z],[x1,y0,z+h],[x1,y1,z+h]],C(c,LX))};
/* rounded footprints */
function rpts(x0,y0,x1,y1,r,n=6){const a=[];for(const[cx,cy,s]of[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]])for(let i=0;i<=n;i++){const q=(s+i/n)*Math.PI/2;a.push([cx+Math.cos(q)*r,cy+Math.sin(q)*r])}return a}
function band(pts,z0,z1,c,flat){for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.01)continue;const nx=dy/l,ny=-dx/l;if(nx+ny<=0.001)continue;const L=Math.max(0,nx)*LX+Math.max(0,ny)*LY,k=flat||C(c,Math.min(.86,L/Math.max(.0001,Math.max(0,nx)+Math.max(0,ny))));const q=[iso(a[0],a[1],z0),iso(b[0],b[1],z0),iso(b[0],b[1],z1),iso(a[0],a[1],z1)];poly(q,k);g.strokeStyle=k;g.lineWidth=.5;g.stroke()}}
const lid=(pts,z,c)=>p3(pts.map(p=>[p[0],p[1],z]),Ct(c));
const drum=(cx,cy,r,z0,z1,c,top)=>{const[sx,sy]=iso(cx,cy),rx=r*1.2247,ry=r*.7071;const side=(k,a,b)=>{g.save();g.beginPath();g.rect(sx+a*rx-.3,sy-z1-ry*2,(b-a)*rx+.6,z1-z0+ry*4);g.clip();g.fillStyle=k;g.beginPath();g.ellipse(sx,sy-z0,rx,ry,0,0,Math.PI);g.lineTo(sx-rx,sy-z1);g.ellipse(sx,sy-z1,rx,ry,0,Math.PI,0,true);g.closePath();g.fill();g.restore()};side(C(c,.86),-1,-.55);side(C(c,LY),-.55,.12);side(C(c,.56),.12,.62);side(C(c,LX*.85),.62,1);if(top!==0)Ci(sx,sy-z1,rx,Ct(top||c),ry)};
let GL=['#4B9AA0','#2F7480','#215B68','#8ff0ea','#ffb765','#ffd98a','#15304a',.62];   // panes: three by day, three lit, one dark, share lit
const glassCol=(i,j=0)=>{const h=hash(i,j);return E(h<.25?GL[0]:h<.8?GL[1]:GL[2],h<GL[7]?(h<.08?GL[3]:h<.2?GL[4]:GL[5]):GL[6])};
const SHADE=()=>`rgba(${LS.k>.5?'46,14,66':'6,40,52'},${(.2*LS.d+.3*LS.k+.1*LS.n).toFixed(3)})`;
const shadow=(x0,y0,x1,y1,h)=>{const d=h*.42*(1+LS.k*1.1);p3([[x0,y0],[x1,y0],[x1+d,y0+d*.12],[x1+d,y1+d*.12],[x0+d,y1+d*.12],[x0,y1]],SHADE())};
const spark=(x,y,r,c,n=8,w=1.6)=>{g.lineCap='round';for(let i=0;i<n*2;i++){const a=i*Math.PI/n,l=i%2?r*.55:r;ln([[x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.2],[x+Math.cos(a)*l,y+Math.sin(a)*l]],c,w)}g.lineCap='butt'};
const F=d=>new Path2D(d),fill=(d,c)=>{g.fillStyle=c;g.fill(F(d))};

/* ---- people --------------------------------------------------------------- */
let SK=['#F2C49B','#D99A6C','#8E5A3A','#F6D3B3'],HAIR=['#2B1A16','#6B3A1E','#B4602A','#E2B65A','#1C1512','#9A9A94'];
/* feet at 0,0; v: 1 faces us, 0 faces away; m: mirrors; s: stride */
function person(o,t=0){const{k='man',c='#2B8C80',c2='#0F4F4B',hair=0,skin=0,hat=0,carry='',s=0,q=0,front=1,m=1,arm=null,sit=0,size=1}=o;
 const sk=C(SK[skin],.95),hr=C(HAIR[hair],.95),cl=C(c,.97),cd=C(c,.55),tr=C(c2,.95),td=C(c2,.6),ink=C('#1B2226',.9);g.save();g.scale(m*size,size);g.lineCap=g.lineJoin='round';
 const fem=k=='lady'||k=='girl'||k=='flap',kid=k=='boy'||k=='girl',dy=front?1:-1;
 if(!sit){const leg=(z,col,w)=>{const st=s*z,lift=Math.max(0,q*z)*2.6,fx=st*4.6+z*1.5,fy=st*2.3*dy-lift,kx=fx*.45+(lift?1.5:0)+z*.6,ky=-7.6+fy*.35;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(z*1.6,-15);g.lineTo(kx,ky);g.lineTo(fx,fy-1.4);g.stroke();g.fillStyle=ink;g.beginPath();g.ellipse(fx+1.2,fy-.6,fem&&!kid?1.9:2.7,1.35,.12*dy,0,TAU);g.fill()};
  if(LONG[k]){for(const z of[-1,1])Ci(z*2.2+s*z*3.4,s*z*1.6*dy-.6-Math.max(0,q*z)*1.4,2.5,ink,1.3)}
  else if(fem||kid){leg(-1,C(SK[skin],.72),2.2);leg(1,sk,2.3)}else{leg(-1,td,4.2);leg(1,tr,4.4)}}
 else{g.strokeStyle=fem?sk:tr;g.lineWidth=fem?2.6:4.2;ln([[-1,-13],[6,-11.5],[6.6,-2]],g.strokeStyle,g.lineWidth);ln([[1.5,-13],[8.4,-11],[9,-1.4]],g.strokeStyle,g.lineWidth);Ci(8,-1,2.4,ink,1.2);Ci(10.4,-.6,2.4,ink,1.2)}
 const sw=arm==null?s*.62:0,A=(z,col,bend)=>{const a=arm!=null&&z==1?arm:-z*sw+(carry&&z==1?.05:0),sx=z*(fem?3.7:4.9),sy=-25.2,ex=sx+Math.sin(a)*5.6+z*.8,ey=sy+Math.cos(a)*5.6,b=a+(bend||.25)*(arm!=null&&z==1?1.2:1),hx2=ex+Math.sin(b)*5.2,hy=ey+Math.cos(b)*5.2;g.strokeStyle=col;g.lineWidth=fem?2.3:3.1;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);if(!fem&&!kid)g.lineTo(hx2,hy);g.stroke();if(fem||kid){g.strokeStyle=z>0?sk:C(SK[skin],.75);g.lineWidth=1.9;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx2,hy);g.stroke()}Ci(hx2,hy,1.45,z>0?sk:C(SK[skin],.75));return[hx2,hy]};
 A(-1,cd);
 if(k=='lady'||k=='girl'){if(!sit){const w=k=='girl'?7:8.6,y=-10.5+Math.abs(s)*.4;fill(`M-3 -19Q-${w-2} -16 -${w} ${y}Q-${w/2} ${y+2.4} 0 ${y+1.6}T${w} ${y}Q${w-2} -16 3 -19Z`,cl);fill(`M.6 -19Q3 -14 3.4 ${y+1.6}Q6.4 ${y+1.6} ${w} ${y}Q${w-2} -16 3 -19Z`,cd);if(o.dot)for(let i=0;i<6;i++)Ci(-5.6+i*2.2,y-3.4+(i%2)*2.6-Math.abs(i-2.5)*.3,.75,C(CREAM,1))}else fill('M-3.6 -19L-4 -12Q2 -9.4 7.4 -10.6L7 -14.4L3 -19Z',cl);fill('M-4.1 -26.6Q0 -28 4.1 -26.6L3.1 -18.6H-3.1Z',cl);fill('M1 -27.3Q3 -27.2 4.1 -26.6L3.1 -18.6H1Z',cd);R(-3.3,-19.6,6.6,1.5,C(o.belt||CREAM,.95));if(front)fill('M-2.2 -27.2L0 -24.6L2.2 -27.2Z',sk)}
 else if(k=='boy'){R(-3.4,-15.8,6.8,4.6,tr,1);fill('M-4.4 -26.6Q0 -28 4.4 -26.6L3.8 -14.8H-3.8Z',cl);for(let i=0;i<3;i++)R(-4,-24.6+i*3.2,8,1.3,C(CREAM,.95))}
 else if(k=='work'){fill('M-5.6 -26.4Q0 -28.6 5.6 -26.4L4.6 -13.6H-4.6Z',cl);fill('M-3.6 -22.4H3.6L4.7 -12.6H-4.7Z',tr);ln([[-3,-22],[-3.4,-26.6]],tr,1.3);ln([[3,-22],[3.4,-26.6]],tr,1.3)}
 else if(CLO[k])CLO[k](o,{cl,cd,tr,td,sk,ink,front,s,q,t,dy,sit});
 else{const lo=k=='coat'?-8.6:-12.4;fill(`M-5.8 -26.2Q0 -29 5.8 -26.2L${k=='coat'?6.4:5} ${lo}H-${k=='coat'?6.4:5}Z`,cl);fill(`M1.4 -27.6Q4.4 -27.2 5.8 -26.2L${k=='coat'?6.4:5} ${lo}H1.6Z`,cd);if(front){fill('M-1.7 -27.6L.8 -20.4L3.3 -27.4Z',C(CREAM,1));fill('M.2 -26.8H1.6L1.9 -22.6L.9 -21L-.1 -22.6Z',C(o.tie||RUST,1))}else ln([[0,-27],[0,lo+3]],cd,.8);if(k=='coat')R(-5.7,-17.6,11.4,1.6,td)}
 const hy=-32.6;R(-1.3,-29.4,2.6,3,C(SK[skin],.7));
 if(k=='lady'){fill(front?`M-5 ${hy}Q-5.4 ${hy-5.6} 0 ${hy-5.6}T5 ${hy}Q5.6 ${hy+3} 6.2 ${hy+3.4}Q3 ${hy+5} 0 ${hy+3}Q-3 ${hy+5} -6.2 ${hy+3.4}Q-5.4 ${hy+2.6} -5 ${hy}Z`:`M-5 ${hy}Q-5.2 ${hy-5.6} 0 ${hy-5.6}T5 ${hy}Q5.4 ${hy+3} 6.2 ${hy+3.6}Q0 ${hy+6.4} -6.2 ${hy+3.6}Q-5.4 ${hy+3} -5 ${hy}Z`,hr)}
 if(k=='girl'){for(const z of[-1,1]){Ci(z*5.6,hy+1.6,1.9,hr,3);R(z*4.6-.9,hy-1.6,1.8,1.6,C(ORNG,1))}}
 if(front||k!='lady')Ci(0,hy,3.9,front?sk:hr,4.1);
 if(front){if(k!='lady')Ci(-3.9,hy+.4,1,sk);fill(k=='lady'||k=='girl'?`M-4.1 ${hy-.6}Q-4 ${hy-5} .4 ${hy-5}Q4.4 ${hy-4.6} 4.1 ${hy-.8}Q2.4 ${hy-2.6} .6 ${hy-3}Q-2 ${hy-2.8} -4.1 ${hy-.6}Z`:`M-4.2 ${hy+.4}Q-4.8 ${hy-4.8} .2 ${hy-4.9}Q4.6 ${hy-4.7} 4 ${hy-1.6}Q1 ${hy-2.2} -2.4 ${hy-2.4}Q-3.2 ${hy-1} -4.2 ${hy+.4}Z`,hr);Ci(.5,hy+.2,.55,ink,.75);Ci(2.7,hy+.1,.5,ink,.7);ln([[1,hy+2.1],[2.5,hy+1.95]],C(k=='lady'?'#C22F3E':'#8a4030',1),.8)}
 else if(k!='lady')R(-2.4,hy+2,4.8,1.6,sk,1);
 if(hat=='fedora'){fill(`M-3.8 ${hy-2.6}L-3.2 ${hy-7}Q0 ${hy-8.6} 3.2 ${hy-7}L3.8 ${hy-2.6}Z`,C(o.hc||'#5B4A3A',.95));R(-3.7,hy-4,7.4,1.5,ink);Ci(.4,hy-2.4,6.6,C(o.hc||'#5B4A3A',.8),1.5)}
 if(hat=='cap'){fill(`M-4.2 ${hy-1.8}Q-4 ${hy-6.2} 0 ${hy-6.2}T4.2 ${hy-1.8}Z`,C(o.hc||ORNG,.95));if(front)Ci(3,hy-1.8,3.2,C(o.hc||ORNG,.7),1)}
 if(hat=='pill'){R(-3.4,hy-6.6,6.8,3,C(o.hc||ORNG,.95),1.2)}
 if(hat=='sun'){Ci(0,hy-2.6,7.8,C(o.hc||'#F1D58A',.95),2.4);Ci(0,hy-3.8,4,C(o.hc||'#F1D58A',1),2.8);R(-3.8,hy-4,7.6,1.2,C(ORNG,1))}
 if(hat=='cook')fill(`M-3.4 ${hy-2.6}V${hy-5}Q-6 ${hy-7} -3.4 ${hy-9}Q0 ${hy-11} 3.4 ${hy-9}Q6 ${hy-7} 3.4 ${hy-5}V${hy-2.6}Z`,C(CREAM,1));
 if(HATS[hat])HATS[hat](o,hy,front,ink,hr,sk,t);
 const h=A(1,cl);if(HOLD[carry])HOLD[carry](h,o,t,ink);
 if(carry=='bag'){R(h[0]-2.8,h[1]+1.6,5.6,4.4,C(o.cc||RUST,.95),1);g.strokeStyle=C(o.cc||RUST,.6);g.lineWidth=.8;g.beginPath();g.arc(h[0],h[1]+1.7,1.8,Math.PI,0);g.stroke()}
 if(carry=='case'){R(h[0]-4.4,h[1]+1,8.8,6,C('#7A4A2C',.9),1);R(h[0]-1,h[1]+.2,2,1.4,C(BRASS,1))}
 if(carry=='shop'){R(h[0]-3.2,h[1]+.4,6.6,8,C(o.cc||PINK,1));R(h[0]-3.2,h[1]+3,6.6,1.4,C(CREAM,1))}
 if(carry=='cone'){fill(`M${h[0]-1.3} ${h[1]-1}L${h[0]} ${h[1]+3}L${h[0]+1.3} ${h[1]-1}Z`,C('#D9A35A',1));Ci(h[0],h[1]-2,1.9,C(PINK,1))}
 if(carry=='balloon'){const bx=h[0]+2+Math.sin(t*1.6)*1.6,by=h[1]-34;ln([h,[h[0]+1,h[1]-14],[bx,by+6]],C(CREAM,.9),.5);Ci(bx,by,5,C(ORNG,1),6);Ci(bx-1.6,by-2,1.2,C(CREAM,1),1.8)}
 if(o.umb){ln([[2.6,-27],[2.6,-50]],C(INK,.9),1.1);for(let i=0;i<5;i++){g.fillStyle=C(i%2?CREAM:o.umb,i<3?1:.72);g.beginPath();g.moveTo(2.6,-53);g.lineTo(-11.4+i*5.6,-43+Math.sin(i/5*Math.PI)*3);g.lineTo(-5.8+i*5.6,-43+Math.sin((i+1)/5*Math.PI)*3);g.fill()}}
 if(carry=='paper'){R(h[0]-1,h[1]-7,7,8.6,C(CREAM,1));for(let i=0;i<3;i++)R(h[0]+.4,h[1]-5.4+i*2.2,4,.7,ink)}
 g.restore()}
/* the MECHANICAL MAN: quite safe */
function robot(t,m,front,s){g.save();g.scale(m*1.15,1.15);for(const z of[-1,1])R(z*3.4-2+s*z*2.4,-13,4,13-Math.max(0,s*z)*2,C('#8FA3A4',z>0?.9:.6),1);R(-7,-31,14,19,C('#C9D6D2',.95),2);R(1,-31,6,19,C('#C9D6D2',.6),2);R(-4.6,-28,9,6,C(T0,1),1);for(let i=0;i<3;i++)Ci(-2.6+i*2.7,-25,1,(Math.floor(t*4)+i)%3?C(RUST,1):E(BRASS,'#fff0b0'));for(const z of[-1,1]){ln([[z*7,-28],[z*(9+s*z),-20],[z*8+s*z*3,-14]],C('#8FA3A4',z>0?.95:.6),3);Ci(z*8+s*z*3,-13,2,C(BRASS,.9))}R(-5,-41.5,10,9,C('#DDE8E2',.95),2);if(front){glow('#ffcf4a',8);Ci(-1.6,-37.6,1.6,E(ORNG,'#ffcf4a'));Ci(2.6,-37.6,1.6,E(ORNG,'#ffcf4a'));dark();R(-1.8,-34.6,5,1.1,C(INK,1))}ln([[0,-41],[0,-47]],C(INK,.8),1);Ci(0,-48,1.6,Math.sin(t*6)>0?'#ff6b4a':C(RUST,1));g.restore()}
function dog(t,m,front,c='#B4602A'){g.save();g.scale(m,1);const s=Math.sin(t*11);g.lineCap='round';for(const[x,z]of[[-4,1],[-2.6,-1],[3,-1],[4.4,1]])ln([[x,-5],[x+s*z*1.6,0]],C(c,.7),1.5);fill('M-6 -8.4Q0 -9.8 5.4 -8.6Q6.6 -6 5 -4.2H-5Q-6.6 -5.8 -6 -8.4Z',C(c,.95));ln([[-5.8,-8],[-8.6,-11+Math.sin(t*16)*1.2]],C(c,.95),1.4);Ci(7.4,-10,2.8,C(c,1),2.5);Ci(9.6,-9.4,1.7,C(c,.95),1.2);Ci(6.4,-10,1.1,C(c,.45),2.1);Ci(10.9,-9.7,.6,C('#1B2226',1));R(4.7,-9,1.2,2.4,C(ORNG,1));g.restore()}

/* ---- motor cars ------------------------------------------------------------ */
let CAR={sedan:{L:84,W:33},conv:{L:88,W:34},wagon:{L:86,W:33},taxi:{L:84,W:33},police:{L:84,W:33},pick:{L:84,W:34},van:{L:78,W:34},bus:{L:158,W:39},fire:{L:112,W:36},banner:{L:34,W:40},band:{L:74,W:44},float:{L:112,W:42}};
/* the bench every vehicle is built on: u runs forward, v towards us, z up */
function rig(c,t=0){const{x,y,a,type='sedan',col='#FF6B3D',brake=0}=c,D=CAR[type],l=D.L/2,w=D.W/2,f=[Math.cos(a),Math.sin(a)];let s=[-f[1],f[0]];const nearLeft=s[0]+s[1]<0;if(nearLeft)s=[-s[0],-s[1]];const fd=f[0]+f[1]>0?1:-1,hum=c.v>3?Math.sin(t*19+x)*.25:0;
 const pt=(u,v,z)=>iso(x+f[0]*u+s[0]*v,y+f[1]*u+s[1]*v,z+hum);
 const lum=(nu,nv,nz)=>{const nx=f[0]*nu+s[0]*nv,ny=f[1]*nu+s[1]*nv;return Math.min(1,Math.max(0,nz)+Math.max(0,nx)*LX+Math.max(0,ny)*LY)};
 const prism=(P,v0,v1,h,side=1)=>{const ed=[];for(let i=0;i<P.length-1;i++){const A=P[i],B=P[i+1],du=B[0]-A[0],dz=B[1]-A[1],q=Math.hypot(du,dz)||1,nu=-dz/q,nz=du/q;if(nu*(f[0]+f[1])+nz<=.02)continue;ed.push([A,B,nu,nz])}if(fd<0)ed.reverse();for(const[A,B,nu,nz]of ed){const k=C(h,lum(nu,0,nz));poly([pt(A[0],v0,A[1]),pt(B[0],v0,B[1]),pt(B[0],v1,B[1]),pt(A[0],v1,A[1])],k);g.strokeStyle=k;g.lineWidth=.6;g.stroke()}if(side)poly(P.map(p=>pt(p[0],v1,p[1])),C(h,lum(0,1,0)))};
 const side=(v,fn)=>{const e=pt(0,v,0);g.save();g.transform((f[0]-f[1])*KX,(f[0]+f[1])*KY,0,1,e[0],e[1]);fn();g.restore()};
 const end=(u,fn)=>{const e=pt(u,0,0);g.save();g.transform((s[0]-s[1])*KX,(s[0]+s[1])*KY,0,1,e[0],e[1]);fn();g.restore()};
 const tS=(...a)=>{g.save();if(f[0]-f[1]<0){g.translate(a[1],0);g.scale(-1,1);a[1]=0}txt(...a);g.restore()},tE=(...a)=>{g.save();if(s[0]-s[1]<0){g.translate(a[1],0);g.scale(-1,1);a[1]=0}txt(...a);g.restore()};
 const S=lum(0,1,0),EN=lum(fd,0,0),chrome=C('#E9EFE9',S+.15),tyre=C('#20272B',.8);
 {const q=[pt(-l,-w,0),pt(l,-w,0),pt(l,w,0),pt(-l,w,0)].map(p=>[p[0]+5,p[1]+3]);poly(q,`rgba(5,28,38,${.34-.1*N})`)}
 const wheel=u=>{Ci(u,-6.3,8,C('#10262B',.7));Ci(u,-6,6.7,tyre);Ci(u,-6,4.9,C(CREAM,S+.12));Ci(u,-6,3.7,tyre);Ci(u,-6,2.9,chrome);const r=(c.roll||0)/6.7*(1);for(let i=0;i<3;i++){const q=r+i*TAU/3;ln([[u,-6],[u+Math.cos(q)*2.7,-6+Math.sin(q)*2.7]],C(col=='#FBF3DE'?ORNG:col,.8),1)}};
 const lamps=(z,v,r=2.7)=>{if(fd>0)for(const q of[-v,v]){Ci(q,-z,r+.9,chrome);if(N>.4)glow('#fff0b0',12);Ci(q,-z,r,E('#FFF6D8','#fffbe6'));dark()}else for(const q of[-v,v]){if(N>.4||brake)glow('#ff4a2a',brake?14:7);Ci(q,-z,r*.92,brake?'#ff5a3a':E('#C9362B','#ff4a34'));dark()}};
 const head=(u,z,i,r=3.3)=>{i=Math.abs(i)|0;fill(`M${u-r*1.7} ${-z+r*3}Q${u-r*1.6} ${-z+r*1.1} ${u} ${-z+r}T${u+r*1.7} ${-z+r*3}Z`,C([T1,ORNG,CREAM,'#5B7FA8',PINK][i%5],S));Ci(u,-z,r,C(SK[[0,3,2,1][i%4]],S+.2),r*1.1);g.fillStyle=C(HAIR[(i*3+1)%6],S);g.beginPath();g.ellipse(u,-z-.7,r*1.06,r*1.05,0,Math.PI*.95,TAU*1.02);g.fill()};
 return{l,w,f,s,fd,pt,lum,prism,side,end,tS,tE,S,EN,chrome,tyre,wheel,lamps,head,m:f[0]-f[1]>0?1:-1,ph:(c.roll||0)/6.7*3}}
function car(c,t=0){const{x,y,a,type='sedan',col='#FF6B3D',col2=CREAM,brake=0}=c,{l,w,f,s,fd,pt,lum,prism,side,end,tS,tE,S,EN,chrome,tyre,wheel,lamps,head}=rig(c,t);
 const glass=E('#A9D9D6','#29465c');
 if(type=='banner'||type=='band'){const P=[];if(type=='banner'){P.push([0,-17,0],[0,17,0])}else for(let i=0;i<3;i++)for(let j=-1;j<2;j++)P.push([24-i*24,j*15,1+(i+j+1)%4]);P.sort((a,b)=>{const p=pt(...a.slice(0,2),0),q=pt(...b.slice(0,2),0);return p[1]-q[1]});const m=f[0]-f[1]>0?1:-1;
  for(const[u,v,k]of P){const q=pt(u,v,0),s0=c.v>1?Math.sin(t*6.4+(k?0:1)):0;g.save();g.translate(q[0],q[1]);Ci(1.5,.4,7,SHADE(),3.2);person({k:'man',c:k?'#D8402B':T1,c2:CREAM,hat:'pill',hc:k?T0:ORNG,skin:Math.abs(k*3+u|0)%4,hair:0,m,front:fd>0,s:s0,q:Math.cos(t*6.4),arm:k?1.5:null,tie:BRASS},t);if(k==1){Ci(m*7,-20,6.5,C(CREAM,1),8);Ci(m*7,-20,4.6,C(ORNG,1),5.8)}else if(k==2){g.strokeStyle=C(BRASS,1);g.lineWidth=3;g.beginPath();g.arc(0,-22,9,-1,3.6);g.stroke();Ci(-m*6,-42,8,C(BRASS,1),6);Ci(-m*6,-42,5,C(BRASS,.6),3.6)}else if(k){ln([[m*3,-29],[m*17,-31]],C(BRASS,1),2.2);fill(`M${m*16} -34L${m*22} -37V-25L${m*16} -28Z`,C(BRASS,1))}g.restore()}
  if(type=='banner'){const a=pt(0,-17,0),b=pt(0,17,0),w0=Math.sin(t*3)*2;poly([[a[0],a[1]-47],[b[0],b[1]-47],[b[0]+w0,b[1]-26],[a[0]+w0,a[1]-26]],C(CREAM,1));poly([[a[0],a[1]-47],[b[0],b[1]-47],[b[0],b[1]-44],[a[0],a[1]-44]],C(ORNG,1));g.save();const dx=b[0]-a[0],dy=b[1]-a[1],fl=dx<0?-1:1;g.transform(dx*fl/34,dy*fl/34,0,1,(a[0]+b[0])/2,(a[1]+b[1])/2);txt('FOUNDERS’',0,-38,6.6,C(T0,1));txt('DAY',0,-31,6,C(RUST,1));g.restore();ln([a,[a[0],a[1]-50]],C(BRASS,1),1.6);ln([b,[b[0],b[1]-50]],C(BRASS,1),1.6)}return}
 if(type=='float'){prism([[-l,6],[-l,19],[l-6,19],[l,12],[l,6]],-w,w,CREAM);side(w,()=>{for(let i=0;i<14;i++){g.fillStyle=C(i%2?ORNG:CREAM,S+.1);g.beginPath();g.arc(-l+4+i*8,-17,4,0,PI);g.fill()}R(-l,-19,l*2,2.6,C(BRASS,1));tS('MUNICITRON',0,-10,6.6,C(T0,1),{sp:1.4})});const q=pt(0,0,19);g.save();g.translate(...q);R(-3,-22,6,22,C(BRASS,.8));for(let i=0;i<3;i++){g.strokeStyle=C([ORNG,CREAM,T2][i],1);g.lineWidth=2.6;g.beginPath();g.ellipse(0,-38,28,10,i*PI/3+t*.3,0,TAU);g.stroke()}Ci(0,-38,9,C(BRASS,1));Ci(-3,-41,3,C(CREAM,1));g.restore();for(const[u,k]of[[-38,1],[38,0]]){const e=pt(u,0,19);g.save();g.translate(...e);person({k:'lady',c:k?PINK:T2,hair:k?3:0,front:1,m:1,arm:2.5+Math.sin(t*5+u)*.35,size:.9},t);g.restore()}return}
 if(type=='fire'){const RD='#D8402B';prism([[-l,8],[-l,30],[l-34,30],[l-33,40],[l-14,40],[l-8,27],[l,24],[l,8]],-w,w,RD);side(w,()=>{R(-l,-15,l*2,2.4,C(BRASS,S+.1));R(-l+4,-28,l*2-44,10,C('#A92E1E',S));for(let i=0;i<4;i++)R(-l+8+i*16,-27,12,8,C('#E9EFE9',S+.1),1);poly([[l-32,-38],[l-16,-38],[l-10,-26],[l-32,-26]],glass);head(l-24,27,1);R(l-20,-13,14,1,chrome);wheel(-l+24);wheel(l-20)});end(fd*l,()=>{lamps(16,13);R(-w-.4,-11,w*2+.8,3,chrome,1.5)});for(const v of[-7,7])poly([pt(-l-6,v-1.4,37),pt(l-26,v-1.4,43),pt(l-26,v+1.4,43),pt(-l-6,v+1.4,37)],C(CREAM,1));for(let i=0;i<11;i++){const u=-l+i*8;line3([],INK);const a=pt(u,-7,37.4+i*.6),b=pt(u,7,37.4+i*.6);ln([a,b],C(CREAM,.85),1.6)}const on=Math.sin(t*11)>0,q=pt(l-22,0,41);glow('#ff5a3a',14);Ci(q[0],q[1]-2,3.6,on?'#ffb39a':'#ff3a22');dark();return}
 if(type=='bus'){prism([[-l,8],[-l,40],[-l+4,44],[l-5,44],[l,39],[l,8]],-w,w,CREAM);side(w,()=>{R(-l,-19,l*2,11,C(col,S));R(-l,-21,l*2,1.6,C(BRASS,S+.1));for(let i=0;i<8;i++){const u=-l+7+i*18;R(u,-37,15,13,E('#7FBFC4','#ffe2a0'),2);if(i%3!=1){g.save();g.beginPath();g.rect(u,-37,15,13);g.clip();head(u+7.5,28,i+3);R(u+3.4,-25.4,8.4,5,C([T2,RUST,'#5B7FA8'][i%3],S));g.restore()}}R(l-16,-37,11,29,E('#5FA5AC','#ffe9b8'),2);ln([[l-10.5,-37],[l-10.5,-8]],C(INK,.8),1);tS('CITY LINES',-12,-13.6,7,C(CREAM,1),{sp:1.5});wheel(-l+26);wheel(l-30)});end(fd*l,()=>{if(fd>0){R(-w+3,-36,w*2-6,15,E('#8FCFD0','#33566c'),3);R(-9,-42.4,18,5,E(INK,'#ffd98a'),1);tE('58',0,-39.8,5,E(BRASS,INK))}else R(-w+5,-35,w*2-10,11,E('#7FBFC4','#ffe2a0'),3);R(-w,-20,w*2,3,C(BRASS,EN+.2));lamps(14,13);R(-w-.5,-10.5,w*2+1,3.4,chrome,1.5)});return}
 if(type=='van'){prism([[-l,8],[-l,38],[-l+3,41],[l-24,41],[l-20,39],[l-10,24],[l-2,21],[l,17],[l,8]],-w,w,CREAM);side(w,()=>{R(-l,-16,l*2,3,C(PINK,S));R(-l+6,-35,33,15,E('#CFEFE8','#ffe9b0'),2);R(-l+4,-37.6,37,4.6,C(ORNG,S+.1));for(let i=0;i<4;i++)R(-l+4+i*9.2,-37.6,4.6,5.4,C(CREAM,1));head(-l+22,27,5);R(-l+15,-23.6,14,4,C(CREAM,S+.1));poly([[l-25,-36],[l-20.5,-36],[l-12,-23],[l-25,-23]],glass);tS('ICES',-l+22,-11,6.4,C(ORNG,1),{sp:1});wheel(-l+17);wheel(l-17)});end(fd*(l-(fd>0?0:0)),()=>{lamps(14,11);R(-w,-10.4,w*2,3,chrome,1.4)});if(fd>0){poly([pt(l-20,-w+2,38),pt(l-20,w-2,38),pt(l-10.6,w-2,24.6),pt(l-10.6,-w+2,24.6)],E('#BFE6E2','#33566c'))}
  const q=pt(-10,0,41);g.save();g.translate(...q);fill('M-6 -12L0 2L6 -12Z',C('#D9A35A',.95));ln([[-4,-8],[2,-2]],C('#A8713A',1),.8);ln([[4,-8],[-2,-2]],C('#A8713A',1),.8);Ci(0,-15,7.4,C(PINK,1),6.6);Ci(0,-22,5.6,C(CREAM,1),5);Ci(1,-27,2,C(ORNG,1));g.restore();return}
 const wag=type=='wagon',pk=type=='pick',cv=type=='conv',fin=!wag&&!pk;
 const body=[[-l,8],[-l-.6,17],[-l+2,19.6],[-l+22,20],[l-26,20],[l-6,18.4],[l-1,15.6],[l,8]];
 prism(body,-w,w,col);
 if(fin)poly([[-l+1,18],[-l-4,26.5],[-l+4,25],[-l+26,19.6]].map(p=>pt(p[0],-w+1.4,p[1])),C(col,S*.8));
 poly([pt(l-28,-w+6,20.1),pt(l-9,-w+7,19),pt(l-9,w-7,19),pt(l-28,w-6,20.1)],C(col,.9)); // the bonnet's crease
 if(pk){poly([pt(-l+3,-w+3,19.8),pt(-6,-w+3,20),pt(-6,w-3,20),pt(-l+3,w-3,19.8)],C('#5A3A26',.7));for(const[u,v,h2]of[[-32,-6,PINK],[-20,3,BRASS],[-31,7,T2]]){const P=[[u-5,20],[u-5,28],[u+5,28],[u+5,20]];const o0=side;poly([pt(u-5,v-4,28),pt(u+5,v-4,28),pt(u+5,v+4,28),pt(u-5,v+4,28)],C(h2,1));poly([pt(u-5,v+4,19),pt(u+5,v+4,19),pt(u+5,v+4,28),pt(u-5,v+4,28)],C(h2,S));const e=fd*5;poly([pt(u+e,v-4,19),pt(u+e,v+4,19),pt(u+e,v+4,28),pt(u+e,v-4,28)],C(h2,EN))}}
 if(cv){poly([pt(-24,-w+5,20.2),pt(13,-w+5,20.2),pt(13,w-5,20.2),pt(-24,w-5,20.2)],C('#7A2C22',.8));const rider=(u,v,i,h2)=>{const q=pt(u,v,17);g.save();g.translate(...q);fill('M-5 2Q-5 -9 0 -9.4T5 2Z',C([T1,CREAM][i%2],.95));Ci(0,-13.4,3.9,C(SK[i*3%4],1),4.1);g.fillStyle=C(HAIR[(i*2+1)%6],1);g.beginPath();g.ellipse(-.4*fd,-14.4,4.3,4.2,0,Math.PI*.9,TAU*1.04);g.fill();if(i){fill('M-4.4 -13.6Q0 -20.6 4.4 -13.6Q2 -16 0 -16T-4.4 -13.6Z',C(ORNG,1));ln([[-3.6*fd,-12],[-11*fd,-13+Math.sin(t*13)*1.6]],C(ORNG,1),2)}g.restore()};
  const seat=(u)=>poly([pt(u,-w+6,20),pt(u,w-6,20),pt(u-2,w-6,26.4),pt(u-2,-w+6,26.4)],C(CREAM,.9));if(fd>0){seat(-19);seat(-3);rider(2,-7,0);rider(2,7,1)}else{rider(2,-7,0);rider(2,7,1);seat(-3);seat(-19)}
  poly([pt(14,-w+4,20),pt(14,w-4,20),pt(8,w-5,30),pt(8,-w+5,30)],E('#BFE6E2','#4d7890'));g.globalAlpha=1;poly([pt(8,-w+5,30),pt(8,w-5,30),pt(8,w-5,31.2),pt(8,-w+5,31.2)],chrome)}
 else{const rear=wag?-l+4:pk?-7:-23,P=[[rear,20],[rear+(wag?2:pk?1.5:8),30.4],[pk?12:wag?9:9,30.8],[pk?20:18,20]];prism(P,-w+3.4,w-3.4,'#2F7480',0);
  if(fd>0)poly([pt(P[2][0]+1,-w+5,30),pt(P[2][0]+1,w-5,30),pt(P[3][0]-.6,w-4,20.6),pt(P[3][0]-.6,-w+4,20.6)],E('#BFE6E2','#3b6076'));else poly([pt(P[1][0]-1,-w+5,29.6),pt(P[1][0]-1,w-5,29.6),pt(P[0][0]+.6,w-4,20.8),pt(P[0][0]+.6,-w+4,20.8)],E('#A9D9D6','#35586e'));
  side(w-3.4,()=>{g.fillStyle=glass;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],-p[1]):g.moveTo(p[0],-p[1]));g.closePath();g.fill();g.save();g.clip();head(4.5,25,c.id||1);if(!pk&&(c.id||0)%2)head(-9,24.6,(c.id||1)+2);g.restore();const m=(P[1][0]+P[2][0])/2-1;R(m-1.1,-31,2.4,11,C(type=='taxi'?BRASS:col,S));if(wag)R(-24,-31,2,11,C(col,S));ln([[P[0][0],-20],[P[1][0],-30.4]],C(col,S),2.4);ln([[P[2][0],-30.6],[P[3][0],-20.4]],chrome,1.6)});
  prism([[P[1][0]-1.4,30],[P[1][0]-.6,32.2],[P[2][0]-.4,32.5],[P[2][0]+1.6,30.4]],-w+2.8,w-2.8,type=='taxi'?col:col2);
  if(type=='taxi'){const q=pt(-3,0,32.4);g.save();g.translate(...q);if(N>.4)glow(BRASS,12);R(-7,-6,14,6,E(CREAM,'#fff0b8'),1.6);dark();txt('TAXI',0,-2.8,4.6,INK);g.restore()}
  if(type=='police'){const q=pt(-3,0,32.4),on=Math.sin(t*9)>0;g.save();g.translate(...q);if(on)glow('#ff5a3a',12);Ci(0,-2.4,3.2,on?'#ff6b4a':C(RUST,1),3.6);dark();g.restore()}
  if(wag)for(const v of[-8,8])poly([pt(-32,v-.8,32.6),pt(4,v-.8,33),pt(4,v+.8,33),pt(-32,v+.8,32.6)],chrome)}
 side(w,()=>{const cc=type=='taxi'?col:col2;if(wag){R(-l+3,-18.4,46,8.6,C('#A9713E',S+.06),1);for(let i=0;i<4;i++)R(-l+3+i*14.6,-18.4,1.8,8.6,C('#D9B27A',S+.1))}else if(type=='police'){R(-12,-19.6,30,11,C(CREAM,S+.1));spark(3,-14,4,C(BRASS,1),5,1.2)}else if(type=='taxi'){for(let i=0;i<14;i++)R(-l+4+i*5.4,-15.4+(i%2)*2.4,5.4,2.4,C(INK,.9));}else if(!pk)fill(`M${-l+1} -9.4L${-l+1} -15Q-10 -16.6 20 -12.4Q0 -9.4 ${-l+1} -9.4Z`,C(cc,S+.1));
  if(type!='taxi')ln([[-l+1,-15.4],[-4,-15.8],[l-4,-13]],chrome,1.3);for(const u of[-12,pk?-6:4,18])if(u<18||!cv)ln([[u,-19.4],[u+.6,-8.6]],C(col,S*.55),.7);R(-1,-17.6,4.6,1.2,chrome,.6);R(-l+4,-9,l*2-8,1.8,C('#1c3338',S));
  if(fin){fill(`M${-l+.4} -14L${-l-4} -26.6L${-l+5} -25.2L${-l+30} -19.6L${-l+20} -18Z`,C(col,S+.04));ln([[-l-4,-26.6],[-l+5,-25.2],[-l+30,-19.6]],chrome,1.1)}
  wheel(-l+18);wheel(l-18)});
 end(fd*(l+.3),()=>{lamps(14.6,w-5);if(fd>0){R(-w+9.5,-15.4,w*2-19,4.6,C('#3a4a4c',.8),1.6);for(let i=0;i<5;i++)R(-w+11+i*3.4,-15.4,1,4.6,chrome);R(-w-.4,-10.6,w*2+.8,3.2,chrome,1.5);Ci(-9,-9,1.8,chrome);Ci(9,-9,1.8,chrome)}else{R(-5,-15,10,4.2,C(BRASS,EN+.3),.8);tE('M-58',0,-12.7,3.2,INK);R(-w-.4,-10.4,w*2+.8,3.1,chrome,1.5)}});
 if(fin&&fd<0){for(const v of[-w+1.4,w-.4]){const q=pt(-l-3.4,v,22.6);if(N>.4||brake)glow('#ff4a2a',8);Ci(q[0],q[1],1.9,brake?'#ff5a3a':E('#D9402F','#ff5038'),2.5);dark()}}}

/* ======================================================================
   THE WARDROBE — clothes, hats and hand luggage for every other age.
   Drawn on the same little person: feet at 0,0, shoulders at -26, chin at -29.
   ====================================================================== */
const LONG={gown:1,robe:1,cloak:1,sari:1};          // hems that hide the legs
const CLO={
 // a bell of a skirt over a cage, small waist, ruffles
 gown(o,p){const y=-1.6,w=o.w||10.6;fill(`M-3 -19Q-${w-3} -13 -${w} ${y}Q0 ${y+3.4} ${w} ${y}Q${w-3} -13 3 -19Z`,p.cl);fill(`M.8 -19Q4 -12 4.6 ${y+1.7}Q8 ${y+1.2} ${w} ${y}Q${w-3} -13 3 -19Z`,p.cd);for(const k of[0,1]){g.strokeStyle=p.tr;g.lineWidth=1.3;g.beginPath();g.moveTo(-w+k*1.3+.6,y-1-k*4.2);g.quadraticCurveTo(0,y+2-k*4,w-k*1.3-.6,y-1-k*4.2);g.stroke()}fill('M-4.2 -26.6Q0 -28 4.2 -26.6L2.8 -18.4H-2.8Z',p.cl);fill('M1 -27.3Q3 -27.2 4.2 -26.6L2.8 -18.4H1Z',p.cd);if(p.front){fill('M-2 -27.2L0 -25L2 -27.2Z',p.sk);if(o.apron)fill('M-2.6 -18.6H2.6L5 -4Q0 -2.6 -5 -4Z',C(CREAM,1))}},
 // straight to the ankle, crossed at the breast, a wide sash
 robe(o,p){fill('M-5 -26.4Q0 -28.6 5 -26.4L6.4 -1.6Q0 .4 -6.4 -1.6Z',p.cl);fill('M1.4 -27.6Q4 -27.2 5 -26.4L6.4 -1.6Q4 -.7 2 -.5Z',p.cd);R(-5,-19.4,10,3,p.tr);if(p.front){ln([[-3.4,-26.8],[1.6,-19.6]],p.tr,1.3);ln([[3.4,-26.8],[-.6,-21.4]],p.tr,1.3);ln([[1,-16.4],[1.6,-9]],p.tr,1.3)}R(-6.2,-3.4,12.4,1.3,p.tr)},
 cloak(o,p){fill('M-4.4 -27Q0 -29 4.4 -27Q7.6 -14 7.4 -2Q0 1 -7.4 -2Q-7.6 -14 -4.4 -27Z',p.cl);fill('M1 -28Q3.4 -28 4.4 -27Q7.6 -14 7.4 -2Q4.6 -.8 2 -.6Q3 -14 1 -28Z',p.cd);if(p.front){fill('M-1.4 -27L-2.2 -1.4H1.8L1 -27Z',p.tr);Ci(0,-26.4,1.1,C(BRASS,1))}},
 sari(o,p){fill('M-4 -26.4Q0 -28 4 -26.4L3.4 -19L6 -1.6Q0 .4 -6 -1.6L-3.4 -19Z',p.cl);fill('M4 -26.4L5.6 -24L-3.6 -14.6L-4.6 -18Z',p.tr);fill('M1.4 -18Q3 -10 2.6 -.8Q4.6 -.9 6 -1.6L3.4 -19Z',p.cd);R(-5.8,-3.4,11.6,1.2,p.tr)},
 // tail coat, waistcoat, watch chain
 frock(o,p){fill('M-5.8 -26.2Q0 -29 5.8 -26.2L4.6 -17L6 -8.4H2.6L.6 -15L-1.6 -8.4H-6L-4.6 -17Z',p.cl);fill('M1.4 -27.6Q4.4 -27.2 5.8 -26.2L4.6 -17L6 -8.4H2.8Z',p.cd);if(p.front){fill('M-2.2 -27.6L-1.8 -14.6H2.8L3.4 -27.4Z',C(o.vest||BRASS,.95));fill('M-1.2 -27.6L.7 -22.6L2.6 -27.4Z',C(CREAM,1));fill('M-1.2 -27.4L.7 -26.2L2.6 -27.4V-25L.7 -26L-1.2 -25Z',C(o.tie||RUST,1));g.strokeStyle=C(CREAM,1);g.lineWidth=.6;g.beginPath();g.arc(1,-18.4,1.8,.2,2.9);g.stroke()}else R(-2.6,-17,5.2,1,p.td)},
 // doublet over hose, slashed sleeves, belt
 tunic(o,p){fill('M-5.2 -26.4Q0 -28.8 5.2 -26.4L4.2 -18.6L6.2 -11.6Q0 -9.8 -6.2 -11.6L-4.2 -18.6Z',p.cl);fill('M1.4 -27.8Q4 -27.4 5.2 -26.4L4.2 -18.6L6.2 -11.6Q4.4 -11 2 -10.8Z',p.cd);R(-4.5,-19.6,9,1.7,C(o.belt||BRASS,.95));if(p.front){ln([[0,-27],[0,-20]],p.td,1);for(const y of[-25,-22.8])Ci(0,y,.6,C(BRASS,1))}for(const x of[-3.6,0,3.6])ln([[x,-17],[x*1.3,-11.8]],p.td,.8)},
 // dropped waist, beads and fringe
 flap(o,p){fill('M-4.2 -26.8Q0 -28 4.2 -26.8L4.8 -14.6H-4.8Z',p.cl);fill('M1.2 -27.4L4.2 -26.8L4.8 -14.6H1.6Z',p.cd);R(-5,-15.6,10,1.8,p.tr);const n=7;for(let i=0;i<n;i++){const x=-4.8+i*9.6/(n-1),s=Math.sin(i*1.7)*.6+p.s*1.4;ln([[x,-14],[x*1.12+s,-9.4]],i%2?p.cl:p.tr,1.4)}if(p.front){g.strokeStyle=C(CREAM,1);g.lineWidth=.8;g.beginPath();g.moveTo(-1.8,-27);g.quadraticCurveTo(0,-16,1.8,-27);g.stroke()}},
 // open jacket, a T-shirt, one bright seam
 jacket(o,p){fill('M-5.8 -26.4Q0 -28.8 5.8 -26.4L5.2 -14.4H-5.2Z',p.cl);fill('M1.8 -27.7Q4.6 -27.2 5.8 -26.4L5.2 -14.4H2Z',p.cd);if(p.front){fill('M-1.8 -27.6L-1.4 -14.4H2.4L3.2 -27.5Z',C(o.tee||CREAM,1));fill('M-1.8 -27.6L.6 -25.6L3.2 -27.5L2.6 -28.2H-1.2Z',p.sk)}if(o.lit){if(N>.4&&!OUT)glow(o.lit,6);ln([[-5.4,-20.6],[-1.7,-20.6]],E(o.lit,o.lit),1.3);ln([[2.8,-20.6],[5.4,-20.6]],E(o.lit,o.lit),1.3);dark()}else if(o.band)R(-5.5,-21.6,p.front?3.8:11,1.8,C(o.band,1)),p.front&&R(2.8,-21.6,2.8,1.8,C(o.band,.8));if(o.pack)R(p.front?-6.6:-4,-25.4,p.front?1.8:8,9.4,C(o.pack,.9),1.4)},
 hoodie(o,p){fill('M-5.4 -26.6Q0 -29.4 5.4 -26.6L5.2 -13.4Q0 -12.2 -5.2 -13.4Z',p.cl);fill('M1.6 -28Q4.4 -27.6 5.4 -26.6L5.2 -13.4Q3.6 -13 2 -12.8Z',p.cd);if(p.front){fill('M-2.8 -17.6H3L3.8 -13.8H-3.6Z',p.cd);ln([[-.8,-26.6],[-1,-23.4]],C(CREAM,1),.7);ln([[1.2,-26.6],[1.2,-23.6]],C(CREAM,1),.7);if(o.logo)Ci(.2,-21,1.8,C(o.logo,1))}else{g.fillStyle=p.cd;g.beginPath();g.ellipse(0,-26.6,3.6,2.4,0,0,TAU);g.fill()}if(o.pack)R(p.front?-6.4:-4,-25,p.front?1.7:8,9.6,C(o.pack,.9),1.4)},
 // one piece: rail crews, astronauts, whoever wears tomorrow
 suit(o,p){fill('M-5 -26.6Q0 -28.8 5 -26.6L4.4 -12.8H-4.4Z',p.cl);fill('M1.6 -27.8Q4 -27.4 5 -26.6L4.4 -12.8H1.8Z',p.cd);const k=o.c3||ORNG;if(o.lit&&N>.4&&!OUT)glow(k,6);R(-4.6,-18.6,9.2,1.5,o.lit?E(k,k):C(k,1));if(p.front){ln([[-3.4,-26.8],[-.6,-18.6]],o.lit?E(k,k):C(k,1),1.2);R(1.4,-24.6,2.4,2,E(CYAN,'#bffcf6'))}dark();if(o.pack){R(p.front?-6.8:-4.4,-27,p.front?2.2:8.8,11,C(o.pack,.95),1.8);if(!p.front){R(-3,-25,2.4,6,C(k,1),1);R(.6,-25,2.4,6,C(k,.8),1)}}},
 // draped linen, bare arms, a long tail of cloth
 wrap(o,p){fill('M-4.8 -26.4Q0 -28.4 4.8 -26.4L4.2 -19L6.8 -8.4Q0 -6.6 -6.8 -8.4L-4.2 -19Z',p.cl);fill('M1.2 -27.6Q3.8 -27.2 4.8 -26.4L4.2 -19L6.8 -8.4Q4.6 -7.7 2.4 -7.4Z',p.cd);fill('M-4.8 -26.4L-2 -27.6L5 -18.4L4.4 -15.4Z',p.tr);ln([[-6,-10.4],[6,-10.4]],p.tr,1.1)},
 // plates and braid
 guard(o,p){fill('M-5.8 -26.4Q0 -28.8 5.8 -26.4L4.8 -12.6H-4.8Z',p.cl);fill('M1.6 -27.8L5.8 -26.4L4.8 -12.6H1.8Z',p.cd);R(-5.4,-17,10.8,1.8,C(INK,.9));if(p.front)for(const y of[-25,-22.6,-20.2]){Ci(-1.4,y,.75,C(BRASS,1));Ci(1.8,y,.75,C(BRASS,1))}Ci(-5.4,-26,1.7,C(BRASS,1),1.1);Ci(5.4,-26,1.7,C(BRASS,.8),1.1)}};
const HATS={
 top(o,y){const c=o.hc||'#241C18';R(-3.6,y-12,7.2,9.4,C(c,.95),.6);R(1,y-12,2.6,9.4,C(c,.55),.6);R(-3.7,y-4.6,7.4,1.5,C(o.hb||RUST,1));Ci(.3,y-2.6,6.2,C(c,.85),1.4)},
 bowler(o,y){const c=o.hc||'#2B2420';fill(`M-4 ${y-2.6}Q-4.2 ${y-8.4} 0 ${y-8.4}T4 ${y-2.6}Z`,C(c,.95));R(-3.9,y-3.8,7.8,1.2,C(o.hb||INK,.8));Ci(.3,y-2.4,5.8,C(c,.8),1.3)},
 bonnet(o,y,front){const c=o.hc||CREAM;if(front){fill(`M-5.6 ${y+2}Q-7 ${y-8} .4 ${y-8}T5.8 ${y+2}Q4.6 ${y-4.6} .4 ${y-4.6}T-5.6 ${y+2}Z`,C(c,1))}else{Ci(0,y-1,5.6,C(c,1),6);Ci(1.6,y-1,3.6,C(c,.7),5)}ln([[-4.6,y+2],[-1,y+6]],C(o.hb||RUST,1),1.2);ln([[4.6,y+2],[1,y+6]],C(o.hb||RUST,1),1.2)},
 cloche(o,y,front){const c=o.hc||ORNG;fill(`M-5 ${y+.8}Q-5.2 ${y-6.8} .2 ${y-6.8}T5 ${y}Q0 ${y-2} -5 ${y+.8}Z`,C(c,1));fill(`M1.6 ${y-6.6}Q5 ${y-5.8} 5 ${y}L1.8 ${y-1.4}Z`,C(c,.65));ln([[-4.8,y-1.6],[4.8,y-2.2]],C(o.hb||CREAM,1),1.2);if(front)Ci(-3.6,y-2.4,1.5,C(o.hb||CREAM,1))},
 beret(o,y){const c=o.hc||RUST;fill(`M-4.6 ${y-2.4}Q-7.4 ${y-6.4} -1 ${y-7}T5 ${y-3.2}Q0 ${y-3.6} -4.6 ${y-2.4}Z`,C(c,1));Ci(-.8,y-7,.8,C(c,.6))},
 plume(o,y){const c=o.hc||INK;fill(`M-4 ${y-2.6}Q-4.4 ${y-7.4} 0 ${y-7.6}T4 ${y-2.6}Z`,C(c,.95));Ci(.2,y-2.6,6,C(c,.85),1.5);g.strokeStyle=C(o.hb||RUST,1);g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(-2.6,y-4);g.quadraticCurveTo(-6,y-12,-9.6,y-7.4);g.stroke();R(-3.9,y-4,7.8,1.1,C(BRASS,1))},
 caul(o,y,front){const c=o.hc||CREAM;fill(`M-5 ${y+3}Q-6 ${y-6} 0 ${y-6.2}T5 ${y+3}Q4.4 ${y-3.4} 0 ${y-3.6}T-5 ${y+3}Z`,C(c,1));if(!front)Ci(0,y-.4,4.8,C(c,.95),5)},
 douli(o,y){const c=o.hc||'#E2BE78';fill(`M-9.4 ${y-1.6}L0 ${y-9.4}L9.4 ${y-1.6}Q0 ${y+1.2} -9.4 ${y-1.6}Z`,C(c,1));fill(`M0 ${y-9.4}L9.4 ${y-1.6}Q5.4 ${y-.3} 2 ${y-.2}Z`,C(c,.66));ln([[-5.6,y-4.4],[5.6,y-4.4]],C(c,.5),.7)},
 bun(o,y,front,ink,hr){Ci(0,y-6.6,2.7,hr,2.4);ln([[-4,y-8.4],[4,y-5.2]],C(o.hc||BRASS,1),1.1);Ci(4.2,y-5.1,1,C(o.hb||RUST,1))},
 helm(o,y,front,ink){const c=o.hc||CREAM;Ci(0,y-.6,5.9,C(c,1),6);fill(`M1.8 ${y-6.4}Q6 ${y-5.4} 5.9 ${y-.4}T1.8 ${y+5.2}Z`,C(c,.7));if(front){fill(`M-3.2 ${y-2.8}Q1 ${y-4.6} 5 ${y-2.6}Q5.6 ${y+1.8} 3.2 ${y+2.8}Q-.6 ${y+3.4} -2.8 ${y+2}Z`,E(o.hv||'#2F7480',o.hvn||'#7fe6ea'));ln([[-1.8,y-1.6],[.8,y-2.4]],C(CREAM,1),.9)}},
 bubble(o,y,front){g.globalAlpha*=.34;Ci(0,y-.6,7,E('#CFEFF4','#7fd6e4'),7.2);g.globalAlpha/=.34;g.strokeStyle=C(CREAM,1);g.lineWidth=.9;g.beginPath();g.ellipse(0,y-.6,7,7.2,0,0,TAU);g.stroke();ln([[-4,y-4],[-2,y-5.8]],C(CREAM,1),1.2);R(-4.6,y+4.8,9.2,1.8,C(o.hc||ORNG,1),.8)},
 hood(o,y,front){const c=o.hc||o.c;if(front)fill(`M-5.4 ${y+4}Q-6.6 ${y-7} .4 ${y-7}T5.6 ${y+4}Q4.8 ${y-3.8} .8 ${y-3.8}T-3.4 ${y+4}Z`,C(c,1));else{Ci(0,y-.6,5.4,C(c,1),6);fill(`M1.4 ${y-6.4}Q5.4 ${y-5} 5.4 ${y}V${y+4}H2Z`,C(c,.65))}},
 beanie(o,y){const c=o.hc||ORNG;fill(`M-4.4 ${y-1.4}Q-4.6 ${y-7} 0 ${y-7}T4.4 ${y-1.4}Z`,C(c,1));R(-4.6,y-3,9.2,1.9,C(c,.7),.8)},
 band(o,y){R(-4.3,y-3.4,8.6,1.7,C(o.hc||CYAN,1),.6)},
 perm(o,y,front,ink,hr){for(const[a,b,r]of[[-4.4,-1,2.8],[-3.4,-4.6,3],[0,-6.2,3.4],[3.6,-4.6,3],[4.8,-.6,2.6],[-4.8,2.4,2.4],[4.6,2.6,2.2]])if(front||1)Ci(a,y+b,r,hr);if(!front)Ci(0,y,5,hr,5.6)},
 mohawk(o,y,front,ink){const c=o.hc||PINK;fill(`M-3 ${y-3}L-4.6 ${y-9}L-1.8 ${y-6.6}L-1 ${y-11}L1 ${y-6.8}L3.2 ${y-9.6}L3 ${y-3}Z`,E(c,c))},
 phones(o,y,front){g.strokeStyle=C(o.hc||INK,1);g.lineWidth=1.4;g.beginPath();g.arc(0,y-.4,4.9,PI*1.05,TAU*.98);g.stroke();for(const z of[-1,1])Ci(z*4.6,y+.2,1.6,C(o.hb||ORNG,1),2.2)},
 visor(o,y,front){const c=o.hc||CYAN;if(front){if(N>.4&&!OUT)glow(c,7);R(-1.4,y-1.7,6,2.5,E(c,c),1);dark()}else R(-4,y-1.4,8,1.2,C(INK,1))},
 mask(o,y,front){if(front)fill(`M-1.6 ${y+.9}H4L3.4 ${y+3.6}Q1 ${y+4.8} -1 ${y+3.4}Z`,C(o.hc||CREAM,1))},
 goggles(o,y,front){R(-4.2,y-3.6,8.4,1.3,C('#5A3A24',1));if(front)for(const x of[-.6,2.8]){Ci(x,y-3,1.7,C(BRASS,1));Ci(x,y-3,1,E('#4FA38C','#9fe8d0'))}},
 scarf(o,y,front){const c=o.hc||T2;fill(`M-5.2 ${y+5}Q-6 ${y-6.6} .2 ${y-6.6}T5.2 ${y+5}Q0 ${y+7} -5.2 ${y+5}Z`,C(c,1));if(front){Ci(.8,y+.1,3.3,C(SK[o.skin||0],.95),3.6);Ci(.7,y+.1,.5,C('#1B2226',1),.7);Ci(2.7,y,.5,C('#1B2226',1),.7)}},
 wreath(o,y){for(let i=0;i<6;i++)Ci(-4+i*1.6,y-3.6-Math.sin(i/5*PI)*1.6,1.4,C([PINK,BRASS,CREAM][i%3],1))},
 hard(o,y,front){const c=o.hc||BRASS;fill(`M-4.6 ${y-2}Q-4.6 ${y-7.4} 0 ${y-7.4}T4.6 ${y-2}Z`,C(c,1));R(-1,y-7.8,2,4,C(c,.75),1);Ci(.8,y-2,5.8,C(c,.8),1.1)},
 halo(o,y){const c=o.hc||CYAN;if(N>.4&&!OUT)glow(c,7);g.strokeStyle=E(c,c);g.lineWidth=1.3;g.beginPath();g.ellipse(0,y-7.4,4.6,1.5,0,0,TAU);g.stroke();dark()},
 turban(o,y,front){const c=o.hc||CREAM;Ci(0,y-4,5.4,C(c,1),3.8);ln([[-4.6,y-3],[3,y-7]],C(c,.65),1);ln([[-3.6,y-1.8],[4.6,y-5]],C(c,.65),1);if(front)Ci(.6,y-5.4,1.1,C(o.hb||RUST,1))},
 petal(o,y,front,ink){const c=o.hc||PINK;for(let i=0;i<5;i++){g.fillStyle=C(c,i%2?1:.75);g.beginPath();g.ellipse(-4+i*2,y-5.4-Math.sin(i/4*PI)*1.6,1.9,3.6,(i-2)*.4,0,TAU);g.fill()}}};
const HOLD={
 cane(h){ln([[h[0],h[1]],[h[0]+1.6,0]],C('#4A2E1C',1),1.2);Ci(h[0],h[1],1.3,C(BRASS,1))},
 basket(h,o){g.strokeStyle=C('#8A5A30',1);g.lineWidth=1;g.beginPath();g.arc(h[0],h[1]+3,3.6,PI,0);g.stroke();fill(`M${h[0]-4.6} ${h[1]+3}H${h[0]+4.6}L${h[0]+3.4} ${h[1]+7.6}H${h[0]-3.4}Z`,C('#C08A4E',1));for(let i=0;i<3;i++)Ci(h[0]-2.6+i*2.6,h[1]+2.4,1.5,C([RUST,T3,BRASS][i],1))},
 phone(h){R(h[0]-.6,h[1]-3.4,2.4,4.2,C('#12181E',1),.5);R(h[0]-.2,h[1]-3,1.6,3.2,E('#8FD6F0','#dff6ff'))},
 tablet(h){R(h[0]-1,h[1]-5,6,7.4,C('#12181E',1),.8);R(h[0]-.3,h[1]-4.3,4.6,6,E('#8FD6F0','#dff6ff'))},
 cup(h,o){fill(`M${h[0]-1.4} ${h[1]-3.4}H${h[0]+1.8}L${h[0]+1.4} ${h[1]+1}H${h[0]-1}Z`,C(CREAM,1));R(h[0]-1.4,h[1]-2.2,3.2,1.6,C(o.cc||T2,1))},
 boom(h){R(h[0]-6,h[1]+.6,12,7,C('#2A2A2E',1),1);for(const z of[-3.4,3.4]){Ci(h[0]+z,h[1]+4.6,2.2,C('#8A8F96',1));Ci(h[0]+z,h[1]+4.6,1,C(INK,1))}R(h[0]-1.4,h[1]+2,2.8,1.6,E(ORNG,'#ff8a5a'));ln([[h[0]-4,h[1]+.6],[h[0]-4,h[1]-1],[h[0]+4,h[1]-1],[h[0]+4,h[1]+.6]],C('#8A8F96',1),1)},
 board(h,o){g.save();g.translate(h[0]+.6,h[1]+4);g.rotate(1.25);R(-7,-1.2,14,2.4,C(o.cc||PINK,1),1.2);Ci(-4.4,1.8,1.2,C(CREAM,1));Ci(4.4,1.8,1.2,C(CREAM,1));g.restore()},
 lantern(h,o){ln([[h[0],h[1]],[h[0],h[1]+2.6]],C(INK,1),.8);if(N>.4&&!OUT)glow('#ffb14a',10);R(h[0]-2.6,h[1]+2.6,5.2,6,E(o.cc||ORNG,'#ffc45a'),1.6);dark();R(h[0]-1.8,h[1]+2,3.6,1,C(INK,1));R(h[0]-1.8,h[1]+8.2,3.6,1,C(INK,1))},
 scroll(h){R(h[0]-3.6,h[1]-1.6,7.6,2.8,C('#F3E6C6',1),1.4);R(h[0]-.4,h[1]-1.6,1.2,2.8,C(RUST,1))},
 fan(h,o){g.fillStyle=C(o.cc||RUST,1);g.beginPath();g.moveTo(h[0],h[1]);g.arc(h[0],h[1],6,-2.5,-.5);g.fill();for(let i=0;i<4;i++)ln([[h[0],h[1]],[h[0]+Math.cos(-2.3+i*.55)*5.8,h[1]+Math.sin(-2.3+i*.55)*5.8]],C(CREAM,1),.6)},
 tool(h){ln([[h[0]-1,h[1]+3],[h[0]+1.6,h[1]-7]],C('#A9B4B4',1),1.8);Ci(h[0]+1.9,h[1]-8,2.3,C('#A9B4B4',1));Ci(h[0]+2.4,h[1]-9.2,1,C(INK,1))},
 parasol(h,o){const x=h[0]+1,y=h[1];ln([[x,y+1],[x+1.6,y-27]],C('#5A3A24',1),1);for(let i=0;i<5;i++){g.fillStyle=C(i%2?CREAM:o.cc||PINK,i<3?1:.72);g.beginPath();g.moveTo(x+1.6,y-31);g.lineTo(x-10.4+i*4.8,y-22+Math.sin(i/5*PI)*2.6);g.lineTo(x-5.6+i*4.8,y-22+Math.sin((i+1)/5*PI)*2.6);g.fill()}},
 plant(h){R(h[0]-2.4,h[1],4.8,4,C('#C9705A',1),.8);for(const[a,b]of[[-2,-3],[2,-3.6],[0,-6]])Ci(h[0]+a,h[1]+b,2.3,C('#3E9A63',1),2.8)},
 pole(h,o,t){const y=-28;ln([[-15,y+1.4],[0,y-.6],[15,y+1.4]],C('#8A5A30',1),1.4);for(const z of[-1,1]){ln([[z*14,y+1],[z*11.6,y+13]],C(INK,1),.5);ln([[z*14,y+1],[z*16.4,y+13]],C(INK,1),.5);fill(`M${z*14-4.4} ${y+13}H${z*14+4.4}L${z*14+3} ${y+18}H${z*14-3}Z`,C('#C08A4E',1));for(let i=0;i<3;i++)Ci(z*14-2.6+i*2.6,y+12.4,1.6,C([RUST,BRASS,T3][i],1))}},
 guitar(h){g.save();g.translate(2,-19);g.rotate(-.5);Ci(-3,0,3.6,C('#B4602A',1),3);Ci(1,0,2.6,C('#B4602A',1),2.2);R(2,-.7,10,1.4,C('#4A2E1C',1));Ci(-1,0,1,C(INK,1));g.restore()},
 orb(h,o,t){const c=o.cc||CYAN;if(N>.4&&!OUT)glow(c,9);Ci(h[0]+1,h[1]-7+Math.sin((t||0)*2)*1.2,2.4,E(c,c));dark();Ci(h[0]+.4,h[1]-7.8+Math.sin((t||0)*2)*1.2,.8,C(CREAM,1))}};

/* ---- masonry: roofs, domes and trims the ages share. Walls are the caller's own ---- */
/* a ridge along x: the near slope faces us, the gable end faces right */
const gable=(x0,y0,x1,y1,z,r,roof,wall,ov=5)=>{const m=(y0+y1)/2;p3([[x0-ov,y0-ov,z-ov*.5],[x1+ov,y0-ov,z-ov*.5],[x1+ov,m,z+r],[x0-ov,m,z+r]],C(roof,.6));if(wall)p3([[x1,y0,z],[x1,y1,z],[x1,m,z+r-1]],C(wall,LX+.05));p3([[x0-ov,m,z+r],[x1+ov,m,z+r],[x1+ov,y1+ov,z-ov*.5],[x0-ov,y1+ov,z-ov*.5]],C(roof,.93,1,.85))};
/* a ridge along y: the gable end faces lower left, a slope shows on the right */
const gableY=(x0,y0,x1,y1,z,r,roof,wall,ov=5)=>{const m=(x0+x1)/2;p3([[x0-ov,y0-ov,z-ov*.5],[m,y0-ov,z+r],[m,y1+ov,z+r],[x0-ov,y1+ov,z-ov*.5]],C(roof,.98,1,.85));if(wall)p3([[x0,y1,z],[x1,y1,z],[m,y1,z+r-1]],C(wall,LY+.03));p3([[m,y0-ov,z+r],[x1+ov,y0-ov,z-ov*.5],[x1+ov,y1+ov,z-ov*.5],[m,y1+ov,z+r]],C(roof,.56,1,.6))};
/* four slopes to a point, or to a flat top when k<1 */
const hip=(x0,y0,x1,y1,z,r,c,k=1,ov=4)=>{x0-=ov;y0-=ov;x1+=ov;y1+=ov;const cx=(x0+x1)/2,cy=(y0+y1)/2,q=(x,y)=>[x+(cx-x)*k,y+(cy-y)*k,z+r],a=q(x0,y0),b=q(x1,y0),d=q(x1,y1),e=q(x0,y1);p3([[x0,y1,z],[x1,y1,z],d,e],C(c,LY+.1,1,.6));p3([[x1,y1,z],[x1,y0,z],b,d],C(c,LX+.06,1,.4));if(k<1)p3([a,b,d,e],Ct(c))};
const spire=(cx,cy,r,z,h,c)=>{const[a,b]=iso(cx,cy,z),w=r*1.2247,q=r*.7071;poly([[a-w,b],[a,b-h],[a+w*.18,b+q*.98],[a-w*.6,b+q*.8]],C(c,.9,1,.5));poly([[a+w,b],[a,b-h],[a+w*.18,b+q*.98],[a+w*.7,b+q*.72]],C(c,.5,1,.3))};
/* o: 'onion' swells past its drum */
const dome=(cx,cy,r,z,h,c,o)=>{const[a,b]=iso(cx,cy,z),w=r*1.2247,q=r*.7071,B=o=='onion'?w*1.28:w,top=b-h;const path=()=>{g.beginPath();g.moveTo(a-w,b);if(o=='onion'){g.bezierCurveTo(a-B*1.3,b-h*.42,a-w*.5,b-h*.62,a,top);g.bezierCurveTo(a+w*.5,b-h*.62,a+B*1.3,b-h*.42,a+w,b)}else{g.bezierCurveTo(a-w,b-h*.72,a-w*.55,top,a,top);g.bezierCurveTo(a+w*.55,top,a+w,b-h*.72,a+w,b)}g.ellipse(a,b,w,q,0,0,PI);g.closePath()};g.save();g.fillStyle=C(c,.95,1,.5);path();g.fill();path();g.clip();g.fillStyle=C(c,.52,1,.3);g.beginPath();g.moveTo(a+w*.3,b+q*1.2);g.bezierCurveTo(a+w*.72,b-h*.2,a+w*.5,b-h*.8,a,top-2);g.lineTo(a+w*2,top-4);g.lineTo(a+w*2,b+q*1.4);g.fill();g.restore()};
/* n windows round the near half of a drum; f(x,y,w,i,edge) paints one, foot at x,y */
const round=(cx,cy,r,z,n,f)=>{const[a,b]=iso(cx,cy,z);for(let i=0;i<n;i++){const q=(i+.5)/n*PI,s=Math.sin(q);f(a-Math.cos(q)*r*1.2247,b+s*r*.7071,.25+.75*s,i,q)}};
const archP=(x,z,w,h)=>`M${x} ${-z}V${-z-h+w*.5}Q${x} ${-z-h} ${x+w/2} ${-z-h}T${x+w} ${-z-h+w*.5}V${-z}Z`;
const archW=(x,z,w,h,i,j,fr=CREAM,L=LY)=>{fill(archP(x-1.4,z-1,w+2.8,h+2.4),C(fr,L+.14));fill(archP(x,z,w,h),glassCol(i,j));R(x+w/2-.5,-z-h+1,1,h-1,C(fr,L+.1))};
const pointP=(x,z,w,h)=>`M${x} ${-z}V${-z-h*.62}Q${x+w*.06} ${-z-h*.88} ${x+w/2} ${-z-h}Q${x+w*.94} ${-z-h*.88} ${x+w} ${-z-h*.62}V${-z}Z`;
/* a plain opening in one tone, for glass that needs no frame */
const pane=(x,z,w,h,i,j)=>R(x,-z-h,w,h,glassCol(i,j));
const panes=(x0,x1,z0,z1,nx,nz,gap,s)=>{const w=(x1-x0)/nx,h=(z1-z0)/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)R(x0+i*w+gap/2,-z0-(j+1)*h+gap/2,w-gap,h-gap,glassCol(i+s,j+s*3))};
const bricks=(x0,x1,z0,z1,c,L,d=.6)=>{for(let j=0;j<(z1-z0)/5;j++)for(let i=0;i<(x1-x0)/15;i++)if(hash(i+x0,j*1.7)>d){const u=x0+2+i*15+(j%2)*6;if(u+7<=x1||u<x0+15)R(u,-z0-j*5-3.4,7,1.3,C(c,L))}};
const board=(x,z,w,h,c,s,size,tc,L=LY,o={})=>{R(x,-z-h,w,h,C(c,L+.06),o.r||1);txt(s,x+w/2,-z-h/2+.3,size,C(tc,1),{sp:o.sp==null?.6:o.sp})};
const cog=(x,y,r,n,rot,c,c2)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*4;i++){const a=rot+i/(n*4)*TAU,k=i%4<2?r:r*.8;i?g.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k):g.moveTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}g.closePath();g.fill();if(c2){Ci(x,y,r*.55,c2);for(let i=0;i<4;i++)ln([[x,y],[x+Math.cos(rot+i*PI/2)*r*.6,y+Math.sin(rot+i*PI/2)*r*.6]],c,r*.13);Ci(x,y,r*.17,c)}};
/* a beast seen flat from the side, nose to +x; ph turns the legs */
const horse=(ph,c='#7A4A2C',mane='#2B1A16',tack=RUST,L=.95)=>{g.lineCap='round';const leg=(x,p,k)=>{const s=Math.sin(ph+p)*4.6,l=Math.max(0,Math.cos(ph+p))*2.4;ln([[x,-13],[x+s*.5+.8,-6.6],[x+s,-l]],C(c,L*k),2.6);ln([[x+s,-l-.4],[x+s+1.4,-l-.2]],C(mane,L),2.4)};leg(-9.4,1.9,.6);leg(8.6,PI+1.9,.6);fill('M-13 -18Q-12 -24 -4 -23Q4 -21.6 9 -24.4L15 -33.4Q17 -36.4 20 -35L25 -29.6Q25.6 -27.4 22.4 -27.4L18.6 -28.4Q15.4 -20 11.6 -14.6Q4 -11 -4 -12.4Q-12 -11.6 -13 -18Z',C(c,L));leg(-10.6,0,.88);leg(9.4,PI,.88);fill('M9 -24.6L15.4 -34.6L18.4 -36.4L16.6 -30L12.6 -23Z',C(mane,L));ln([[-12.6,-20],[-16.4,-15],[-15.4,-8]],C(mane,L),2.6);Ci(20.4,-32,.8,C('#12100E',1));if(tack){ln([[8.4,-24.6],[11.6,-14.4]],C(tack,L+.05),1.6);ln([[11,-19],[-13,-18]],C(tack,L),1.1);ln([[22.4,-32.4],[21,-27.6]],C(tack,L),1)}g.lineCap='butt'};
/* four walls with a door side and a plain side, ready for a roof */
const walls=(x0,y0,x1,y1,z0,z1,c,fl,fr)=>{box(x0,y0,z0,x1,y1,z1,c);if(fl)onL(y1,fl);if(fr)onR(x1,fr)};
/* the council's hoarding on ground kept for something grand; each age letters its own */
function sites(list,o={}){for(const[k,a,b]of list){tpl('R.'+k,0,150,160,20,{quiet:1});add('rl'+k,[2,2,160,148],1,()=>{lawn(2,2,160,148,o.grass||'#A9CDA6');lawn(30,60,130,120,o.dirt||'#CDBE98');line3([[30,60],[130,60],[130,120],[30,120],[30,60]],C(CREAM,1),1.2)},0,{flat:1});
 add('board'+k,[34,122,126,128],72,()=>{for(const x of[44,116])pole(x,125,0,30,o.post||INK,3);onL(128,()=>{R(32,-66,96,40,C(o.back||INK,LY),2);R(34,-64,92,36,C(o.face||CREAM,LY+.2),1);R(34,-64,92,11,C(o.head||ORNG,LY+.14));txt(o.top||'FUTURE SITE OF',80,-58.2,6.8,C(o.htxt||CREAM,1),{sp:.8});txt(a,80,-46.6,9.4,C(o.ink||T0,1),{sp:.6});txt(b,80,-35.6,9.4,C(o.ink||T0,1),{sp:.6})})});
 for(const[x,y]of[[36,66],[124,66],[80,90]])add('stake'+x,[x-2,y-2,x+2,y+2],20,()=>{pole(x,y,0,16,'#B9773F',1.8);const p=iso(x,y,16);poly([p,[p[0]+9,p[1]+2.4],[p[0],p[1]+5.4]],C(RUST,1))});for(const[x,y,q]of o.folk||[])idle(x,y,q);for(const[x,y,v]of[[14,24,0],[148,28,4],[12,136,1]])plant(x,y,v)}}
/* grass, two paths and a pond; every age plants its own middle */
function parkGround(o={}){tpl('park',0,150,330,10,{wide:1,always:1});add('parkground',[2,2,328,148],1,()=>{const q=(x0,y0,x1,y1,c,s)=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],Ct(c,s)),gr=o.grass||'#86BE97',pa=o.path||'#EADFC2';q(2,2,328,148,gr);if(o.under)o.under(q);q(2,68,328,82,pa);q(158,2,172,148,pa);const[a,b]=iso(165,75);Ci(a,b,60,Ct(pa),35);if(o.pond!==0){const[c,d]=iso(264,112);Ci(c,d,50,C(o.bank||'#CDBE98',1),20);Ci(c,d,46,LS.s>.5?C('#CFE3E6',1):E((o.pond||['#59B9C0'])[0],(o.pond||[0,'#2f7f94'])[1]),17.6);if(LS.s<.5){ln([[c-24,d-4],[c-8,d-4]],C(CREAM,1),1.4);ln([[c+4,d+6],[c+22,d+6]],C(CREAM,1),1.4)}}
 if(LS.s<.5&&o.flowers!==0)for(let i=0;i<60;i++){const x=6+hash(i,5)*318,y=5+hash(i,6)*140;if(Math.abs(y-75)<12||Math.abs(x-165)<12||Math.hypot(x-165,y-75)<52||Math.hypot(x-264,y-112)<44)continue;const[c,d]=iso(x,y);Ci(c,d,1.3,C((o.flowers||[CREAM,ORNG,PINK,BRASS])[i%4],1))}},0,{flat:1})}
const flatLot=(name,w,c,f,o={})=>{tpl(name,0,150,w,10,{always:1,...o});add(name+'ground',[2,2,o.wide?328:162,148],1,()=>{lawn(2,2,o.wide?328:162,148,c);if(f)f()},0,{flat:1})};
/* notes over a stage while the concert lasts */
const notes=(x,y,z,t,sym=['♪','♫','♩'])=>{if(MUSIC<=0)return;const[a,b]=iso(x,y,z);for(let i=0;i<6;i++){const q=(t*.42+i/6)%1;txt(sym[i%sym.length],a-24+i*10+Math.sin(q*7+i)*7,b-q*54,13,`rgba(${N>.5?'255,226,150':'11,67,80'},${(Math.min(1,q*5)*(1-q)).toFixed(2)})`)}};
/* a deterministic dresser: base is the age's twelve, pick lists vary the rest */
const wardrobe=(base,v)=>i=>{const o={...base[i%base.length]};if(i>=base.length){const h=n=>hash(i*2.3+1,n);if(v.c)o.c=v.c[Math.floor(h(41)*v.c.length)];if(v.c2&&!o.keep)o.c2=v.c2[Math.floor(h(49)*v.c2.length)];o.skin=Math.floor(h(42)*4);o.hair=h(43)>.93?5:Math.floor(h(44)*5);const s=v[o.k];if(s){if(s.c)o.c=s.c[Math.floor(h(41)*s.c.length)];if(s.hat)o.hat=s.hat[Math.floor(h(46)*s.hat.length)];if(s.carry)o.carry=s.carry[Math.floor(h(47)*s.carry.length)];if(s.hc)o.hc=s.hc[Math.floor(h(48)*s.hc.length)]}}return o};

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

let FO=[{k:'man',c:'#3E6F8E',c2:'#27475C',hat:'fedora',carry:'case',hc:'#5B4A3A'},{k:'lady',c:ORNG,c2:CREAM,hair:3,carry:'bag',cc:CREAM,dot:1},{k:'lady',c:'#2FA39A',hair:2,hat:'pill',hc:CREAM,carry:'shop',skin:1},{k:'boy',c:'#D8402B',c2:'#3E6F8E',hat:'cap',hair:0,skin:0,size:.8,carry:'cone'},{k:'coat',c:'#C08A4E',c2:'#4A3A32',hat:'fedora',hc:'#3A4A4C',skin:2},{k:'girl',c:PINK,hair:1,size:.78,carry:'balloon',skin:0},{k:'work',c:CREAM,c2:'#3E6F8E',hat:'cap',hc:'#3E6F8E',skin:1,hair:0},{k:'lady',c:'#F1C24A',hair:0,skin:2,hat:'sun',carry:'bag',dot:1},{k:'man',c:'#8C3F33',c2:'#E8DCC0',hair:2,skin:3,tie:BRASS},{k:'lady',c:'#F08FB0',hair:4,skin:0,carry:'shop',cc:T2},{k:'coat',c:'#2F5F63',c2:'#22343A',hat:'fedora',hc:'#2B3A3E',carry:'case',hair:5},{k:'man',c:CREAM,c2:CREAM,hat:'cap',hc:CREAM,tie:'#3E6F8E',skin:0}];
/* ---- the block: every building is its own drawing --------------------------- */
let TPL={},cur=null;                        // a building: its lot, its height, its parts
/* ax,ay: front left corner of the drawing; w: its width; h: roof height the crane builds to */
const tpl=(name,ax,ay,w,h,o={})=>{cur=TPL[name]=Object.assign({name,ax,ay,w,h,parts:[],k:1},o)};
const bounds=n=>{const w=n.wx||0;return[(n.x0-n.y1)*KX-w-26,(n.x0+n.y0)*KY-n.h-26,(n.x1-n.y0)*KX+w+26,(n.x1+n.y1)*KY+22]};
const add=(id,box,h,draw,live,o={})=>{const n=Object.assign({id,x0:box[0],y0:box[1],x1:box[2],y1:box[3],h,draw,live,z0:0},o);n.sb=bounds(n);cur.parts.push(n);return n};
/* people with something to do; x,y on the ground */
const idle=(x,y,o,f)=>add('idle'+x+'.'+y,[x-3,y-3,x+3,y+3],46,0,t=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);Ci(1.5,.4,7,SHADE(),3.2);person({...o,...(f?f(t):0),size:o.size||1},t);g.restore()},{wx:16,idle:[x,y]});
const sitter=(x,y,o)=>add('sit'+x+'.'+y,[x-3,y+6,x+3,y+10],40,0,t=>{const[a,b]=iso(x,y);g.save();g.translate(a-4,b+5);person({...o,sit:1,m:1,carry:'',arm:.9,size:.95},t);g.restore()},{wx:16,idle:[x,y]});
const put=(k,x,y)=>add('prop.'+k+x+'.'+y,[x-9,y-7,x+9,y+7],k=='cart'?58:42,k=='cart'?0:()=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);KIT.prop[k]();g.restore()},k=='cart'?t=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);KIT.prop.cart(t);g.restore()}:0,{wx:26});
const plant=(x,y,v)=>add('tree'+x+'.'+y,[x-3,y-3,x+3,y+3],58,0,0,{tree:v,wx:16,tx:x,ty:y});
/* window with a frame, a sill and sometimes a blind; (x,z) is its foot on the wall */
const win=(x,z,w,h,i,j,fr=CREAM,L=LY)=>{R(x-1.2,-z-h-1.2,w+2.4,h+2.4,C(fr,L+.16));R(x,-z-h,w,h,glassCol(i,j));const q=hash(j*3+1,i*7);if(q<.32)R(x,-z-h,w,h*(.25+q),E('#F1E3BF','#ffe9b8'));else if(q>.72){const k=E('#F3C9A0','#ffcf94');fill(`M${x} ${-z-h}H${x+w*.42}Q${x+w*.3} ${-z-h*.4} ${x} ${-z-h*.25}Z`,k);fill(`M${x+w} ${-z-h}H${x+w*.58}Q${x+w*.7} ${-z-h*.4} ${x+w} ${-z-h*.25}Z`,k)};R(x-2,-z,w+4,1.7,C(fr,L+.2))};
const grid=(x0,x1,z0,z1,nx,nz,w,h,s,fr,L)=>{const dx=(x1-x0)/nx,dz=(z1-z0)/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)win(x0+dx*(i+.5)-w/2,z0+dz*(j+.5)-h/2,w,h,i+s,j+s*3,fr,L)};
const awn=(x,z,w,n,a,b,d=9,L=LY)=>{for(let i=0;i<n;i++){const q=w/n;g.fillStyle=C(i%2?a:b,L+.14);g.beginPath();g.moveTo(x+i*q,-z-d);g.lineTo(x+(i+1)*q,-z-d);g.lineTo(x+(i+1)*q,-z);g.arc(x+(i+.5)*q,-z,q/2,0,Math.PI);g.closePath();g.fill()}};
const door=(x,w,h,c,L=LY)=>{R(x-1.5,-h-1.5,w+3,h+1.5,C(CREAM,L+.15));R(x,-h,w,h,C(c,L));R(x+w*.2,-h*.9,w*.6,h*.42,glassCol(x,w));Ci(x+w*.82,-h*.42,1,C(BRASS,1))};
const roofUnit=(x,y,z,w=18,d=14,h=9,c='#C9D3C4')=>{box(x,y,z,x+w,y+d,z+h,c);onL(y+d,()=>{for(let i=0;i<4;i++)R(x+2,-z-h+2+i*1.8,w-4,.8,C(INK,.7))});onT(z+h,()=>{Ci(x+w/2,y+d/2,Math.min(w,d)*.36,C(INK,.7));Ci(x+w/2,y+d/2,1.4,C(CREAM,1))})};
const pole=(x,y,z0,z1,c=INK,w=1.6)=>line3([[x,y,z0],[x,y,z1]],C(c,.75),w);
const flag=(x,y,z,t,c=ORNG)=>{const[a,b]=iso(x,y,z);g.fillStyle=C(c,.95);g.beginPath();g.moveTo(a,b);for(let i=0;i<=6;i++)g.lineTo(a+i*4,b+Math.sin(t*4-i*.9)*i*.35);for(let i=6;i>=0;i--)g.lineTo(a+i*4,b+13+Math.sin(t*4-i*.9)*i*.35);g.closePath();g.fill();g.fillStyle=C(CREAM,.95);g.beginPath();for(let i=0;i<=6;i++)g.lineTo(a+i*4,b+5+Math.sin(t*4-i*.9)*i*.35);for(let i=6;i>=0;i--)g.lineTo(a+i*4,b+8+Math.sin(t*4-i*.9)*i*.35);g.fill()};

tpl('hotel',235,150,162,202);
/* 1. grand hotel, stepped like a cake */
add('hotel',[235,25,372,150],232,()=>{
 box(235,25,0,372,150,44,'#F0DDB8');box(235,25,44,372,150,156,T1);
 onR(372,()=>{R(-150,-46,125,4,C(BRASS,.8));for(let i=0;i<6;i++){R(-149+i*21,-156,5,110,C(CREAM,.62))}for(let i=0;i<5;i++)for(let j=0;j<5;j++)win(-141+i*21,54+j*20,10,13,i,j,T2,LX);R(-104,-30,32,30,C(INK,.7));R(-102,-28,13,28,E('#8FC7C4','#ffe6a8'));R(-87,-28,13,28,E('#8FC7C4','#ffe6a8'));for(const x of[-140,-121,-62,-43])win(x,12,13,20,x,3,BRASS,LX)});
 onL(150,()=>{for(let i=0;i<7;i++)R(236+i*22,-156,5,112,C(CREAM,.9));for(let i=0;i<6;i++)for(let j=0;j<5;j++)win(244.5+i*22,54+j*20,10,13,i+9,j,T2)});
 edge(235,25,372,150,156,CREAM,2.6);box(249,38,156,358,137,202,T1);
 onL(137,()=>{for(let i=0;i<6;i++)R(250+i*20.4,-202,4.4,46,C(CREAM,.9));for(let i=0;i<5;i++)for(let j=0;j<2;j++)win(257.6+i*20.4,163+j*20,9,13,i+3,j+6,T2)});
 onR(358,()=>{for(let i=0;i<5;i++)R(-137+i*23.6,-202,4.4,46,C(CREAM,.62));for(let i=0;i<4;i++)for(let j=0;j<2;j++)win(-126+i*23.6,163+j*20,9,13,i+5,j+4,T2,LX)});
 edge(249,38,358,137,202,CREAM,2.4);box(272,56,202,336,116,222,T0);onL(116,()=>{for(let i=0;i<4;i++)R(277+i*15,-217,9,11,glassCol(i,77))});onR(336,()=>{for(let i=0;i<4;i++)R(-111+i*14,-217,9,11,glassCol(i,71))});edge(272,56,336,116,222,BRASS,2.4);
 for(const x of[256,280,304,328,350])pole(x,134,202,214)},
 t=>{onL(134,()=>{'HOTEL'.split('').forEach((c,i)=>{const on=N<.4||(t*1.4%9)>i*.55;if(on)neon(c,264+i*20,-226,25,ORNG);else txt(c,264+i*20,-226,25,'#7a3b34')});R(252,-213.4,104,1.6,C(INK,.7))});pole(304,86,222,262,INK,2);flag(304,86,262,t)});
add('hotelcan',[372,72,397,106],38,()=>{box(372,72,31,397,106,37,ORNG);onR(397,()=>{txt('ASTRA',-89,-33.8,5.4,C(CREAM,1),{sp:1})});pole(395,74,0,31,BRASS,1.8);pole(395,104,0,31,BRASS,1.8);p3([[372,76],[397,76],[397,102],[372,102]],C(RUST,.95))},0,{z0:30});

idle(382,118,{k:'coat',c:'#A8322A',c2:INK,hat:'fedora',hc:'#A8322A',m:1,front:1},t=>({arm:Math.sin(t*.9)>.55?2.5+Math.sin(t*9)*.2:.1}));
tpl('brick',40,150,160,146);
/* 2. brick walk-up with a water tank and the washing out */
add('brick',[40,25,200,150],152,()=>{const b='#BE5A3C';parapet(40,25,200,150,146,b,'#8A9C8E',6,5);p3([[40,150,0],[200,150,0],[200,150,146],[40,150,146]],C(b,LY));p3([[200,150,0],[200,25,0],[200,25,146],[200,150,146]],C(b,LX));
 onL(150,()=>{for(let j=0;j<36;j++)for(let i=0;i<10;i++)if(hash(i,j)>.62)R(42+i*16+(j%2)*7,-j*4-3,7,1.3,C('#D9785A',LY));for(let j=0;j<3;j++)R(40,-48-j*40,160,2,C(CREAM,LY+.1));grid(44,196,10,130,6,3,13,20,5,CREAM);R(40,-152,160,4,C(CREAM,LY+.12));
  g.strokeStyle=C(INK,.8);g.lineWidth=1.3;for(let j=0;j<3;j++){const z=88+j*40-40;R(116,-z-1.4,58,2.2,C(INK,.75));for(let i=0;i<=11;i++)ln([[116+i*5.2,-z],[116+i*5.2,-z-11]],C(INK,.75),.9);ln([[116,-z-11],[174,-z-11]],C(INK,.75),1.4);if(j<2)ln([[126,-z],[160,-z-40]],C(INK,.75),2.4)}});
 onR(200,()=>{for(let j=0;j<3;j++)R(-150,-48-j*40,125,2,C(CREAM,LX+.1));grid(-146,-29,10,130,4,3,13,20,8,CREAM,LX);R(-150,-152,125,4,C(CREAM,LX+.12))});
 for(const[x,y]of[[62,45],[90,45],[90,73],[62,73]])pole(x,y,146,172,INK,2.6);line3([[62,73,150],[90,73,168]],C(INK,.8),1.2);line3([[90,73,150],[90,45,168]],C(INK,.8),1.2);drum(76,59,19,170,198,'#A8713A',0);for(const z of[176,186]){const[a,b2]=iso(76,59,z);g.strokeStyle=C(INK,.8);g.lineWidth=1.4;g.beginPath();g.ellipse(a,b2,19*1.2247,19*.7071,0,0,Math.PI);g.stroke()}
 {const[a,b2]=iso(76,59,198),r=21*1.2247;poly([[a-r,b2],[a,b2-20],[a,b2+15],[a-r*.7,b2+10]],C(T3,.86));poly([[a+r,b2],[a,b2-20],[a,b2+15],[a+r*.7,b2+10]],C(T3,.5))}
 box(150,40,146,182,70,170,'#D9C7A0');onL(70,()=>door(160,11,20,T1));roofUnit(118,34,146)},
 t=>{const xs=[96,186],y=112;pole(xs[0],y,146,172,CREAM,2);pole(xs[1],y,146,172,CREAM,2);line3([[96,y,171],[141,y,168],[186,y,171]],C(CREAM,1),.9);onL(y,()=>{const cl=[CREAM,PINK,BRASS,T3,ORNG,CREAM];for(let i=0;i<6;i++){const x=101+i*14,q=Math.sin(t*2.2+i*.8)*2.2;g.fillStyle=C(cl[i],.95);g.beginPath();if(i%3==1){g.moveTo(x,-168.6);g.lineTo(x+10,-168.4);g.lineTo(x+8+q,-154);g.lineTo(x+5.4+q,-154);g.lineTo(x+5,-162);g.lineTo(x+4+q,-154);g.lineTo(x+1+q,-154)}else{g.moveTo(x,-168.6);g.lineTo(x+11,-168.4);g.lineTo(x+11+q,-155+(i%2)*3);g.lineTo(x+q,-155+(i%2)*3)}g.fill()}})});

tpl('store',30,300,165,92);
/* 3. streamline department store with a roof café */
const SP=rpts(30,185,195,300,30,8);
add('store',[30,185,195,300],118,()=>{const p=SP;band(p,0,92,'#D5E6D3');band(p,3,24,0,E('#7DB9B8','#ffe3a0'));band(p,24,30,ORNG);for(const z of[38,56]){band(p,z,z+11,0,E('#3C828A','#ffd98a'));band(p,z+11,z+13,CREAM)}band(p,86,92,T1);lid(p,92,T1);lid(rpts(35,190,190,295,26,8),92,'#A9C4AE');
 onL(300,()=>{for(let i=0;i<11;i++)for(const z of[38,56])R(60+i*10,-z-11,1.3,11,C('#D5E6D3',LY));for(let i=0;i<4;i++)R(60+i*29,-24,2,24,C(T1,LY));
  const man=(x,c,f)=>{Ci(x,-19,1.9,C('#EBC9A0',1));R(x-2.2,-17,4.4,6,C(c,1));if(f)fill(`M${x-2} -11L${x-5} -4H${x+5}L${x+2} -11Z`,C(c,1));else R(x-2.2,-11,4.4,7,C(INK,1))};man(70,PINK,1);man(80,T1,0);man(101,BRASS,1);R(108,-12,9,8,C(ORNG,1),1);man(128,RUST,1);R(136,-9,11,5,C(T2,1));R(139,-15,5,6,C(CREAM,1))});
 onR(195,()=>{for(let i=0;i<5;i++)for(const z of[38,56])R(-268+i*12,-z-11,1.3,11,C('#D5E6D3',LX))});
 onT(92,()=>{R(44,196,136,40,C('#C7B07A',.95));for(let i=0;i<14;i++)R(44+i*10,196,1,40,C('#9C8450',.9))});roofUnit(50,246,92,22,16,10);roofUnit(84,250,92,14,12,8);box(150,192,92,180,214,112,'#D5E6D3',T1);onL(214,()=>door(160,10,17,ORNG))},
 t=>{for(const[x,y,c]of[[62,212,ORNG],[96,218,CREAM],[130,212,PINK]]){const[a,b]=iso(x,y,92);Ci(a,b,8,C(CREAM,.9),4.4);
  g.save();g.translate(a-14,b+3);person({k:'lady',c:c,sit:1,m:1,hair:1,size:.82},t);g.restore();g.save();g.translate(a+15,b+2);person({k:'man',c:T1,sit:1,m:-1,hair:0,size:.82},t);g.restore();ln([[a,b],[a,b-34]],C(CREAM,.9),1.4);for(let i=0;i<6;i++){g.fillStyle=C(i%2?CREAM:c,i<3?.98:.78);g.beginPath();g.moveTo(a,b-43);g.lineTo(a-21+i*7,b-32+Math.sin((i+.0)/6*Math.PI)*5);g.lineTo(a-14+i*7,b-32+Math.sin((i+1)/6*Math.PI)*5);g.fill()}}
  onL(300.4,()=>{neon('MERIDIAN',114,-79.4,12.5,CYAN,{sp:4,day:T0})})});

tpl('cinema',225,325,147,112);
/* 4. picture palace */
add('cinema',[225,178,372,300],150,()=>{const c='#C9502F';box(225,178,0,372,300,84,c,'#7E9A90');box(250,284,84,347,300,112,c);box(268,286,112,329,300,132,c);
 onL(300,()=>{for(const[x,w,h]of[[250,97,112],[268,61,132]]){R(x,-h,2.6,h-84,C(CREAM,LY+.14));R(x+w-2.6,-h,2.6,h-84,C(CREAM,LY+.14));R(x,-h,w,2.6,C(CREAM,LY+.14))}for(let i=0;i<7;i++)R(274+i*7.4,-128,3.6,72,C(i%2?BRASS:CREAM,LY+.12));for(const x of[230,240,354,364])R(x,-80,4,26,C(CREAM,LY+.1));
  R(225,-32,147,32,C(INK,.7));for(let i=0;i<4;i++){R(258+i*17,-28,14,28,E('#7FBFC0','#ffe2a0'));R(264.6+i*17,-28,1,28,C(BRASS,1))}for(const[x,k]of[[230,0],[243,1],[331,2],[347,3]]){R(x,-27,11,19,C(CREAM,1));R(x+1,-26,9,17,C([T1,PINK,BRASS,ORNG][k],1));Ci(x+5.5,-19,2.8,C(CREAM,1));R(x+2,-13,7,1.4,C(INK,1))}});
 onR(372,()=>{R(-300,-84,122,3,C(CREAM,LX+.14));for(let i=0;i<3;i++){R(-288+i*36,-66,28,44,C(BRASS,.7));R(-286+i*36,-64,24,40,C([T1,'#7D3B58','#2F5F8A'][i],.8));}const q=-286;fill(`M${q+3} -30Q${q+12} -60 ${q+21} -30Z`,C(CREAM,.75));Ci(q+12,-52,4.4,C(PINK,.8));spark(q+48,-46,9,C(BRASS,.8),8,1.6);fill(`M${q+72+6} -28L${q+84} -58L${q+90} -28Z`,C(ORNG,.8));Ci(q+84,-50,2,C(CREAM,.9));for(let i=0;i<3;i++)R(q+3+i*36,-27.4,18,1.6,C(CREAM,.8))});
 roofUnit(240,196,84,24,18,12);roofUnit(330,200,84);onT(84,()=>{R(282,196,34,60,C('#6B877E',1));for(let i=0;i<5;i++)R(282,196+i*13,34,1.4,C(INK,.8))})},
 t=>{onL(300.6,()=>{if(N>.4)for(let i=0;i<7;i++){glow(i%2?BRASS:PINK,9);R(275+i*7.4,-128,1.6,70,i%2?BRASS:PINK);dark()}})});
add('marquee',[232,300,364,325],62,()=>{box(232,300,38,364,325,56,CREAM,T1);onL(325,()=>{R(232,-56,132,2.6,C(BRASS,1));R(232,-40.6,132,2.6,C(BRASS,1));R(235,-53,126,12,E('#FFF4D6','#fff3cf'));txt('ATTACK OF THE',298,-49.6,5.2,INK,{sp:1});txt('FIFTY-FOOT TYPIST',298,-44,5.6,RUST,{sp:.8})});onR(364,()=>{R(-324,-53,22,12,E('#FFF4D6','#fff3cf'));txt('2/6',-313,-46.6,7,RUST)})},
 t=>{onL(325.3,()=>{for(let i=0;i<27;i++){const on=(i+Math.floor(t*7))%3!=0;for(const z of[-54.7,-39.3])Ci(234.5+i*4.9,z,1.1,on&&!OUT?'#fff6cf':C(RUST,.9))}});onR(364.3,()=>{for(let i=0;i<5;i++)for(const z of[-54.7,-39.3])Ci(-323+i*5,z,1.1,(i+Math.floor(t*7))%3&&!OUT?'#fff6cf':C(RUST,.9))})},{z0:38});
add('roxy',[296,300,300,324],160,()=>{box(296,301,62,300,323,150,T0);onR(300,()=>{g.strokeStyle=C(BRASS,.9);g.lineWidth=1.6;g.strokeRect(-321.6,-148.6,19.4,85)})},t=>{onR(300.3,()=>{'ROXY'.split('').forEach((c,i)=>neon(c,-312,-137+i*20,17,i%2?CYAN:PINK));for(let i=0;i<16;i++){const on=(i-Math.floor(t*10)%16+16)%16<9;Ci(-323,-146+i*5.4,1.2,on&&!OUT?'#fff6cf':C(RUST,.8));Ci(-301,-146+i*5.4,1.2,on&&!OUT?'#fff6cf':C(RUST,.8))}});const[a,b]=iso(298,312,158);glow(BRASS,12);spark(a,b,10+Math.sin(t*3),E(BRASS,'#ffe9a0'),8,2);dark()},{z0:62});

[[252,1],[236,8],[219,7],[203,4]].forEach(([x,i],n)=>idle(x+50,338,{...FO[i],m:1,front:1,carry:i==1?'bag':''},t=>({arm:n==1?.5+Math.sin(t*2)*.25:null})));
tpl('tower',545,150,115,222);
/* 5. the Nazarban works tower */
add('tower',[545,30,660,150],262,()=>{box(545,30,0,660,150,14,INK);box(549,34,14,656,146,28,'#2F7480');box(545,30,28,660,150,222,T3);
 onL(150,()=>{R(545,-222,24,194,C(CREAM,LY+.08));for(let j=0;j<11;j++){R(569,-44-j*17,91,11,C(T0,LY));for(let i=0;i<8;i++)R(570.4+i*11.2,-43.4-j*17,9.6,9.8,glassCol(i+20,j))}for(let i=0;i<=8;i++)R(568.8+i*11.2,-222,1.3,194,C(CREAM,LY+.1));'NAZARBAN'.split('').forEach((c,i)=>txt(c,557,-204+i*17,14,C(T0,.8)))});
 onR(660,()=>{for(let j=0;j<11;j++){R(-150,-44-j*17,120,11,C(T0,LX));for(let i=0;i<10;i++)R(-148.6+i*12,-43.4-j*17,10.2,9.8,glassCol(i+40,j))}for(let i=0;i<=10;i++)R(-150.4+i*12,-222,1.3,194,C(CREAM,LX+.1))});
 onL(146,()=>{for(let i=0;i<9;i++)R(552+i*12,-27,9,13,glassCol(i,90))});parapet(545,30,660,150,216,CREAM,'#93B5A2',6,4);roofUnit(556,38,216,30,20,12);drum(604,92,13,216,232,T1,T2)},
 t=>{const[a,b]=iso(604,92,232);ln([[a,b],[a,b-12]],C(INK,.8),3);const y=b-34;g.lineWidth=2;for(let i=0;i<3;i++){g.strokeStyle=E(i==1?ORNG:CREAM,i==1?'#ff8a5a':'#8ff0ea');glow(i==1?ORNG:CYAN,10);g.beginPath();g.ellipse(a,y,25,8.6,i*Math.PI/3,0,TAU);g.stroke();dark();const q=t*1.7+i*2.1,ex=Math.cos(q)*25,ey=Math.sin(q)*8.6,co=Math.cos(i*Math.PI/3),si=Math.sin(i*Math.PI/3);Ci(a+ex*co-ey*si,y+ex*si+ey*co,3,E(BRASS,'#fff2b0'))}glow(BRASS,14);Ci(a,y,6.4,E(BRASS,'#ffe08a'));dark();Ci(a-2,y-2,2,C(CREAM,1))});

tpl('fire',540,300,138,66);
/* 6. fire station */
add('fire',[540,188,678,300],122,()=>{const c='#B8432F';box(642,192,0,674,224,112,c,CREAM);onR(674,()=>{win(-214,78,12,20,1,2,CREAM,LX)});onL(224,()=>{win(652,78,12,20,3,2,CREAM);for(const z of[72,104])R(642,-z,32,3,C(CREAM,LY+.12))});box(638,188,112,678,228,117,CREAM);{const q=[[638,228],[678,228],[678,188],[638,188]],top=iso(658,208,138);poly([iso(638,228,117),iso(678,228,117),top],C(T1,LY));poly([iso(678,228,117),iso(678,188,117),top],C(T1,LX))}
 parapet(540,188,678,300,60,c,'#93A79A',6,5);p3([[540,300,0],[678,300,0],[678,300,60],[540,300,60]],C(c,LY));p3([[678,300,0],[678,188,0],[678,188,60],[678,300,60]],C(c,LX));if(1){box(642,192,60,674,224,112,c);onL(224,()=>{win(652,78,12,20,3,2,CREAM);for(const z of[72,104])R(642,-z,32,3,C(CREAM,LY+.12))});onR(674,()=>win(-214,78,12,20,1,2,CREAM,LX));box(638,188,112,678,228,117,CREAM);const top=iso(658,208,138);poly([iso(638,228,117),iso(678,228,117),top],C(T1,LY));poly([iso(678,228,117),iso(678,188,117),top],C(T1,LX))}
 onL(300,()=>{R(540,-66,138,3,C(CREAM,LY+.14));R(540,-6,138,6,C(CREAM,LY));for(const x of[548,603]){fill(`M${x} 0V-32Q${x+23} -46 ${x+46} -32V0Z`,C(CREAM,LY+.12));fill(`M${x+3} 0V-31Q${x+23} -42 ${x+43} -31V0Z`,E('#3b2422','#5a3a28'))}
  R(554,-22,34,13,C('#D8402B',.95),2);R(554,-14,34,2,C(BRASS,1));R(558,-20,26,6,E('#A9D9D6','#ffe2a0'),1);Ci(558,-8,3,'#fff3c4');Ci(584,-8,3,'#fff3c4');R(553,-5,36,2.4,C('#E9EFE9',1));Ci(571,-24,2.4,C(ORNG,1));
  for(let j=0;j<4;j++)R(606,-29+j*7.4,40,6.4,C(CREAM,LY+.08));for(let i=0;i<4;i++)R(609+i*9.4,-21.6,7,6.4,glassCol(i,33));txt('ENGINE Cº 58',609,-54,8.4,C(BRASS,1),{sp:1.6});door(656,13,26,T1)});
 onR(678,()=>{for(let i=0;i<4;i++)win(-292+i*27,20,13,22,i,12,CREAM,LX);R(-300,-66,112,3,C(CREAM,LX+.12))})},
 t=>{pole(548,294,60,104,CREAM,2);flag(548,294,104,t,T2)});

tpl('bank',706,304,162,78);
/* 7. the bank: steps, columns, a brass dome */
add('bank',[706,184,868,304],150,()=>{const c='#EBDDBB';box(706,184,0,868,304,5,'#CDBE98');box(712,190,5,862,298,10,'#D9CBA6');box(718,194,10,856,280,72,c);
 onR(856,()=>{for(let i=0;i<4;i++)win(-272+i*20,24,10,30,i,9,BRASS,LX);R(-280,-74,86,4,C(CREAM,LX+.12))});onL(280,()=>{R(774,-46,26,36,C(BRASS,.85));R(776,-44,22,34,C(T0,.9));R(786.4,-44,1.4,34,C(BRASS,1));for(const x of[730,752,808,830])win(x,24,12,26,x,2,BRASS)});
 p3([[718,296,72],[856,296,72],[856,280,72],[718,280,72]],C(c,.9));for(let i=0;i<6;i++){const x=725+i*24.8;drum(x,291,4.6,10,64,CREAM);box(x-6,285,10,x+6,297,13,CREAM);box(x-6,285,63,x+6,297,66,CREAM)}
 box(714,190,66,860,299,78,c);onL(299,()=>txt('FIRST CIVIC BANK',787,-71.6,8.4,C(T0,.8),{sp:2.4}));
 {const a=iso(712,300,78),b=iso(862,300,78),t2=iso(787,300,102),bk=iso(787,196,102),br=iso(862,190,78);poly([b,br,bk,t2],C(T2,.6));poly([a,iso(712,190,78),bk,t2],Ct(T2));poly([a,b,t2],C(CREAM,LY+.12));poly([iso(724,300,80.5),iso(850,300,80.5),iso(787,300,99.6)],C(c,LY-.05))}
 onL(300.4,()=>{Ci(787,-87,6.6,C(BRASS,1));Ci(787,-87,5,C(CREAM,1));ln([[787,-91],[787,-87],[790,-86]],C(INK,1),1.1)});
 {drum(787,232,25,92,112,CREAM);const[a,b]=iso(787,232,112),r=26*1.2247;for(let i=0;i<9;i++){const x=a-r+5+i*(r*2-10)/8;ln([[x,b+Math.sqrt(1-((x-a)/r)**2)*17+1],[x,b+Math.sqrt(1-((x-a)/r)**2)*17+15]],C(T1,.8),2.2)}g.fillStyle=C(BRASS,.95);g.beginPath();g.moveTo(a-r,b);g.bezierCurveTo(a-r,b-42,a+r,b-42,a+r,b);g.ellipse(a,b,r,r*.577,0,0,Math.PI);g.fill();g.fillStyle=C(BRASS,.5);g.beginPath();g.moveTo(a+r*.34,b+r*.54);g.bezierCurveTo(a+r*.62,b-6,a+r*.4,b-30,a+2,b-31.5);g.bezierCurveTo(a+r*.9,b-32,a+r,b-14,a+r,b);g.quadraticCurveTo(a+r*.9,b+r*.42,a+r*.34,b+r*.54);g.fill();R(a-3,b-39,6,9,C(CREAM,.95));Ci(a,b-41,3.4,C(BRASS,1))}});

tpl('diner',234,594,142,42);
/* 8. chrome diner */
const DP=rpts(238,486,372,590,24,8),DR=rpts(234,482,376,594,27,8);
add('diner',[234,482,376,594],100,()=>{band(DP,0,12,'#E8463A');band(DP,12,15,CREAM);band(DP,15,30,0,E('#9FD3D0','#ffe6a4'));band(DP,30,34,'#C9D6D2');lid(DP,34,'#C9D6D2');
 onL(590,()=>{for(let i=0;i<5;i++){const x=268+i*19;R(x-1,-30,1.6,15,C('#C9D6D2',LY));Ci(x+9,-22,2.7,C(SK[i%4],1));fill(`M${x+4.6} -15Q${x+5} -20 ${x+9} -20T${x+13.4} -15Z`,C([T1,PINK,BRASS,T2,CREAM][i],1));g.fillStyle=C(HAIR[i%6],1);g.beginPath();g.arc(x+9,-22.6,2.9,Math.PI,TAU);g.fill()}});
 onR(372,()=>{R(-548,-31,20,31,C(CREAM,.9));R(-546,-29,16,29,E('#8FC7C4','#ffe9b0'));R(-531.6,-16,1.4,6,C(BRASS,1));for(const x of[-582,-566,-520,-506])R(x,-30,1.4,15,C('#C9D6D2',LX))});
 band(DR,34,39,'#EAF1EC');band(DR,39,42,ORNG);lid(DR,42,'#EAF1EC');lid(rpts(244,492,366,584,20,8),42,'#B9D3C6');roofUnit(256,498,42,24,18,9);drum(346,510,6,42,58,'#C9D6D2',INK)},
 t=>{band(DR,35.4,37.2,0,E('#FF8AB0',(t%4)<3.9?'#ff5a96':'#a03a62'));for(let i=0;i<4;i++){const q=(t*.4+i/4)%1,[a,b]=iso(346,510,60+q*34);Ci(a+Math.sin(q*5+i)*4,b,3+q*6,`rgba(251,243,222,${(1-q)*.5})`)}
  onL(566,()=>{pole;for(const x of[284,340])R(x,-58,3,16,C(INK,.8));const W2=E('#0F4F4B','#0b2f38');fill('M262 -86Q300 -100 372 -88L352 -56Q300 -62 270 -56Z',W2);g.strokeStyle=E(BRASS,'#ffd35c');g.lineWidth=2;glow(BRASS,10);g.stroke(F('M262 -86Q300 -100 372 -88L352 -56Q300 -62 270 -56Z'));dark();neon('DINER',312,-73,23,PINK,{sp:1.6})});const[a,b]=iso(366,566,104);glow(CYAN,12);spark(a,b,11,E(CREAM,'#8ff0ea'),7,2.2);dark();Ci(a,b,3,ORNG)});

tpl('motel',14,592,198,67,{k:.83});
/* 9. motor court with a pool */
add('motel',[14,490,206,566],78,()=>{const c='#F3D9B4';box(20,490,0,200,550,62,c);p3([[20,566,31],[200,566,31],[200,550,31],[20,550,31]],C('#D9C7A0',.9));
 onL(550,()=>{R(20,-31,180,31,C(c,.6));for(let j=0;j<2;j++)for(let i=0;i<5;i++){const x=25+i*35.5,z=j*32;g.save();g.translate(0,-z);door(x,11,23,[ORNG,T2,PINK,BRASS,T1][(i+j*2)%5]);win(x+15,8,14,13,i+30,j,CREAM);Ci(x+5.5,-26.4,1.5,E(CREAM,'#ffe9a0'));g.restore()}});onR(200,()=>{R(-550,-62,60,62,C(T2,LX+.08));for(let i=0;i<9;i++)R(-549+i*7,-62,2,62,C(T1,LX));Ci(-520,-36,14,C(CREAM,.6));spark(-520,-36,12,C(ORNG,.8),8,2.4)});
 onL(566,()=>{R(20,-33.4,180,3,C(CREAM,LY+.1));R(20,-44,180,1.8,C(T1,LY));for(let i=0;i<=30;i++)R(20+i*6,-44,1,11,C(T1,LY));for(const x of[21,65,110,155,198])R(x-1,-62,2.2,62,C(CREAM,LY+.12))});
 box(14,486,62,206,570,67,ORNG,'#E9DFC2');onT(67,()=>{for(let i=0;i<8;i++)R(18+i*24,489,1.2,78,C('#C9BD98',1))});roofUnit(40,500,67);roofUnit(150,502,67,14,12,7)});
/* the star sign by the road */
add('starsign',[204,584,212,592],146,()=>{pole(206,588,0,120,CREAM,3.4);pole(212,588,0,100,CREAM,3.4);onL(588,()=>{R(166,-92,80,24,C(T0,.95),3);R(178,-64,56,11,C(CREAM,1),2);txt('VACANCY · POOL',206,-58.2,5.4,C(RUST,1),{sp:.4})})},
 t=>{onL(588.4,()=>{neon('STARLITE',206,-84,12.6,CYAN,{sp:1});neon('MOTEL',206,-73.4,8,PINK,{sp:4})});const[a,b]=iso(207,588,118);glow(ORNG,16);for(let i=0;i<8;i++){const q=i*Math.PI/4+Math.sin(t*.8)*.12,l=i%2?13:23+Math.sin(t*5+i)*1.6;poly([[a+Math.cos(q)*l,b+Math.sin(q)*l],[a+Math.cos(q+.5)*5,b+Math.sin(q+.5)*5],[a+Math.cos(q-.5)*5,b+Math.sin(q-.5)*5]],E(i%2?BRASS:ORNG,i%2?'#ffe08a':'#ff8a5a'))}dark();Ci(a,b,5,CREAM)});

tpl('bowl',236,752,136,58);
/* 10. bowling alley under a barrel roof */
add('bowl',[236,634,372,748],120,()=>{const c=T2,zz=x=>34+Math.sin((x-236)/136*Math.PI)*24;box(236,634,0,372,748,34,c);
 for(let i=0;i<16;i++){const a=236+i*8.5,b=a+8.5,s=(zz(a)-zz(b))/8.5;p3([[a,630,zz(a)],[b,630,zz(b)],[b,752,zz(b)],[a,752,zz(a)]],C(i%4==0?CREAM:'#8FC4B4',Math.max(.5,Math.min(1,.98-Math.max(0,s)*.9)),1,s<.12?.8:0))}
 {const q=[];for(let i=0;i<=16;i++)q.push(iso(236+i*8.5,752,zz(236+i*8.5)));q.push(iso(372,752,30),iso(236,752,30));poly(q,C(CREAM,LY+.12));const r=[];for(let i=0;i<=16;i++)r.push(iso(242+i*7.75,752.3,zz(242+i*7.75)-6));poly(r,C(T1,LY))}
 onL(748,()=>{R(236,-10,136,10,C(CREAM,LY));R(284,-28,40,28,C(INK,.8));for(let i=0;i<3;i++)R(286+i*12.6,-26,11,26,E('#8FC7C4','#ffe6a8'));for(const x of[244,262,332,350])win(x,13,12,13,x,1,CREAM)});onL(752.4,()=>txt('COSMIC BOWL',304,-42,9.4,C(CREAM,1),{sp:1.2}));
 onR(372,()=>{for(let i=0;i<5;i++)win(-742+i*22,12,13,12,i,4,CREAM,LX)})},
 t=>{const[a,b]=iso(330,676,54);g.save();g.translate(a,b);g.rotate(Math.sin(t*1.1)*.035);const pin='M-8 0Q-17 -22 -8 -38Q-4 -46 -6 -52Q-9 -66 0 -66T6 -52Q4 -46 8 -38Q17 -22 8 0Z';fill(pin,C(CREAM,1));g.save();g.clip(F(pin));R(3,-70,20,72,C(CREAM,.55));R(-12,-49,24,3,C('#D8402B',1));R(-12,-44,24,3,C('#D8402B',1));g.restore();g.restore();const[c,d]=iso(276,700,52);Ci(c,d-15,17,C(ORNG,.95));g.save();g.beginPath();g.arc(c,d-15,17,0,TAU);g.clip();Ci(c-5,d-20,17,C('#FF8A5C',1));g.restore();for(const q of[[-6,-24],[-1,-26],[-3,-19]])Ci(c+q[0],d+q[1],2,C(INK,.9))});

tpl('gas',552,594,152,43);
/* 11. filling station */
add('gas',[552,478,640,530],58,()=>{box(556,480,0,636,526,38,CREAM);onL(526,()=>{R(556,-10,80,10,C(ORNG,LY+.1));R(560,-30,26,20,glassCol(2,2));for(let i=0;i<4;i++)R(562+i*6,-18+(i%2)*2,4,7,C([ORNG,BRASS,T1,PINK][i],1));door(592,11,25,T1);R(608,-31,24,31,C(T1,LY));for(let i=0;i<5;i++)R(608,-28+i*6,24,1,C(T0,LY));txt('LUBE',620,-34.4,4.6,C(INK,.9))});onR(636,()=>{R(-526,-10,46,10,C(ORNG,LX+.1));win(-516,14,26,16,4,4,T1,LX)});box(550,474,38,642,532,43,ORNG,'#EADFC4');roofUnit(566,488,43,16,12,7)});
add('pumps',[604,566,688,584],34,()=>{box(604,566,0,688,584,3,CREAM);for(const x of[618,646,674]){box(x-5,570,3,x+5,580,24,'#D8402B');onL(580,()=>{R(x-3.6,-21,7.2,7,E(CREAM,'#fff3cf'));R(x-3.6,-12,7.2,1.4,C(CREAM,1));});const[a,b]=iso(x,575,30);Ci(a,b,5.4,E(CREAM,'#fff0c0'));txt('A',a,b+.4,6.4,C(RUST,1))}});
add('canopy',[592,552,704,592],76,()=>{for(const x of[612,684]){line3([[x,574,0],[x-9,574,52]],C(CREAM,.8),3);line3([[x,574,0],[x+9,574,56]],C(CREAM,.95),3)}const u=[[592,552,48],[704,552,64],[704,594,64],[592,594,48]];p3([[592,594,48],[704,594,64],[704,594,70],[592,594,54]],C(ORNG,.9));p3([[704,594,64],[704,552,64],[704,552,70],[704,594,70]],C(ORNG,.5));p3([[592,552,54],[704,552,70],[704,594,70],[592,594,54]],Ct(CREAM));p3([[598,557,54.8],[698,557,69],[698,589,69],[598,589,54.8]],C('#BFE0D0',1))},
 t=>{const p=(x,z)=>iso(x,594.4,z);for(let i=0;i<14;i++){const x=597+i*8,a=p(x,51+ (x-592)/7);Ci(a[0],a[1],1.3,(i+Math.floor(t*4))%2&&!OUT?'#fff6cf':C(BRASS,.8))}},{z0:46});
add('gassign',[556,584,564,592],130,()=>{g.save();g.translate(iso(560,588)[0]-iso(722,590)[0],iso(560,588)[1]-iso(722,590)[1]);pole(722,590,0,92,CREAM,4);onL(590,()=>{R(690,-66,64,15,C(CREAM,1),2);txt('GAS 24¢',722,-58,8.4,C(RUST,1),{sp:.6})});g.restore()},t=>{const[a,b]=iso(560,588,106);glow(ORNG,14);Ci(a,b,18,E(ORNG,'#ff7a48'));dark();g.save();g.beginPath();g.arc(a,b,18,0,TAU);g.clip();Ci(a+9,b+5,18,E('#D9502A','#e85a30'));g.restore();txt('ATOM',a,b+.6,10,CREAM,{sp:.4});g.strokeStyle=E(BRASS,'#ffe08a');g.lineWidth=2;g.beginPath();g.ellipse(a,b,27,7,-.35,0,TAU);g.stroke();const q=t*2;Ci(a+Math.cos(q)*27*.94+Math.sin(q)*2,b+Math.sin(q)*7-Math.cos(q)*9,3,CREAM)});

idle(664,560,{k:'work',c:CREAM,c2:T1,hat:'cap',hc:ORNG,m:-1,front:1},t=>({arm:1.1+Math.sin(t*3)*.08}));
tpl('orbit',752,584,96,60);
/* 12. the saucer drive-in */
add('orbit',[752,488,848,584],96,()=>{drum(800,536,30,0,30,'#7FC0BC',0);{const[a,b]=iso(800,536,0);for(let i=0;i<9;i++){const q=(i+.5)/9*Math.PI,x=a-Math.cos(q)*36,y=b+Math.sin(q)*21;R(x-6,y-27,11.4,17,E('#A9DAD6','#ffe6a4'));if(i>1&&i<7){Ci(x,y-17,2.8,C(SK[i%4],1));g.fillStyle=C([ORNG,CREAM,PINK,T1][i%4],1);g.fillRect(x-4,y-14.4,8,5)}R(x-6,y-10,11.4,10,C(i%2?ORNG:CREAM,.8))}}
 const[a,b]=iso(800,536,34);Ci(a,b+3,60,C(INK,.6),30);Ci(a,b,60,C('#DDE8E2',.86),30);Ci(a,b-4,58,Ct(CREAM),28);Ci(a,b-7,44,C(MINT,1),21);Ci(a,b-10,28,C(CREAM,.9),14);g.fillStyle=E('#7FC0BC','#ffd98a');g.beginPath();g.ellipse(a,b-14,22,20,0,Math.PI,0);g.ellipse(a,b-14,22,10,0,0,Math.PI);g.fill();ln([[a-8,b-32],[a-11,b-6]],C(CREAM,1),1.4);ln([[a+8,b-32],[a+11,b-6]],C(CREAM,1),1.4)},
 t=>{const[a,b]=iso(800,536,34);for(let i=0;i<20;i++){const q=i/20*TAU,on=(i+Math.floor(t*6))%4;Ci(a+Math.cos(q)*56,b-1+Math.sin(q)*27,1.8,on?E(ORNG,'#ffcf6a'):CREAM)}ln([[a,b-33],[a,b-48]],C(INK,.8),2);glow(PINK,12);Ci(a,b-50,3.4,E(ORNG,'#ff8a5a'));dark();g.save();g.translate(a,b-66);R(-44,-10,88,19,C(T0,.95),9.5);neon('ORBIT BURGERS',0,0,8.6,CYAN,{sp:.8});g.restore()});

function house(X,Y,v){const wall=[CREAM,'#F2C9A8',MINT,'#F1D58A',T3][v%5],roof=[T1,RUST,'#3F6F86',T0,'#A8563A'][v%5],dr=[ORNG,T1,PINK,BRASS,CREAM][v%5];const w=84,d=62,h=30;
 box(X+w-6,Y+8,0,X+w+26,Y+d-6,22,wall);onL(Y+d-6,()=>{R(X+w+1,-18,22,18,C(CREAM,LY+.1));for(let i=0;i<3;i++)R(X+w+1,-14+i*5,22,1,C(INK,.9))});p3([[X+w-6,Y+4,24],[X+w+29,Y+4,24],[X+w+29,Y+d-2,22],[X+w-6,Y+d-2,22]],C(roof,.95));
 box(X,Y,0,X+w,Y+d,h,wall);onL(Y+d,()=>{win(X+8,9,18,13,v,1,CREAM);win(X+58,9,18,13,v,5,CREAM);door(X+36,12,22,dr);R(X+6,-7,22,3.4,C(ORNG,LY));for(let i=0;i<5;i++)Ci(X+9+i*4.4,-8,1.8,C(i%2?PINK:CREAM,1))});
 const r=22,mid=Y+d/2;p3([[X-5,Y-6,h-3],[X+w+5,Y-6,h-3],[X+w+5,mid,h+r],[X-5,mid,h+r]],C(roof,.7));p3([[X+w,Y,h],[X+w,Y+d,h],[X+w,mid,h+r-2]],C(wall,LX+.06));onR(X+w,()=>{win(-mid-5,h+2,10,9,v,7,CREAM,LX)});
 box(X+16,mid-12,h+4,X+26,mid-3,h+r+9,'#B8604A',CREAM);p3([[X-5,mid,h+r],[X+w+5,mid,h+r],[X+w+5,Y+d+6,h-3],[X-5,Y+d+6,h-3]],Ct(roof));for(let i=1;i<5;i++){const q=i/5;line3([[X-5,mid+(d/2+6)*q,h+r-(r+3)*q],[X+w+5,mid+(d/2+6)*q,h+r-(r+3)*q]],C(roof,.72),1)}
 line3([[X-5,Y+d+6,h-3],[X+w+5,Y+d+6,h-3],[X+w+5,mid,h+r]],C(CREAM,1),1.8);
 if(v%2){pole(X+66,mid,h+r,h+r+16,INK,1.3);line3([[X+58,mid,h+r+15],[X+74,mid,h+r+15]],C(INK,.8),1.2);line3([[X+61,mid,h+r+11],[X+71,mid,h+r+11]],C(INK,.8),1.2)}}
function lamp(){Ci(0,0,4.4,C(INK,.8),2.2);ln([[0,0],[0,-56]],C(T0,.8),2.6);R(-2.4,-8,4.8,8,C(T0,.7),1);g.strokeStyle=C(T0,.9);g.lineWidth=2;g.beginPath();g.moveTo(0,-54);g.quadraticCurveTo(0,-66,12,-65);g.moveTo(0,-54);g.quadraticCurveTo(0,-66,-12,-65);g.stroke();for(const s of[-1,1]){glow(BRASS,16);Ci(s*13,-60,4.6,E(CREAM,'#fff0b4'),5);dark();fill(`M${s*13-6} -62Q${s*13} -69 ${s*13+6} -62Z`,C(T0,.9))}}
const prop={
 hydrant(){Ci(0,0,4,C(RUST,.7),2);R(-3,-10,6,10,C('#E8463A',.95),1);Ci(0,-10,3.2,C('#E8463A',1),3);R(-5,-7.6,10,2.6,C('#E8463A',.75),1);Ci(0,-13,1,C(BRASS,1))},
 mail(){R(-4,-4,1.6,4,C(INK,1));R(2.4,-4,1.6,4,C(INK,1));fill('M-5 -4V-14Q0 -20 5 -14V-4Z',C('#3E6FA3',.95));R(-3,-13.6,6,1.4,C(CREAM,1))},
 bench(){ln([[-11,-1],[-11,-8]],C(INK,.8),2);ln([[9,9],[9,3]],C(INK,.8),2);for(const z of[7,8.4])0;poly([[-13,-9],[11,3],[16,0],[-8,-12]],C('#B9773F',1));poly([[-8,-20],[16,-8],[16,-3],[-8,-15]],C('#B9773F',.8))},
 phone(){box(-7,-7,0,7,7,38,'#D8402B','#D8402B');onL(7,()=>{R(-5,-33,10,28,E('#A9DAD6','#ffe6a4'));R(-.6,-33,1.2,28,C('#D8402B',1));R(-7,-38,14,4,C(CREAM,1))});onR(7,()=>{R(-5,-33,10,28,E('#7FB9BA','#ffd98a'));R(-.6,-33,1.2,28,C('#D8402B',.7));R(-7,-38,14,4,C(CREAM,.7))})},
 news(){box(-13,-9,0,13,9,24,T2,CREAM);onL(9,()=>{awn(-14,20,28,6,ORNG,CREAM,6);for(let i=0;i<5;i++)R(-11+i*4.6,-15,3.8,5,C([CREAM,PINK,BRASS,CREAM,ORNG][i],1));txt('NEWS',0,-4.6,5,C(CREAM,1),{sp:1})});onR(9,()=>{R(-7,-17,14,13,C(CREAM,.6));for(let i=0;i<3;i++)R(-6,-15+i*4,12,1,C(INK,.7))})},
 cart(t=0){Ci(-8,-1,4,C(INK,.9));Ci(9,3,4,C(INK,.9));box(-13,-7,5,13,7,17,'#E8463A',CREAM);onL(7,()=>txt('HOT DOGS',0,-10.6,4.6,C(CREAM,1)));ln([[0,-14],[0,-50]],C(INK,.8),1.6);for(let i=0;i<6;i++){g.fillStyle=C(i%2?CREAM:BRASS,i<3?1:.78);g.beginPath();g.moveTo(0,-56);g.lineTo(-21+i*7,-44+Math.sin(i/6*Math.PI)*5);g.lineTo(-14+i*7,-44+Math.sin((i+1)/6*Math.PI)*5);g.fill()}for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;Ci(8+Math.sin(q*6+i)*2,-20-q*18,1.5+q*3,`rgba(251,243,222,${(1-q)*.55})`)}}};

/* ---- trees through the year: 0 summer, 1 autumn, 2 bare, 3 in blossom ---- */
function tree0(v,se=0){const conifer=v%5==4,sets=[['#2F8F78','#4FA98A','#1F7563','#5FB08E'],['#E08A4A','#D9A33A','#C9502F','#E8B45A'],['#2F8F78','#4FA98A','#1F7563','#5FB08E'],['#4FA98A','#F2A0B4','#5FB08E','#F6C3CC']],c=sets[se][v%4],bark=C('#6B4A33',.85);
 if(conifer){ln([[0,0],[0,-20]],bark,4);const k=['#2F8F78','#1F7563'][v%2];fill('M0 -66Q13 -40 10 -20Q0 -10 -10 -20Q-13 -40 0 -66Z',C(k,.95,1,.55));fill('M0 -66Q13 -40 10 -20Q6 -15 1 -14.6Q6 -40 0 -66Z',C(k,.55,1,.2));return}
 ln([[0,0],[0,-20]],bark,4);ln([[0,-13],[6,-22]],bark,2.4);
 if(se==2){g.lineCap='round';for(const[a,b,x,y,w]of[[0,-18,-9,-34,2.2],[0,-18,10,-36,2.2],[0,-20,1,-44,2.4],[-5,-27,-14,-30,1.3],[-6,-29,-5,-41,1.3],[6,-28,15,-30,1.3],[5,-28,6,-42,1.2],[1,-34,-4,-48,1.1],[1,-34,7,-49,1.1]])ln([[a,b],[x,y]],bark,w);g.lineCap='butt';if(LS.s>.4)for(const[x,y,r]of[[-10,-34,4],[9,-37,4.6],[1,-46,4],[-13,-30,3],[14,-31,3]])Ci(x,y,r,C('#FFFFFF',1,.85),r*.5);return}
 const bl=[[-10,-27,11],[10,-26,11],[0,-37,14],[-6,-34,11]];for(const b of bl)Ci(b[0]+2,b[1]+3,b[2],C(c,.5));for(const b of bl)Ci(b[0],b[1],b[2]-.6,C(c,.86));Ci(-5,-39,8.6,C(c,1,1,.7));Ci(-12,-29,5,C(c,1,1,.7));Ci(7,-29,4.4,C(c,1,1,.7));for(let i=0;i<7;i++)Ci(-11+hash(i*3.7+1,v+5)*22,-41+hash(v+9,i*5.3)*20,1.1,C(c,.6))}

/* ---- quiet lots: the houses that stand until the town needs the ground ---- */
const lawn=(x0,y0,x1,y1,c='#98C4A3')=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],Ct(c));
const fence=(x0,y0,x1,y1,c=CREAM)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0)/6);line3([[x0,y0,8],[x1,y1,8]],C(c,.9),1.1);line3([[x0,y0,4],[x1,y1,4]],C(c,.9),1.1);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;line3([[x,y,0],[x,y,10.5]],C(c,.95),1.7)}};
const parkedCar=(x,y,a,type,col,id)=>add('pc'+x+'.'+y,a?[x-17,y-44,x+17,y+44]:[x-44,y-17,x+44,y+17],50,()=>KIT.car({type,col,x,y,a:a?-PI/2:0,v:0,roll:0,id},0));
for(let v=0;v<6;v++){const hx0=HOMEX[v],hy=HOMEY[v],trn=PLAN[v]==1;tpl('home'+v,0,150,176,30,{quiet:1});
 add('lawn'+v,[2,2,174,148],1,()=>{lawn(2,2,174,148,['#98C4A3','#A3CBA8','#93C09D'][v%3]);homePaths(v,'#E3D7B6','#D2C7A4');for(let i=0;i<16;i++){const x=6+hash(i,v+5)*160,y=8+hash(i,v+6)*134;if(x>hx0-8&&x<hx0+(trn?70:116)&&y>hy-14)continue;const[a,b]=iso(x,y);if(LS.s<.5)Ci(a,b,1.4,C([CREAM,ORNG,PINK,BRASS][i%4],1))}},0,{flat:1});
 add('hfence'+v,[2,146,hx0+32,148],11,()=>fence(4,147,hx0+30,147,v%2?CREAM:'#D9A35A'));
 homeAt(v,70,house);
 for(const[x,y,k]of HOMETREES[v])plant(x,y,k);
 if(v%2==0)parkedCar(...homeCar(v),1,['sedan','wagon','conv'][v/2|0],['#7DBFAE','#F2E2BC',ORNG][v/2|0],v);
 if(v==0)idle(26,132,{k:'man',c:'#D9A35A',c2:'#3E6F8E',hat:'sun',m:1,front:1},t=>({arm:.9+Math.sin(t*2)*.2}));
 if(v==1){idle(110,128,{k:'boy',c:BRASS,c2:T1,size:.78,m:1,front:1},t=>({arm:2+Math.sin(t*5)*.4}));idle(134,134,{k:'girl',c:PINK,hair:2,size:.78,m:-1,front:1},t=>({arm:2+Math.cos(t*5)*.4}))}
 if(v==3)add('wash',[128,112,170,116],34,()=>{for(const x of[130,168])pole(x,114,0,28,CREAM,1.8);line3([[130,114,27],[168,114,27]],C(CREAM,1),.8)},t=>{for(let i=0;i<4;i++){const s=Math.sin(t*2+i)*1.6,x=134+i*9;p3([[x,114,27],[x+7,114,27],[x+7+s*.3,114+s,14],[x+s*.3,114+s,14]],C([CREAM,PINK,'#7DBFAE',BRASS][i],.95))}});
 if(v==4)idle(26,128,{k:'lady',c:'#F08FB0',hair:3,hat:'sun',m:1,front:1},t=>({arm:.8+Math.sin(t*3)*.3}));
 if(v==5)add('pup',[100,130,110,136],18,0,t=>{const[a,b]=iso(105+Math.sin(t*.8)*9,133);g.save();g.translate(a,b);dog(t*1.4,Math.cos(t*.8)>0?1:-1,1);g.restore()},{wx:20})}
/* ground the council is keeping for something grand */
let SIGN={};for(const[k,a,b]of[['saucer','OBSERVATION','TOWER'],['rocket','MUNICIPAL','ROCKETPORT'],['atom','ATOMIC','PAVILION']]){tpl('R.'+k,0,150,160,20,{quiet:1});add('rl'+k,[2,2,160,148],1,()=>{lawn(2,2,160,148,'#A9CDA6');lawn(30,60,130,120,'#CDBE98');line3([[30,60],[130,60],[130,120],[30,120],[30,60]],C(CREAM,1),1.2)},0,{flat:1});
 add('board'+k,[34,122,126,128],72,()=>{for(const x of[44,116])pole(x,125,0,30,INK,3);onL(128,()=>{R(32,-66,96,40,C(INK,LY),2);R(34,-64,92,36,C(CREAM,LY+.2),1);R(34,-64,92,11,C(ORNG,LY+.14));txt('FUTURE SITE OF',80,-58.2,6.8,C(CREAM,1),{sp:.8});txt(a,80,-46.6,9.4,C(T0,1),{sp:.6});txt(b,80,-35.6,9.4,C(T0,1),{sp:.6})})});
 for(const[x,y]of[[36,66],[124,66],[80,90]])add('stake'+x,[x-2,y-2,x+2,y+2],20,()=>{pole(x,y,0,16,'#B9773F',1.8);const p=iso(x,y,16);poly([p,[p[0]+9,p[1]+2.4],[p[0],p[1]+5.4]],C(RUST,1))});idle(60,104,{k:'work',c:CREAM,c2:'#3E6F8E',hat:'cap',hc:ORNG,m:1,front:1,carry:'case'});idle(146,140,{...FO[8],m:-1,front:1});plant(14,24,0);plant(148,28,4);plant(12,136,1)}

/* ---- the rest of the town ----------------------------------------------------- */
const clockHands=(x,y,r,hr,c=INK)=>{const m=(hr%1)*TAU-PI/2,h=(hr%12)/12*TAU-PI/2;ln([[x,y],[x+Math.cos(h)*r*.5,y+Math.sin(h)*r*.5]],c,1.8);ln([[x,y],[x+Math.cos(m)*r*.78,y+Math.sin(m)*r*.78]],c,1.2)};
const puffs=(x,y,z,t,n=4,k=1)=>{for(let i=0;i<n;i++){const q=(t*.16+i/n)%1,[a,b]=iso(x,y,z+q*54*k);Ci(a+q*q*26+Math.sin(q*6+i)*3,b,(3+q*10)*k,`rgba(${N>.5?'150,170,190':'251,243,222'},${((1-q)*.5*Math.min(1,q*6)).toFixed(2)})`,(2.6+q*8)*k)}};

/* 13. airline house: a glass slab on stilts */
tpl('slab',0,150,158,204);
add('slab',[8,46,150,142],236,()=>{box(24,60,0,134,130,22,'#2F7480');onL(130,()=>{for(let i=0;i<9;i++)R(26+i*12,-20,10,19,E('#8FC7C4','#ffe6a8'))});onR(134,()=>{for(let i=0;i<5;i++)R(-128+i*13.6,-20,11,19,E('#6FA8A8','#ffd98a'))});for(const x of[14,46,78,110,143])pole(x,138,0,24,CREAM,3.4);for(const y of[52,95])pole(146,y,0,24,CREAM,3.4);
 box(8,46,22,150,142,204,'#E9E2CC');onL(142,()=>{for(let j=0;j<12;j++)for(let i=0;i<11;i++){const x=11.5+i*12.6,z=26+j*14.7,q=hash(i+3,j*2.7);R(x,-z-12.6,11.2,8,glassCol(i+60,j));R(x,-z-4.2,11.2,4.2,C(q<.2?ORNG:q<.36?BRASS:q<.66?T2:'#7FC0BC',LY+.06))}});
 onR(150,()=>{R(-142,-204,96,182,C('#C98A55',LX+.08));for(let j=0;j<22;j++)R(-142,-26-j*8.2,96,.9,C('#8A5A38',LX));R(-98,-198,8,170,C(CREAM,.62));for(let j=0;j<11;j++)R(-97,-38-j*15,6,9,glassCol(71,j))});
 edge(8,46,150,142,204,CREAM,2);box(40,64,204,112,110,220,T0);roofUnit(118,70,204);roofUnit(16,60,204,16,14,8);p3([[4,142,24],[60,142,24],[60,150,24],[4,150,24]],Ct(ORNG))},
 t=>{onL(110,()=>{R(38,-240,78,20,C(INK,.7),3);neon('PAN-ATOMIC',77,-230,11,CYAN,{sp:1})});const a=iso(128,84,204);pole(128,84,212,236,INK,1.4);Ci(a[0],a[1]-33,2.4,Math.sin(t*2.6)>0?'#ff5a3a':C(RUST,.8))});
idle(66,147,{...FO[0],m:1,front:1});idle(92,148,{...FO[2],m:-1,front:1});

/* 14. the beacon: a stepped spire with a lamp at the top */
tpl('deco',0,150,150,262);
add('deco',[8,26,148,148],340,()=>{const c='#E3C48F',tier=(x0,y0,z0,x1,y1,z1,n,m,s)=>{box(x0,y0,z0,x1,y1,z1,c);const w=(x1-x0)/n,v=(y1-y0)/m,k=Math.floor((z1-z0-8)/15);onL(y1,()=>{for(let i=0;i<n;i++){R(x0+w*i+w*.26,-z1+4,w*.48,z1-z0-8,C(T0,LY));for(let j=0;j<k;j++)R(x0+w*i+w*.29,-z0-16-j*15,w*.42,9.6,glassCol(i+s,j))}for(let i=0;i<=n;i++)R(x0+w*i-1.2,-z1-3,2.4,z1-z0+3,C(CREAM,LY+.12))});onR(x1,()=>{for(let i=0;i<m;i++){R(-y1+v*i+v*.26,-z1+4,v*.48,z1-z0-8,C(T0,LX));for(let j=0;j<k;j++)R(-y1+v*i+v*.29,-z0-16-j*15,v*.42,9.6,glassCol(i+s+30,j))}for(let i=0;i<=m;i++)R(-y1+v*i-1.2,-z1-3,2.4,z1-z0+3,C(CREAM,LX+.14))});edge(x0,y0,x1,y1,z1,BRASS,2.2)};
 tier(8,26,0,148,148,70,8,7,1);onL(148,()=>{R(8,-24,140,24,C(T0,LY));for(let i=0;i<7;i++)R(12+i*19.6,-20,15,20,E('#8FC7C4','#ffe6a8'));fill('M60 0V-34Q78 -52 96 -34V0Z',C(BRASS,LY+.1));fill('M66 0V-32Q78 -44 90 -32V0Z',E('#3b2f22','#ffcf7a'))});onR(148,()=>{R(-148,-24,122,24,C(T0,LX));for(let i=0;i<6;i++)R(-144+i*19.6,-20,15,20,E('#6FA8A8','#ffd98a'))});
 tier(24,42,70,132,132,160,6,5,9);tier(40,58,160,116,116,226,4,3,17);box(54,70,226,102,104,248,T1);onL(104,()=>{for(let i=0;i<4;i++)R(58+i*11,-245,7,16,glassCol(i,55))});onR(102,()=>{for(let i=0;i<3;i++)R(-101+i*11,-245,7,16,glassCol(i,56))});edge(54,70,102,104,248,BRASS,2);
 const a=iso(54,104,248),b=iso(102,104,248),c2=iso(102,70,248),tp=iso(78,87,290);poly([a,b,tp],C(BRASS,.9));poly([b,c2,tp],C(BRASS,.5));ln([tp,[tp[0],tp[1]-40]],C(CREAM,.9),2.4);spark(iso(78,148,54)[0],iso(78,148,54)[1],9,C(BRASS,1),8,2)},
 t=>{const p=iso(78,87,330);if(N>.4){const w=t*.7;for(const q of[w,w+PI]){const c=Math.cos(q),s=Math.sin(q)*.4;poly([p,[p[0]+c*150-s*22,p[1]+s*150+Math.abs(c)*16-8],[p[0]+c*150+s*22,p[1]+s*150-Math.abs(c)*16-8]],`rgba(255,236,170,${(.15*N).toFixed(2)})`)}}glow(BRASS,18);Ci(p[0],p[1],4.4,E(BRASS,'#fff2b8'));dark()},{});

/* 15. record company: a stack of discs with a needle on top */
tpl('round',0,150,136,190);
add('round',[8,26,128,146],262,()=>{const cx=68,cy=86;drum(cx,cy,48,0,18,'#7FC0BC',T0);{const[a,b]=iso(cx,cy,0);for(let i=0;i<12;i++){const q=(i+.5)/12*PI,x=a-Math.cos(q)*56,y=b+Math.sin(q)*32.6;R(x-6,y-17,11,16,E('#A9DAD6','#ffe6a4'))}}
 for(let j=0;j<12;j++){const z=18+j*14;drum(cx,cy,49,z,z+9,T0,0);const[a,b]=iso(cx,cy,z+4.6);for(let i=0;i<17;i++){const q=(i+.5)/17*PI,x=a-Math.cos(q)*58.4,y=b+Math.sin(q)*33.8,w=7.6*Math.sin(q)+1.4;g.globalAlpha=1;R(x-w/2,y-3.7,w,6.8,glassCol(i+80,j))}drum(cx,cy,56,z+9,z+13,CREAM,j%4==3?ORNG:CREAM)}
 drum(cx,cy,40,186,192,T1,T2);drum(cx,cy,20,192,206,CREAM,ORNG)},
 t=>{const[a,b]=iso(68,86,206);ln([[a,b],[a,b-46]],C(CREAM,.9),2.4);ln([[a-6,b-14],[a+6,b-14]],C(BRASS,1),2);ln([[a-4,b-28],[a+4,b-28]],C(BRASS,1),2);glow('#ff5a3a',12);Ci(a,b-48,3.2,Math.sin(t*3)>0?'#ff6b4a':C(RUST,1));dark();{const q=t*1.2,[c,d]=iso(68,86,193);g.save();g.translate(c-30,d-9);R(-34,-11,68,20,C(INK,.8),10);neon('ZENITH',4,0,11,PINK,{sp:1.4});Ci(-24,-1,6.4,'#141a1c');Ci(-24,-1,2.4,ORNG);ln([[-24+Math.cos(q)*3,-1+Math.sin(q)*3],[-24+Math.cos(q)*6,-1+Math.sin(q)*6]],CREAM,.9);g.restore()}});
idle(118,150,{k:'lady',c:BRASS,hair:0,carry:'shop',cc:T0,m:1,front:1});

/* 16. balcony flats in sherbet colours */
tpl('flats',0,150,148,188);
add('flats',[8,40,144,136],236,()=>{const c='#F4BFA4';box(8,40,0,144,136,188,c);onL(136,()=>{for(let j=0;j<8;j++)for(let i=0;i<4;i++){const x=13+i*33,z=22+j*20.6;R(x,-z-15,27,15,C(T0,LY));R(x+1,-z-14,12,14,glassCol(i+5,j+20));R(x+14,-z-14,12,14,glassCol(i+9,j+30));if(hash(i,j+4)>.6){const px=x+5+hash(j,i)*14;Ci(px,-z-10.4,2,C(SK[(i+j)%4],1));R(px-2.4,-z-8.6,4.8,8.6,C([PINK,T2,BRASS,CREAM][(i*3+j)%4],1),1)}if(hash(i+7,j)>.66){Ci(x+22,-z-9,3.2,C('#4FA98A',1));Ci(x+24,-z-8,2.4,C('#2F8F78',1))}}
  R(8,-18,136,18,C('#8A4A3A',LY));for(let i=0;i<6;i++)R(14+i*22,-15,16,15,i==3?C(INK,.8):E('#8FC7C4','#ffe6a8'));R(76,-21,28,3.4,C(ORNG,1))});
 for(let j=0;j<8;j++)for(let i=0;i<4;i++){const x=12+i*33,z=22+j*20.6,k=[BRASS,T2,ORNG,CREAM][(i+j)%4];p3([[x,136,z],[x+29,136,z],[x+29,144,z],[x,144,z]],C(CREAM,.8));p3([[x,144,z],[x+29,144,z],[x+29,144,z+7],[x,144,z+7]],C(k,LY+.12));p3([[x+29,144,z],[x+29,136,z],[x+29,136,z+7],[x+29,144,z+7]],C(k,LX))}
 onR(144,()=>{for(let j=0;j<8;j++)for(let i=0;i<4;i++)win(-131+i*24,25+j*20.6,13,12,i+3,j+40,CREAM,LX);R(-136,-18,96,18,C('#8A4A3A',LX))});
 parapet(8,40,144,136,182,c,'#A9C4AE',6,4);box(20,50,182,54,78,204,CREAM,T1);for(let i=0;i<5;i++)line3([[80+i*12,60,204],[80+i*12,100,204]],C('#A9713E',1),2.6);for(const[x,y]of[[80,60],[128,60],[80,100],[128,100]])pole(x,y,182,204,'#A9713E',2.2);for(let i=0;i<6;i++){const[a,b]=iso(70+i*12,118,186);Ci(a,b-4,5,C(['#4FA98A','#2F8F78','#E9785A'][i%3],1))}},
 t=>{onL(130,()=>{R(14,-214,60,1.6,C(INK,.7));for(const x of[18,70])R(x,-212,1.6,24,C(INK,.7));neon('VISTA',44,-222,15,ORNG,{sp:3})});const[a,b]=iso(104,80,183);g.save();g.translate(a-8,b);person({k:'lady',c:PINK,sit:1,m:1,hair:3,size:.8,hat:'sun'},t);g.restore()});
idle(100,146,{k:'boy',c:T2,c2:RUST,size:.8,m:1,front:1,carry:'balloon'});

/* 17. the evening paper: presses in the window, a globe on the roof, news round the front */
let TICKER='ALL QUIET ON ORBIT AVENUE';
tpl('news',0,150,156,132);
add('news',[8,34,152,144],206,()=>{const c='#C98F6A';box(8,34,0,152,144,132,c);onL(144,()=>{R(8,-34,144,34,C(T0,LY));for(let i=0;i<3;i++){R(14+i*46,-31,40,31,E('#6FA6A4','#ffe2a0'));Ci(26+i*46,-14,7,C('#8FA3A4',1));Ci(42+i*46,-14,7,C('#8FA3A4',1));Ci(26+i*46,-14,2.4,C(RUST,1));Ci(42+i*46,-14,2.4,C(RUST,1));R(20+i*46,-23,28,4,C(CREAM,1))}grid(12,148,50,126,8,4,11,14,40,CREAM);for(let i=0;i<=8;i++)R(11+i*17,-132,2,84,C('#A86F4E',LY))});onR(152,()=>{R(-144,-34,110,34,C(T0,LX));for(let i=0;i<4;i++)R(-140+i*27,-28,20,20,E('#5F9694','#ffd98a'));grid(-140,-38,50,126,6,4,11,14,50,CREAM,LX)});
 parapet(8,34,152,144,132,CREAM,'#93A79A',6,4);roofUnit(20,44,132,24,18,11);roofUnit(118,50,132);drum(80,90,22,132,142,T0,CREAM);R(0,0,0,0,INK)},
 t=>{const[a,b]=iso(80,90,166);Ci(a,b,24,E('#5FB4BC','#7fe6ea'));g.save();g.beginPath();g.arc(a,b,24,0,TAU);g.clip();for(let k=0;k<3;k++){const u=((t*9+k*34)%102)-51;g.save();g.translate(a+u,b);g.fillStyle=E('#3E8F6A','#e9fff0');g.beginPath();g.ellipse(-4,-8,10,8,.4,0,TAU);g.ellipse(4,8,7,10,-.3,0,TAU);g.fill();g.restore()}g.fillStyle='rgba(8,48,62,.28)';g.beginPath();g.arc(a,b,24,-PI/2+.5,PI/2+.5);g.arc(a-10,b-4,24,PI/2+.3,-PI/2+.3,true);g.fill();g.restore();
  g.save();g.translate(a,b);g.rotate(-.22);R(-42,-8,84,16,C(RUST,1),3);txt('DAILY ATOM',0,.6,10,C(CREAM,1),{sp:1.2});g.restore();
  onL(144.4,()=>{R(8,-46,144,11,C(INK,.9));g.save();g.beginPath();g.rect(10,-46,140,11);g.clip();g.font='800 8px '+FONT;const s=TICKER+'   ✦   ',w=g.measureText(s).width||200;for(let x=10-(t*26)%w;x<152;x+=w)txt(s,x,-40.2,8,E('#ffb14a','#ffcf6a'),{al:'left'});g.restore()})});
idle(24,152,{k:'boy',c:CREAM,c2:RUST,hat:'cap',hc:T1,size:.84,carry:'paper',m:1,front:1},t=>({arm:2+Math.sin(t*5)*.35}));

/* 18. the courthouse: its clock keeps the hour on the dial */
let HOUR=12;
tpl('court',0,150,162,72);
add('court',[6,30,160,148],178,()=>{const c='#E9DDC0';box(6,30,0,160,142,8,'#CDBE98');box(12,34,8,154,134,58,c);onL(134,()=>{for(let i=0;i<8;i++)if(i<3||i>4)win(19+i*17,18,9,28,i,60,BRASS)});onR(154,()=>{for(let i=0;i<5;i++)win(-126+i*18,18,9,28,i,61,BRASS,LX);R(-134,-60,100,4,C(CREAM,LX+.12))});
 for(let i=0;i<4;i++)box(58-i*2,134,0,108+i*2,138+i*3,8-i*2,'#D9CBA6');box(10,32,58,156,136,64,CREAM);box(58,132,56,108,146,62,CREAM);for(let i=0;i<4;i++)drum(63+i*13.4,141,3.4,8,56,CREAM);{const a=iso(56,146,62),b=iso(110,146,62),m=iso(83,146,78),k=iso(83,110,78),r=iso(110,110,62);poly([b,r,k,m],C(T2,.5));poly([a,iso(56,110,62),k,m],Ct(T2));poly([a,b,m],C(CREAM,LY+.12))}
 box(62,66,64,104,108,118,c);onL(108,()=>{for(const x of[66,96])R(x,-116,3,50,C(CREAM,LY+.12))});onR(104,()=>{for(const x of[-105,-73])R(x,-116,3,50,C(CREAM,LX+.12))});box(58,62,118,108,112,124,CREAM);drum(83,87,17,124,138,CREAM);const[a,b]=iso(83,87,138),r=18*1.2247;g.fillStyle=C(T2,.95);g.beginPath();g.moveTo(a-r,b);g.bezierCurveTo(a-r,b-32,a+r,b-32,a+r,b);g.ellipse(a,b,r,r*.577,0,0,PI);g.fill();g.fillStyle=C(T2,.5);g.beginPath();g.moveTo(a+r*.3,b+r*.5);g.bezierCurveTo(a+r*.6,b-4,a+r*.4,b-22,a+1,b-24);g.bezierCurveTo(a+r*.9,b-24,a+r,b-10,a+r,b);g.quadraticCurveTo(a+r*.9,b+r*.4,a+r*.3,b+r*.5);g.fill();ln([[a,b-22],[a,b-36]],C(BRASS,1),2);Ci(a,b-37,2.6,C(BRASS,1))},
 ()=>{onL(108.3,()=>{glow('#fff0b0',10);Ci(83,-92,14,C(BRASS,1));Ci(83,-92,12,E(CREAM,'#fff3c4'));dark();for(let i=0;i<12;i++)Ci(83+Math.cos(i*PI/6)*10,-92+Math.sin(i*PI/6)*10,.8,INK);clockHands(83,-92,12,HOUR)});onR(104.3,()=>{Ci(-87,-92,14,C(BRASS,.7));Ci(-87,-92,12,E('#C9BFA4','#ffe9b0'));clockHands(-87,-92,12,HOUR)})});
idle(44,149,{...FO[4],m:1,front:1});idle(124,148,{...FO[9],m:-1,front:1});

/* 19. the parish church */
tpl('church',0,150,142,60);
add('church',[10,30,136,146],150,()=>{const c='#F3E6CC';box(40,44,0,136,122,34,c);onL(122,()=>{for(let i=0;i<4;i++){const x=58+i*20;fill(`M${x} -8V-22Q${x+5} -32 ${x+10} -22V-8Z`,C(CREAM,LY+.14));fill(`M${x+1.4} -9V-21Q${x+5} -29 ${x+8.6} -21V-9Z`,E(['#3E8FA0','#C9502F','#D9A03A','#2F7480'][i],['#7fe6ea','#ff9a6a','#ffd35c','#9ad0ff'][i]))}});const m=83;p3([[36,40,31],[140,40,31],[140,m,64],[36,m,64]],C(RUST,.62));p3([[136,44,34],[136,122,34],[136,m,62]],C(c,LX+.06));onR(136,()=>{Ci(-m,-42,8,C(CREAM,.7));Ci(-m,-42,6.4,E('#3E8FA0','#7fe6ea'));spark(-m,-42,6,C(CREAM,.8),6,1.2)});p3([[36,m,64],[140,m,64],[140,126,31],[36,126,31]],Ct(RUST));for(let i=1;i<6;i++){const q=i/6;line3([[36,m+43*q,64-33*q],[140,m+43*q,64-33*q]],C(RUST,.72),1)}
 box(12,94,0,46,128,78,c);onL(128,()=>{fill('M20 0V-18Q29 -30 38 -18V0Z',C(T0,LY));fill('M22 -44V-58Q29 -68 36 -58V-44Z',C(INK,.7));R(12,-72,34,2.4,C(CREAM,LY+.14))});onR(46,()=>{fill('M-118 -44V-58Q-111 -68 -104 -58V-44Z',C(INK,.5))});const a=iso(10,130,78),b=iso(48,130,78),d=iso(48,92,78),tp=iso(29,111,132);poly([a,b,tp],C(T2,LY+.1));poly([b,d,tp],C(T2,LX));ln([tp,[tp[0],tp[1]-15]],C(BRASS,1),2);ln([[tp[0]-4,tp[1]-10],[tp[0]+4,tp[1]-10]],C(BRASS,1),2)});
plant(124,140,0);plant(66,142,4);idle(56,146,{k:'lady',c:CREAM,hair:1,hat:'pill',hc:CREAM,m:1,front:1});idle(70,148,{k:'man',c:INK,c2:INK,hair:0,m:-1,front:1});

/* 20. the school, let out for the day */
tpl('school',0,150,164,46);
add('school',[4,30,162,96],96,()=>{const c='#C96B45';box(4,36,0,112,92,40,c);box(112,30,0,162,96,54,c);onL(92,()=>{R(4,-20.5,108,2,C(CREAM,LY+.1));for(let j=0;j<2;j++)for(let i=0;i<5;i++){R(9+i*20.6,-15-j*19,17,12,glassCol(i+90,j));R(17-.6+i*20.6,-15-j*19,1.2,12,C(CREAM,1));R(8+i*20.6,-3-j*19,19,1.6,C(CREAM,1))}});onL(96,()=>{for(let i=0;i<4;i++)R(120,-6+i*0,34,6,C(CREAM,.8));R(124,-26,26,26,C(T0,LY));R(126,-24,10.6,24,E('#8FC7C4','#ffe6a8'));R(138,-24,10.6,24,E('#8FC7C4','#ffe6a8'));R(116,-54,42,4,C(CREAM,LY+.12));Ci(137,-39,7,C(CREAM,1));clockHands(137,-39,6,3.1)});onR(162,()=>{for(let i=0;i<3;i++)win(-92+i*21,14,13,24,i,95,CREAM,LX)});onR(112,()=>{});edge(4,36,112,92,40,CREAM,2);edge(112,30,162,96,54,CREAM,2);roofUnit(20,46,40);roofUnit(70,48,40,14,12,7);box(128,46,54,146,62,66,CREAM,T1)});
add('yard',[8,104,120,148],1,()=>{const q=(x0,y0,x1,y1,c)=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],C(c,1));q(8,104,120,146,'#D3C7A2');for(let i=0;i<6;i++){q(20+i*9,122,28+i*9,130,i%2?CREAM:ORNG)}},0,{flat:1});
for(const[x,y,o,f]of[[40,126,{k:'girl',c:PINK,hair:2,size:.78,m:1,front:1},t=>({s:0,q:0,arm:2.2+Math.sin(t*7)*.3})],[90,132,{k:'boy',c:BRASS,c2:T1,size:.78,m:-1,front:1},t=>({arm:2+Math.sin(t*6)*.5})],[102,122,{k:'girl',c:T2,hair:0,skin:2,size:.78,m:-1,front:1}],[70,142,{k:'boy',c:'#D8402B',c2:'#3E6F8E',hat:'cap',size:.78,m:1,front:0}],[132,112,{k:'lady',c:'#3E6F8E',hair:5,m:-1,front:1}]])idle(x,y,o,f);
add('flagpole',[150,110,154,114],84,()=>pole(152,112,0,80,CREAM,2.2),t=>flag(152,112,80,t,RUST));

/* 21. the supermarket with the soaring roof */
tpl('market',0,150,164,44);
add('market',[4,30,140,100],70,()=>{box(8,34,0,136,96,30,CREAM);onL(96,()=>{for(let i=0;i<8;i++)R(12+i*15,-26,13,26,E('#9FD3D0','#ffe9b0'));for(let i=0;i<4;i++){R(16+i*30,-23,22,8,C([ORNG,CREAM,PINK,BRASS][i],1));R(17+i*30,-20.6,18,1.6,C(INK,1));R(17+i*30,-18,13,1.4,C(INK,1))}R(118,-26,16,26,C(T0,LY));R(119.4,-24,6,24,E('#8FC7C4','#fff0c0'));R(126.8,-24,6,24,E('#8FC7C4','#fff0c0'))});onR(136,()=>{R(-96,-30,62,30,C(T2,LX+.06));for(let i=0;i<3;i++)Ci(-82+i*19,-15,7,C([BRASS,ORNG,CREAM][i],.8))});
 const zz=x=>32+Math.pow((x-4)/136,2)*0+Math.abs(Math.sin((x-4)/136*PI*2))*17;for(let i=0;i<20;i++){const a=4+i*6.8,b=a+6.8,s=(zz(a)-zz(b))/6.8;p3([[a,26,zz(a)],[b,26,zz(b)],[b,102,zz(b)],[a,102,zz(a)]],C(ORNG,Math.max(.55,Math.min(1,.96-Math.max(0,s)*.7)),1,Math.abs(s)<.25?.8:.3))}const q=[];for(let i=0;i<=20;i++)q.push(iso(4+i*6.8,102,zz(4+i*6.8)));for(let i=20;i>=0;i--)q.push(iso(4+i*6.8,102,zz(4+i*6.8)-4));poly(q,C(CREAM,LY+.14))});
add('marketsign',[146,86,154,94],140,()=>{pole(148,90,0,120,CREAM,3.6);pole(154,90,0,104,CREAM,3.6)},t=>{onL(90,()=>{'SUPER'.split('').forEach((c,i)=>{const x=126+i*12.4,y=-104-(i%2)*4;Ci(x,y,8,C([ORNG,T2,PINK,BRASS,'#3E7F9A'][i],1));neon(c,x,y+.4,11,CREAM,{day:CREAM})})});const[a,b]=iso(148,90,124);glow(BRASS,14);spark(a,b,9+Math.sin(t*3),E(BRASS,'#ffe9a0'),8,2);dark()});
idle(110,112,{k:'lady',c:'#6FA8B8',hair:2,carry:'shop',cc:'#D9A35A',m:1,front:1});idle(60,110,{...FO[6],m:1,front:1});idle(28,120,{k:'lady',c:RUST,hair:0,skin:2,carry:'shop',cc:CREAM,m:-1,front:1,hat:'sun'});

/* 22. three shops under one roof */
tpl('rows',0,150,160,58);
add('rows',[4,48,158,144],92,()=>{const S3=[['#7FB59A',ORNG,CREAM],['#F1C9A0',T1,CREAM],['#C9705A',BRASS,CREAM]],H=[56,64,54];for(let k=0;k<3;k++){const x=4+k*51.4,h=H[k],[c,a]=S3[k];box(x,48,0,x+51.4,144,h,c,'#93A79A');onL(144,()=>{win(x+6,34,13,15,k,70,CREAM);win(x+30,34,13,15,k+4,70,CREAM);R(x,-h,51.4,3,C(CREAM,LY+.14));R(x+3,-22,45,22,C(INK,.75));R(x+5,-20,26,16,E('#9FD3D0','#ffe6a4'));R(x+34,-20,11,20,C(a,LY));R(x+36,-18,7,9,E('#8FC7C4','#ffe6a4'));R(x+5,-4,26,4,C(a,LY));
   if(k==0){R(x+9,-14,8,10,C(RUST,1),2);Ci(x+22,-12,2.2,C(SK[0],1));R(x+19.6,-10,5,6,C(CREAM,1))}if(k==1)for(let i=0;i<4;i++){Ci(x+10+i*6,-12+(i%2)*3,2.8,'#1b2226');Ci(x+10+i*6,-12+(i%2)*3,1,C([ORNG,CYAN,PINK,BRASS][i],1))}if(k==2){R(x+8,-10,6,6,C(ORNG,1));Ci(x+18,-8,3.4,C(T2,1));fill(`M${x+22} -4L${x+26} -14L${x+30} -4Z`,C(CREAM,1))}
   R(x+3,-33,45,8,C(k==1?T0:CREAM,k==1?LY:LY+.14));txt(['BARBER','RECORDS','TOYS & BOOKS'][k],x+25.6,-28.8,5.8,C(k==1?CREAM:RUST,1),{sp:.8});awn(x+3,20,45,7,a,CREAM,5)})}onR(158.2,()=>{R(-140,-44,86,34,C(CREAM,.62));txt('DRINK',-97,-33,9,C(RUST,.7),{sp:2});txt('ORBIT COLA',-97,-20,11,C(RUST,.7),{sp:.4})});roofUnit(14,60,56,16,13,8);roofUnit(66,62,64,18,14,9);box(122,60,54,138,78,68,CREAM,RUST)},
 t=>{const x=6;onL(144.5,()=>{R(1.4,-25,5,15,C(CREAM,1),1);g.save();g.beginPath();g.rect(1.4,-24,5,13);g.clip();for(let i=-2;i<5;i++){const y=-24+((i*5+t*7)%25);poly([[1.4,y],[6.4,y-3],[6.4,y-.6],[1.4,y+2.4]],C(i%2?'#D8402B':'#3E6F8E',1))}g.restore();Ci(3.9,-26,2.6,C(BRASS,1),1.6)});const[a,b]=iso(81,144,72);g.save();g.translate(a,b-8);g.rotate(t*1.4);Ci(0,0,13,'#1b2226');g.strokeStyle='#46565a';g.lineWidth=.8;for(const r of[10.6,8.4])Ci(0,0,r,'rgba(255,255,255,.05)');Ci(0,0,5,E(ORNG,'#ff8a5a'));R(-1,-11,2,5,'rgba(251,243,222,.5)');Ci(0,0,1,CREAM);g.restore()});
idle(20,150,{k:'man',c:CREAM,c2:INK,hair:5,m:1,front:1});idle(88,151,{k:'girl',c:PINK,hair:3,size:.9,m:1,front:0});idle(132,151,{k:'boy',c:BRASS,c2:T1,size:.76,m:1,front:0});

/* 23. the valve works */
tpl('works',0,150,160,48);
add('works',[4,34,158,140],132,()=>{const c='#A8553A';box(4,34,0,158,140,34,c);onL(140,()=>{for(let i=0;i<5;i++){R(10+i*22,-26,17,18,glassCol(i,81));for(let k=1;k<3;k++)R(10+i*22+k*5.7,-26,.9,18,C(INK,1));R(10+i*22,-17.4,17,.9,C(INK,1))}R(124,-28,28,28,C(T1,LY));for(let i=0;i<5;i++)R(124,-26+i*5.4,28,1,C(T0,LY));R(4,-34,154,2.4,C(CREAM,LY+.1))});onR(158,()=>{for(let i=0;i<4;i++)win(-134+i*25,10,16,16,i,82,CREAM,LX)});
 for(let i=0;i<4;i++){const x=4+i*38.5,w=38.5;p3([[x,34,34],[x,140,34],[x,140,56],[x,34,56]],C(c,.4));p3([[x,34,56],[x,140,56],[x+w,140,34],[x+w,34,34]],C('#8FC4B4',.62,1,.5));p3([[x,140,34],[x+w,140,34],[x,140,56]],C(c,LY));for(let k=0;k<4;k++){const y=42+k*25;p3([[x+6,y,52.4],[x+6,y+17,52.4],[x+w-8,y+17,38.4],[x+w-8,y,38.4]],glassCol(i+k*5,83))}}
 for(const[x,y,h]of[[22,48,118],[52,46,104]]){drum(x,y,8,40,h,c,INK);const z=(q,k)=>drum(x,y,8.4,q,q+6,k,0);z(h-14,CREAM);z(h-28,CREAM)}},
 t=>{puffs(22,48,118,t,5,1.1);puffs(52,46,104,t+3,4,.9)});
add('workssign',[60,142,64,146],50,()=>{onL(146,()=>{R(30,-46,72,15,C(T0,LY+.1),2);txt('ACME VALVES',66,-38.2,8,C(BRASS,1),{sp:.8});for(const x of[36,96])R(x,-32,2,32,C(INK,.8))})});idle(134,147,{...FO[6],m:-1,front:1});

/* 24. planetarium */
tpl('stars',0,150,140,40);
add('stars',[10,30,128,146],98,()=>{box(10,40,0,128,140,6,'#D9CBA6');const cx=69,cy=88;drum(cx,cy,44,6,30,'#3E6F8E',CREAM);{const[a,b]=iso(cx,cy,6);for(let i=0;i<9;i++){const q=(i+.5)/9*PI,x=a-Math.cos(q)*51,y=b+Math.sin(q)*29.4;if(i==4)continue;R(x-4,y-21,8,17,C(CREAM,.9));R(x-2.8,y-19.6,5.6,14,glassCol(i,93))}R(a-11,b+8,22,23,C(T0,.8),1);R(a-9,b+10,8.4,21,E('#8FC7C4','#ffe6a8'));R(a+.6,b+10,8.4,21,E('#8FC7C4','#ffe6a8'))}
 const[a,b]=iso(cx,cy,30),r=42*1.2247;g.fillStyle=Ct(CREAM,.6);g.beginPath();g.ellipse(a,b,r,r*.9,0,PI,0);g.ellipse(a,b,r,r*.577,0,0,PI);g.fill();g.fillStyle=C('#D9CBA6',.6);g.beginPath();g.moveTo(a+r*.36,b+r*.54);g.bezierCurveTo(a+r*.7,b-4,a+r*.5,b-34,a+6,b-r*.89);g.bezierCurveTo(a+r*.86,b-42,a+r,b-20,a+r,b);g.quadraticCurveTo(a+r*.94,b+r*.4,a+r*.36,b+r*.54);g.fill();for(let i=0;i<9;i++)spark(a-r*.7+hash(i,2)*r*1.1,b-34+hash(i,3)*44,3.4,C(BRASS,1),4,1.2)},
 t=>{const[a,b]=iso(69,88,72);const q=t*.5;g.strokeStyle=E(BRASS,'#ffe08a');g.lineWidth=2.2;g.beginPath();g.ellipse(a,b-22,30,8,-.3,0,TAU);g.stroke();glow(ORNG,10);Ci(a,b-22,11,E(ORNG,'#ff8a5a'));dark();Ci(a-3,b-25,3.4,C('#FF9A6C',1));Ci(a+Math.cos(q)*29,b-22+Math.sin(q)*8-Math.cos(q)*9,3.2,C(CREAM,1));onL(140.4,()=>{R(30,-9,78,9,C(INK,.8));neon('PLANETARIUM',69,-4,7,CYAN,{sp:1.2})})});
idle(100,146,{...FO[3],m:-1,front:0});idle(112,144,{...FO[8],m:-1,front:0});

/* ---- landmarks --------------------------------------------------------------------- */
tpl('L.saucer',0,150,150,300,{mark:1});
add('L.saucer',[12,20,142,144],330,()=>{const cx=76,cy=84,[a,b]=iso(cx,cy);box(cx-26,cy-26,0,cx+26,cy+26,14,CREAM,T1);onL(cy+26,()=>{for(let i=0;i<4;i++)R(cx-22+i*11.4,-12,9,12,E('#8FC7C4','#ffe6a8'))});const leg=(x,y,c)=>{const[p,q]=iso(x,y);g.lineWidth=8;g.strokeStyle=c;g.lineCap='round';g.beginPath();g.moveTo(p,q);g.quadraticCurveTo(a+(p-a)*.12,b-118,a+(p-a)*.3,b-238);g.stroke();g.lineCap='butt'};leg(cx-44,cy-40,C(CREAM,.6));leg(cx+48,cy-34,C(CREAM,.55));R(a-6,b-236,12,224,C(T1,.86));R(a+1,b-236,5,224,C(T1,.5));for(let i=0;i<14;i++)ln([[a-6,b-26-i*15],[a+6,b-34-i*15]],C(CREAM,.8),1);leg(cx-34,cy+48,C(CREAM,.95));leg(cx+44,cy+44,C(CREAM,.74));g.strokeStyle=C(BRASS,1);g.lineWidth=3;g.beginPath();g.ellipse(a,b-120,18,8,0,0,TAU);g.stroke();
  const z=b-240;Ci(a,z+10,40,C(INK,.6),17);Ci(a,z+2,66,C('#C9D6D2',.8),27);R(a-58,z-12,116,14,E('#4B9AA0','#ffd98a'));Ci(a,z+2,58,E('#4B9AA0','#ffd98a'),24);for(let i=0;i<16;i++){const q=(i+.5)/16*PI;ln([[a-Math.cos(q)*58,z+2+Math.sin(q)*24],[a-Math.cos(q)*58,z-12+Math.sin(q)*24]],C(CREAM,1),1.6)}Ci(a,z-11,68,C(CREAM,.8),28);Ci(a,z-15,66,Ct(CREAM),27);Ci(a,z-19,46,Ct(ORNG),18);Ci(a,z-22,40,Ct(CREAM),15.6);R(a-14,z-40,28,18,E('#7FC0BC','#ffe6a4'));Ci(a,z-40,17,C(T2,1),6.6);ln([[a,z-44],[a,z-84]],C(CREAM,.95),3);Ci(a,z-60,4,C(BRASS,1),2)},
 t=>{const[a,b]=iso(76,84),z=b-240,q=(Math.sin(t*.35)+1)/2;R(a-10,b-40-q*180,9,13,C(ORNG,1),2);R(a-8.6,b-38-q*180,6,6,E('#A9DAD6','#ffe9b0'));for(let i=0;i<22;i++){const w=i/22*TAU;Ci(a+Math.cos(w)*65,z-8+Math.sin(w)*27,1.8,(i+Math.floor(t*5))%4?E(CREAM,'#ffe08a'):ORNG)}glow('#ff5a3a',12);Ci(a,z-86,3.4,Math.sin(t*2.4)>0?'#ff6b4a':C(RUST,1));dark()});
idle(70,146,{...FO[1],m:1,front:0});idle(84,148,{...FO[5],m:1,front:0});

let ROCK={phase:0,t:0,y:0};
tpl('L.rocket',0,150,160,210,{mark:1});
add('L.rocket',[6,26,156,146],250,()=>{const cx=88,cy=92;p3([[6,26],[156,26],[156,146],[6,146]],Ct('#C9BD98'));{const[a,b]=iso(cx,cy);for(const[r,c]of[[60,'#8A8F84'],[54,ORNG],[50,'#A7ABA0'],[22,'#5F6A66']])Ci(a,b,r,C(c,1),r*.577)}for(const x of[36,46])for(const y of[62,72])pole(x,y,0,196,RUST,2.6);for(let i=0;i<13;i++){const z=i*15;line3([[36,72,z],[46,72,z+15],[46,62,z],[36,62,z+15]],C(RUST,.9),1.4);line3([[36,72,z+15],[46,72,z+15],[46,62,z+15]],C(ORNG,.9),1.6)}box(33,59,196,49,75,204,ORNG,CREAM);for(const z of[70,120,165])p3([[46,64,z],[80,80,z],[80,86,z],[46,70,z]],C(CREAM,.9));box(110,120,0,150,142,18,CREAM,T1);onL(142,()=>{R(114,-14,32,8,E('#8FC7C4','#ffe6a8'));for(let i=1;i<4;i++)R(114+i*8,-14,1,8,C(INK,1))});drum(128,54,14,0,34,CREAM,T2);drum(128,54,14.4,16,22,RUST,0)},
 t=>{const[a,b0]=iso(88,92),r=ROCK,b=b0-(r.y||0);if(r.phase==3)return;const s=r.phase==1?Math.sin(t*60)*.8:0;g.save();g.translate(a+s,b-8);if(r.phase==1||r.phase==2){const f=(r.phase==1?16:46)+Math.sin(t*40)*8;glow(ORNG,20);fill(`M-14 0Q0 ${f*1.5} 14 0Z`,'#ff7a3a');fill(`M-8 0Q0 ${f} 8 0Z`,'#ffe08a');dark()}
  fill('M-14 -46L-34 -4L-31 8L-12 -8Z',C(RUST,.95));fill('M14 -46L34 -4L31 8L12 -8Z',C(RUST,.5));fill('M-16 0Q-24 -80 0 -178Q24 -80 16 0Z',C(CREAM,.97));fill('M3 -166Q24 -80 16 0H5Q14 -80 3 -166Z',C(CREAM,.5));fill('M0 -178Q9 -148 12.6 -134H-12.6Q-9 -148 0 -178Z',C(ORNG,.95));fill('M3 -166Q9 -148 12.6 -134H5Z',C(ORNG,.5));R(-18.6,-58,37,8,C(ORNG,.9));R(-19.6,-44,39,4,C(T1,.9));for(const y of[-116,-94])Ci(0,y,5.4,C(BRASS,.9)),Ci(0,y,3.8,E('#4B9AA0','#ffe6a4'));fill('M-3 -42L0 14L3 -42Z',C(RUST,.75));g.restore()});
idle(140,148,{k:'work',c:ORNG,c2:ORNG,hat:'cap',hc:CREAM,m:-1,front:0});idle(24,148,{...FO[3],m:1,front:0},t=>({arm:2.4+Math.sin(t*5)*.2}));

tpl('L.atom',0,150,160,130,{mark:1});
add('L.atom',[6,22,156,146],214,()=>{const cx=80,cy=78;p3([[6,22],[156,22],[156,146],[6,146]],Ct('#E3D8B8'));p3([[20,120],[140,120],[140,140],[20,140]],C('#C9BD98',1));p3([[23,122,-1],[137,122,-1],[137,138,-1],[23,138,-1]],E('#59CFCB','#48e0dc'));drum(cx,cy,50,0,16,T1,T2);{const[a,b]=iso(cx,cy,0);for(let i=0;i<13;i++){const q=(i+.5)/13*PI,x=a-Math.cos(q)*58,y=b+Math.sin(q)*33.6;R(x-4.6,y-15,9,13,E('#8FC7C4','#ffe6a4'))}}
  const[a,b]=iso(cx,cy,16),r=52*1.2247;g.fillStyle=Ct(CREAM,.5);g.beginPath();g.ellipse(a,b,r,r*.8,0,PI,0);g.ellipse(a,b,r,r*.577,0,0,PI);g.fill();g.save();g.clip();for(let i=-3;i<=3;i++){g.strokeStyle=C('#D3C49C',.86);g.lineWidth=1.6;g.beginPath();g.moveTo(a,b-r*.8);g.quadraticCurveTo(a+i*26,b-r*.4,a+i*20,b+r*.6);g.stroke()}g.fillStyle=C('#C9BD98',.5);g.globalAlpha=.55;g.beginPath();g.moveTo(a+r*.4,b+r);g.bezierCurveTo(a+r*.7,b,a+r*.5,b-r*.6,a,b-r*.84);g.lineTo(a+r*1.2,b-r);g.lineTo(a+r*1.2,b+r);g.fill();g.globalAlpha=1;g.restore();ln([[a,b-r*.8],[a,b-r*.8-22]],C(INK,.8),5)},
 t=>{const[a,b0]=iso(80,78,16),y=b0-52*1.2247*.8-52;g.lineWidth=3;for(let i=0;i<3;i++){const w=i*PI/3+.26,k=[ORNG,CREAM,CYAN][i];g.strokeStyle=E(k==CYAN?T2:k,['#ff8a5a','#fff0c0','#8ff0ea'][i]);glow(k,12);g.beginPath();g.ellipse(a,y,50,17,w,0,TAU);g.stroke();dark();const q=t*(1.3+i*.3)+i*2.1,ex=Math.cos(q)*50,ey=Math.sin(q)*17;Ci(a+ex*Math.cos(w)-ey*Math.sin(w),y+ex*Math.sin(w)+ey*Math.cos(w),5,E(BRASS,'#fff2b0'))}glow(BRASS,18);Ci(a,y,12,E(ORNG,'#ff8a4a'));dark();Ci(a+7,y-5,7,E(BRASS,'#ffe08a'));Ci(a-6,y+5,7,E(CREAM,'#fff3c4'));Ci(a-3,y-7,6,E(T2,'#6fe6dc'));onL(146.3,()=>{R(34,-10,92,10,C(INK,.85));neon('ATOMIC PAVILION',80,-4.6,7.6,PINK,{sp:.6})})});
idle(30,146,{...FO[2],m:1,front:0});idle(136,148,{...FO[7],m:-1,front:0});

/* the drive-in, and the fairground that takes its place */
let REEL=0;
tpl('drivein',0,150,330,70,{wide:1});
add('screen',[60,20,180,30],118,()=>{for(const x of[70,120,170]){pole(x,24,0,100,INK,3.4);line3([[x,8,0],[x,24,70]],C(INK,.7),2.4)}box(58,24,22,182,30,104,CREAM,CREAM);onL(30,()=>{R(58,-104,124,82,C(T0,LY));R(62,-100,116,74,E('#EDE6D2','#1b2c44'))})},
 t=>{const f=((REEL%4)+4)%4;onL(30.3,()=>{g.save();g.beginPath();g.rect(62,-100,116,74);g.clip();g.translate(62,-100);if(N<.4||OUT){R(0,0,116,74,C('#EDE6D2',.96));txt('TONIGHT',58,28,12,C(RUST,1),{sp:2});txt(['THE BLOB NEXT DOOR','MOON OVER ORBIT AVE','GIANT TYPIST RETURNS','WEMBLY RIDES AGAIN'][f],58,46,7.6,C(INK,1),{sp:.2});g.restore();return}
  R(0,0,116,74,['#2b1838','#0d2348','#4a1b2a','#c98a4a'][f]);if(f==0){R(0,56,116,18,'#160c20');for(let i=0;i<6;i++)R(6+i*19,38-(i%3)*8,14,36,'#24122f');const w=Math.sin(t*2)*4;fill(`M${30+w} 60Q${26+w} ${18+w} ${56+w} 20T${88+w} 60Z`,'#7ddb6a');Ci(50+w,38,5,'#f8ffe8');Ci(66+w,36,5,'#f8ffe8');Ci(51+w,39,2,INK);Ci(65+w,37,2,INK)}
  if(f==1){Ci(84,24,15,'#f4e6b8');Ci(90,20,13,'#0d2348');for(let i=0;i<14;i++)Ci(hash(i,3)*116,hash(i,4)*50,.9,'#fff');const x=(t*11)%150-20;fill(`M${x} 50L${x+18} 42L${x+22} 46L${x+4} 55Z`,'#e9eef0');fill(`M${x} 50L${x-9} 56L${x+3} 55Z`,'#ff9a4a')}
  if(f==2){R(0,60,116,14,'#220b14');const b=Math.abs(Math.sin(t*3))*3;g.save();g.translate(58,66-b);g.scale(1.7,1.7);person({k:'lady',c:'#ffb14a',hair:1,front:1,arm:2.4+Math.sin(t*6)*.3},t);g.restore();R(8,50,20,16,'#6b2b38');R(88,46,22,20,'#6b2b38')}
  if(f==3){R(0,50,116,24,'#8a5a30');Ci(24,18,9,'#fff0c0');const s=Math.sin(t*9)*2;g.save();g.translate(60,58+Math.abs(s)*.8);fill('M-18 -14Q0 -20 16 -14L24 -26L30 -24L24 -8L-16 -4Z','#3b2416');for(const x of[-13,-8,10,15])ln([[x,-6],[x+s*(x%2?1:-1)*2,8]],'#3b2416',2.6);R(-4,-30,8,15,'#D8402B',2);Ci(0,-33,4,'#EBC9A0');R(-7,-36,14,2,'#241208');R(-4,-41,8,6,'#241208');g.restore()}
  g.globalAlpha=.06+Math.random()*.03;R(0,0,116,74,'#fff');g.globalAlpha=1;g.restore()})});
[['sedan','#7DBFAE',40,72],['conv',ORNG,150,74],['wagon','#F2E2BC',262,70],['taxi','#FFC94A',96,112],['conv','#4FC0BE',206,114],['sedan','#F08FB0',300,116]].forEach(([type,col,x,y],i)=>add('dcar'+i,[x-17,y-42>30?y-42:30,x+17,y+42>146?146:y+42],52,()=>car({type,col,x,y:y-6,a:-PI/2,v:0,roll:0,id:i+3},0)));
add('snack',[196,20,250,52],52,()=>{box(200,22,0,248,50,24,'#F2E2BC',ORNG);onL(50,()=>{R(204,-20,40,11,E('#8FC7C4','#ffe6a4'));txt('EATS',224,-4.6,6,C(RUST,1),{sp:2});awn(202,20,44,7,ORNG,CREAM,4)})},t=>{const[a,b]=iso(224,36,24);glow(PINK,12);Ci(a,b-14,9,E(PINK,'#ff8ab0'));dark();fill(`M${a-7} ${b-10}L${a-4.6} ${b}H${a+4.6}L${a+7} ${b-10}Z`,C(CREAM,1));for(let i=0;i<4;i++)Ci(a-5+i*3.4,b-12,2.8,C(CREAM,1))});

tpl('L.wheel',0,150,330,150,{mark:1,wide:1});
add('wheel',[50,56,190,72],176,()=>{const c=iso(120,64,84);for(const[x,y]of[[84,56],[156,56]])ln([iso(x,y),c],C(T0,.6),5);p3([[46,48],[194,48],[194,84],[46,84]],Ct('#D9CBA6'));},
 t=>{const cx=120,cz=84,r=66,w=t*.22,P=(q,k=r)=>iso(cx+Math.cos(q)*k,64,cz+Math.sin(q)*k);for(let i=0;i<12;i++)ln([P(w+i*PI/6,0),P(w+i*PI/6)],C(CREAM,.9),1.4);for(const[k,c,l]of[[r,ORNG,3.2],[r-9,CREAM,1.6]]){g.strokeStyle=E(c,c==ORNG?'#ff8a5a':'#fff0c0');g.lineWidth=l;g.beginPath();for(let i=0;i<=48;i++){const p=P(i/48*TAU,k);i?g.lineTo(...p):g.moveTo(...p)}g.stroke()}if(N>.4&&!OUT){glow(BRASS,8);for(let i=0;i<24;i++){const p=P(w+i*PI/12);Ci(p[0],p[1],2,(i+Math.floor(t*4))%3?'#ffe08a':'#ff6b8a')}dark()}
  for(let i=0;i<12;i++){const p=P(w+i*PI/6),k=[PINK,T2,BRASS,ORNG][i%4];g.save();g.translate(p[0],p[1]);Ci(-2.4,5,2,C(SK[i%4],1));Ci(2.6,5.4,2,C(SK[(i+2)%4],1));fill('M-7 6H7Q7 14 0 14T-7 6Z',C(k,.95));fill('M-8 0Q0 -6 8 0Z',C(CREAM,1));ln([[-6.4,0],[-6.4,7]],C(INK,.8),.9);ln([[6.4,0],[6.4,7]],C(INK,.8),.9);g.restore()}const c=iso(cx,64,cz);for(const[x,y]of[[84,72],[156,72]])ln([iso(x,y),c],C(T0,.9),5.4);Ci(c[0],c[1],7,C(BRASS,1));Ci(c[0],c[1],3,C(RUST,1))});
add('carousel',[206,30,274,98],80,()=>{drum(240,64,32,0,6,CREAM,'#D9A35A')},t=>{const[a,b]=iso(240,64,6);const hs=[];for(let i=0;i<8;i++){const q=t*.7+i*TAU/8;hs.push([Math.cos(q)*30,Math.sin(q)*17,i,q])}hs.sort((p,q)=>p[1]-q[1]);const H=h=>{const y=b+h[1]-9+Math.sin(t*2.4+h[2]*2)*3;ln([[a+h[0],b+h[1]],[a+h[0],b+h[1]-36]],C(BRASS,1),1.4);g.save();g.translate(a+h[0],y);g.scale(Math.sin(h[3])>0?-1:1,1);fill('M-7 -3Q0 -6 5 -4L8 -10L11 -8L8 0L7 6H5V1H-4L-5 6H-7Z',C([CREAM,PINK,T3,BRASS][h[2]%4],1));R(-2.6,-6,5,2.6,C(RUST,1));g.restore()};hs.filter(h=>h[1]<0).forEach(H);R(a-5,b-38,10,38,C(CREAM,.9));R(a-5,b-38,4,38,C(ORNG,1));hs.filter(h=>h[1]>=0).forEach(H);const y=b-38;for(let i=0;i<12;i++){g.fillStyle=C(i%2?CREAM:RUST,i<6?1:.72);g.beginPath();g.moveTo(a,y-26);const x0=a-38+i*76/12,x1=x0+76/12,f=x=>y+Math.sqrt(Math.max(0,1-((x-a)/38)**2))*21;g.lineTo(x0,f(x0));g.lineTo(x1,f(x1));g.fill();g.beginPath();g.arc((x0+x1)/2,(f(x0)+f(x1))/2,3.4,0,PI);g.fill()}Ci(a,y-28,3,C(BRASS,1));if(N>.4&&!OUT){glow(BRASS,8);for(let i=0;i<10;i++){const x=a-36+i*8;Ci(x,y+Math.sqrt(Math.max(0,1-((x-a)/38)**2))*21+3,1.6,(i+Math.floor(t*5))%2?'#ffe08a':'#ff8ab0')}dark()}});
for(const[x,y,c]of[[30,118,ORNG],[74,120,T2],[300,56,PINK],[300,112,BRASS]])add('tent'+x+y,[x-16,y-16,x+16,y+16],56,()=>{box(x-14,y-14,0,x+14,y+14,18,CREAM);onL(y+14,()=>{for(let i=0;i<4;i++)R(x-14+i*8,-18,4,18,C(c,LY+.1));R(x-6,-14,12,14,C(INK,.7))});const p=iso(x,y,46),a=iso(x-17,y+17,18),b=iso(x+17,y+17,18),d=iso(x+17,y-17,18);poly([a,b,p],C(c,LY+.2));poly([b,d,p],C(c,LX+.1));const m=k=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];poly([m(.3),m(.62),p],C(CREAM,LY+.2));ln([p,[p[0],p[1]-9]],C(INK,.8),1);poly([[p[0],p[1]-9],[p[0]+8,p[1]-6.6],[p[0],p[1]-4]],C(RUST,1))});
[[100,112,FO[5]],[116,116,FO[9]],[150,120,FO[3]],[176,108,FO[0]],[206,122,FO[1]],[252,126,FO[7]],[262,120,{k:'boy',c:BRASS,c2:T1,size:.76,carry:'balloon'}]].forEach(([x,y,o],i)=>idle(x,y,{...o,m:i%2?1:-1,front:i%3?1:0}));put('cart',222,140);

/* ---- parks and playgrounds ------------------------------------------------------------ */
let MUSIC=0,CHILL=0;                              // seconds of concert left; winter?
tpl('park',0,150,330,10,{wide:1,always:1});
add('parkground',[2,2,328,148],1,()=>{const q=(x0,y0,x1,y1,c,s)=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],Ct(c,s));q(2,2,328,148,'#86BE97');q(2,68,328,82,'#EADFC2');q(158,2,172,148,'#EADFC2');const[a,b]=iso(165,75);Ci(a,b,60,Ct('#EADFC2'),35);{const[c,d]=iso(264,112);Ci(c,d,50,C('#CDBE98',1),20);Ci(c,d,46,LS.s>.5?C('#CFE3E6',1):E('#59B9C0','#2f7f94'),17.6);if(LS.s<.5){ln([[c-24,d-4],[c-8,d-4]],C(CREAM,1),1.4);ln([[c+4,d+6],[c+22,d+6]],C(CREAM,1),1.4)}}if(LS.s<.5)for(let i=0;i<60;i++){const x=6+hash(i,5)*318,y=5+hash(i,6)*140;if(Math.abs(y-75)<12||Math.abs(x-165)<12||Math.hypot(x-165,y-75)<52||Math.hypot(x-264,y-112)<44)continue;const[c,d]=iso(x,y);Ci(c,d,1.3,C([CREAM,ORNG,PINK,BRASS][i%4],1))}},0,{flat:1});
const ftn=[708-165,686-75];
add('fountain',[141,51,189,99],64,()=>{g.save();g.translate(-(ftn[0]-ftn[1])*KX,-(ftn[0]+ftn[1])*KY);drum(708,686,25,0,7,CREAM);const[a,b]=iso(708,686,7);Ci(a,b,29,E('#59CFCB','#48e0dc'),16.6);g.strokeStyle=C(CREAM,1);g.lineWidth=3;g.beginPath();g.ellipse(a,b,29,16.6,0,0,TAU);g.stroke();drum(708,686,3.4,5,22,T2);drum(708,686,10,20,23,CREAM,'#59CFCB');g.restore()},
 t=>{const[a,b]=iso(165,75,23);g.lineCap='round';for(let i=0;i<10;i++){const q=i/10*TAU+.2,ex=Math.cos(q)*22,ey=Math.sin(q)*12.6+14;g.strokeStyle=E('#EFFFFB','#bffcf6');g.globalAlpha=.75;g.lineWidth=1.7;g.setLineDash([7,4]);g.lineDashOffset=-t*34-i*3;g.beginPath();g.moveTo(a,b-3);g.quadraticCurveTo(a+ex*.6,b-30,a+ex,b+ey);g.stroke()}g.setLineDash([]);g.globalAlpha=1;const h=18+Math.sin(t*3)*3;ln([[a,b-2],[a,b-h]],E('#EFFFFB','#bffcf6'),3);Ci(a,b-h,2.6,E('#EFFFFB','#d8fffb'));g.lineCap='butt'});
add('band',[40,14,96,58],78,()=>{const cx=68,cy=36;drum(cx,cy,24,0,9,CREAM,'#D9A35A');const[a,b]=iso(cx,cy,9);for(let i=0;i<6;i++){const q=PI+i/5*PI,x=a+Math.cos(q)*26,y=b+Math.sin(q)*15;ln([[x,y],[x,y-32]],C(CREAM,.8),2.2)}},
 t=>{const[a,b]=iso(68,36,9),on=MUSIC>0;[[-13,1,0],[0,-4,1],[12,2,2]].forEach(([x,y,i])=>{g.save();g.translate(a+x,b+y-(on?Math.abs(Math.sin(t*6.8+i))*1.6:0));person({k:'man',c:RUST,c2:CREAM,hat:'pill',hc:T0,skin:i,m:i==2?-1:1,front:1,arm:on?1.4+Math.sin(t*13.6+i)*.25:.7,size:.8},t);if(i==0)fill('M8 -26L18 -30V-20L8 -23Z',C(BRASS,1));if(i==1){Ci(0,-15,7,C(CREAM,1));Ci(0,-15,5,C(ORNG,1))}if(i==2){g.lineWidth=2.4;g.strokeStyle=C(BRASS,1);g.beginPath();g.arc(-4,-17,5,0,5);g.stroke()}g.restore()});
  for(let i=1;i<5;i++){const q=i/5*PI,x=a-Math.cos(q)*26,y=b+Math.sin(q)*15;ln([[x,y],[x,y-32]],C(CREAM,.95),2.2);}for(let i=0;i<5;i++){const x=a-26+i*13;}const y=b-32,f=x=>y+Math.sqrt(Math.max(0,1-((x-a)/31)**2))*17.6;for(let i=0;i<8;i++){const x0=a-31+i*7.75,x1=x0+7.75;g.fillStyle=C(i%2?CREAM:T2,i<4?1:.72);g.beginPath();g.moveTo(a,y-24);g.lineTo(x0,f(x0));g.lineTo(x1,f(x1));g.fill()}Ci(a,y-25,3,C(BRASS,1));
  if(on)for(let i=0;i<6;i++){const q=(t*.42+i/6)%1;txt(['♪','♫','♩'][i%3],a-24+i*10+Math.sin(q*7+i)*7,b-60-q*54,13,`rgba(${N>.5?'255,226,150':'11,67,80'},${(Math.min(1,q*5)*(1-q)).toFixed(2)})`)}});
add('swing',[196,14,260,42],52,0,t=>{g.save();g.translate(...iso(196-580,14-632));const T=[584,646,46],U=[640,646,46];for(const p of[T,U])line3([[p[0],634,0],p,[p[0],658,0]],C(ORNG,.9),2.6);line3([T,U],C(ORNG,1),3);[600,624].forEach((x,i)=>{const s=Math.sin(t*2.1+i*1.3)*.62,dy=Math.sin(s)*34,dz=46-Math.cos(s)*34,a=iso(x,646+dy,dz);line3([[x-3,646,46],[x-3,646+dy,dz]],C(INK,.9),.9);line3([[x+3,646,46],[x+3,646+dy,dz]],C(INK,.9),.9);g.save();g.translate(a[0]-1,a[1]+12);g.rotate(s*.3);person({k:i?'girl':'boy',c:i?PINK:T1,c2:RUST,hair:i?2:0,skin:i?0:2,sit:1,m:-1,arm:-2.6,size:.86},t);g.restore()});g.restore()});
add('slide',[276,16,312,40],50,()=>{for(const y of[20,32]){pole(284,y,0,36,ORNG,2);pole(278,y,0,36,ORNG,2)}for(let i=0;i<5;i++)line3([[278,20,6+i*7],[278,32,6+i*7]],C(CREAM,1),1.6);p3([[276,20,36],[288,20,36],[288,32,36],[276,32,36]],C(CREAM,1));p3([[288,20,36],[312,20,4],[312,32,4],[288,32,36]],C(BRASS,.9));line3([[288,32,38],[312,32,6]],C(RUST,1),2)},t=>{const q=(t*.35)%1.6;if(q<1){const[a,b]=iso(288+q*24,26,38-q*32);g.save();g.translate(a,b+11);person({k:'girl',c:T2,hair:3,sit:1,m:1,arm:2.6,size:.74},t);g.restore()}});
add('xmas',[161,108,169,116],96,0,t=>{if(!CHILL)return;const[a,b]=iso(165,112);R(a-3,b-8,6,8,C('#6B4A33',.9));for(let i=0;i<4;i++){const y=b-6-i*19,w=26-i*5.6;fill(`M${a-w} ${y}Q${a} ${y+7} ${a+w} ${y}L${a} ${y-32}Z`,C('#1F7563',.95));fill(`M${a} ${y+3.6}Q${a+w*.6} ${y+3} ${a+w} ${y}L${a} ${y-32}Z`,C('#1F7563',.6))}for(let i=0;i<16;i++){const q=hash(i,8),y=b-8-q*68,w=(1-q)*24;glow(BRASS,8);Ci(a+(hash(i,9)-.5)*w*1.8,y,2.1,(i+Math.floor(t*2))%3?[ORNG,BRASS,CYAN,PINK][i%4]:CREAM);dark()}glow(BRASS,14);spark(a,b-96,8,E(BRASS,'#ffe9a0'),5,2.4);dark()});
[[24,26,0],[14,54,4],[110,22,1],[132,14,0],[12,104,1],[34,128,0],[62,112,4],[94,134,1],[124,116,0],[140,138,4],[186,136,1],[212,100,4],[318,58,0],[318,92,1],[208,56,1],[196,110,0]].forEach(([x,y,v])=>plant(x,y,v));
put('bench',110,64);put('bench',222,64);put('cart',206,88);
sitter(114,67,FO[10]);idle(192,92,{k:'work',c:CREAM,c2:CREAM,hat:'cook',m:1,front:1},t=>({arm:.9+Math.sin(t*4)*.3}));idle(118,92,{k:'girl',c:BRASS,hair:2,size:.78,m:1,front:0,carry:'balloon'});idle(128,98,{...FO[9],carry:'bag',m:1,front:0});idle(60,88,{...FO[8],m:-1,front:1});idle(232,130,{k:'boy',c:'#D8402B',c2:T1,size:.78,m:1,front:0},t=>({arm:1.2+Math.sin(t*2)*.2}));

/* the municipal baths */
tpl('lido',34,722,170,10,{always:1,k:.96});
add('lidoground',[34,588,204,720],1,()=>{const q=(x0,y0,x1,y1,c)=>p3([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],Ct(c,.5));q(34,588,200,718,'#F3E6C6');const P=(o,c)=>{const z=rpts(62-o,606-o,170+o,694+o,34,8);p3(z.map(a=>[a[0],a[1],0]),c)};P(6,C(CREAM,1));P(0,C('#2E9EA6',1));const z=rpts(62,606,170,694,34,8);g.save();g.beginPath();z.forEach((a,i)=>{const s=iso(a[0],a[1],-7);i?g.lineTo(...s):g.moveTo(...s)});g.clip();p3(z.map(a=>[a[0],a[1],-7]),E('#59CFCB','#48e0dc'));g.restore()},t=>{const q=rpts(66,610,166,690,30,8);g.save();g.beginPath();q.forEach((a,i)=>{const s=iso(a[0],a[1],-7);i?g.lineTo(...s):g.moveTo(...s)});g.clip();g.lineCap='round';for(let i=0;i<22;i++){const x=66+hash(i,3)*100,y=612+hash(i,4)*78,[a,b]=iso(x,y,-7),w=5+Math.sin(t*1.8+i)*3.4;g.globalAlpha=.75;ln([[a-w,b+Math.sin(t*2+i)*.8],[a,b-1.2],[a+w,b+Math.sin(t*2+i+1)*.8]],E(CREAM,'#d8fffb'),1.5)}g.globalAlpha=1;
 const u=(Math.sin(t*.32)+1)/2,d=Math.cos(t*.32)>0?1:-1,[a,b]=iso(80+u*72,640,-6);if(!CHILL){Ci(a-d*7,b+1,10,E('#BFF3EE','#8ff0ea'),3);ln([[a-d*7,b-d*5],[a+d*3,b-1]],C(SK[0],.95),2.6);const w=t*4,ax=Math.cos(w),ay=Math.sin(w);if(ay<.4)ln([[a+d*2,b-1],[a+d*(4+ax*6),b-4+ay*7+d*2]],C(SK[0],1),2);Ci(a+d*6,b-1.6+d*2,3.4,C(ORNG,1));Ci(a+d*7,b-1+d*2,2.2,C(SK[0],1));const[c,e]=iso(134,672,-6);g.strokeStyle=C(PINK,1);g.lineWidth=4;g.beginPath();g.ellipse(c+Math.sin(t*.7)*3,e+Math.sin(t*1.4),8,4.6,0,0,TAU);g.stroke()}g.lineCap='butt';g.restore()},{flat:1});
add('board',[108,694,122,716],20,()=>{box(110,700,0,120,714,10,'#C9D3C4');p3([[111,680,12],[119,680,12],[119,714,12],[111,714,12]],C(CREAM,1));line3([[111,714,12],[119,714,12],[119,680,12]],C(T2,1),1.6)});
for(const[x,y,c]of[[48,640,PINK],[188,650,BRASS],[92,714,ORNG]])add('umb'+x,[x-4,y-4,x+4,y+4],52,()=>{const[a,b]=iso(x,y);ln([[a,b],[a,b-36]],C(CREAM,.9),1.8);for(let i=0;i<6;i++){g.fillStyle=C(i%2?CREAM:c,i<3?1:.78);g.beginPath();g.moveTo(a,b-48);g.lineTo(a-24+i*8,b-34+Math.sin(i/6*PI)*7);g.lineTo(a-16+i*8,b-34+Math.sin((i+1)/6*PI)*7);g.fill()}});
for(const[x,y,c,o]of[[46,668,ORNG,{s:0,c:PINK}],[46,696,T2],[186,624,T2,{s:1,c:BRASS}],[186,682,PINK]])add('lng'+x+y,[x-6,y-14,x+6,y+14],22,()=>{p3([[x-5,y-13,5],[x+5,y-13,5],[x+5,y+4,5],[x-5,y+4,5]],C(c,1));p3([[x-5,y-13,5],[x+5,y-13,5],[x+5,y-20,14],[x-5,y-20,14]],C(c,.85));line3([[x-5,y+4,5],[x-5,y+4,0]],C(INK,.8),1.2);line3([[x+5,y+4,5],[x+5,y+4,0]],C(INK,.8),1.2);if(o){const h=iso(x,y-14,13),b=iso(x,y-6,8),f=iso(x+1.6,y+5,7),f2=iso(x-1.8,y+5,7);g.lineCap='round';ln([b,f],C(SK[o.s],.95),2.6);ln([b,f2],C(SK[o.s],.8),2.6);ln([[h[0]-1,h[1]+4],b],C(o.c,1),6);Ci(h[0],h[1],3.8,C(SK[o.s],1));Ci(h[0],h[1]-1.6,6.4,C('#F1D58A',1),2.6);Ci(h[0],h[1]-3,3.4,C('#F1D58A',.86),2.6);R(h[0]-3,h[1]+.2,5,1.6,C(INK,1),.8);g.lineCap='butt'}});
add('cabins',[60,590,176,602],34,()=>{for(let i=0;i<7;i++){const x=62+i*16,c=[ORNG,CREAM,T2,BRASS,PINK,CREAM,T2][i];box(x,590,0,x+14,602,24,c,CREAM);onL(602,()=>{R(x+3,-19,8,19,C(CREAM,LY+.1));for(let k=0;k<4;k++)R(x+4,-17+k*4,6,.9,C(INK,.9))})}});

/* sandlot baseball */
tpl('ball',0,150,164,10,{always:1});
add('ballground',[2,2,162,148],1,()=>{const q=(a,c,s)=>p3(a,Ct(c,s));q([[2,2],[162,2],[162,148],[2,148]],'#86BE97');for(let i=0;i<5;i++)q([[2+i*32,2],[18+i*32,2],[18+i*32,148],[2+i*32,148]],'#8FC7A0');q([[16,136],[16,60],[34,52],[92,110],[92,136]],'#D9A878',.6);q([[28,124],[28,76],[76,124]],'#86BE97');for(const[x,y]of[[20,132],[20,72],[80,132],[78,74]]){q([[x-3,y-3],[x+3,y-3],[x+3,y+3],[x-3,y+3]],CREAM)}line3([[20,132],[20,8]],C(CREAM,1),1.3);line3([[20,132],[156,132]],C(CREAM,1),1.3)},0,{flat:1});
idle(26,128,{k:'boy',c:CREAM,c2:RUST,hat:'cap',hc:RUST,size:.84,m:1,front:0},t=>({arm:2.2+Math.max(0,Math.sin(t*1.4))*1.2-1.2*(Math.sin(t*1.4)>.7?1:0)}));idle(50,102,{k:'boy',c:T2,c2:CREAM,hat:'cap',hc:T0,size:.84,m:-1,front:1},t=>({arm:Math.sin(t*1.4+1)*1.5+1}));idle(84,126,{k:'boy',c:T2,c2:CREAM,hat:'cap',hc:T0,size:.84,skin:2,m:-1,front:1});idle(26,68,{k:'girl',c:T2,hair:2,size:.84,m:1,front:1});idle(120,58,{k:'boy',c:T2,c2:CREAM,hat:'cap',hc:T0,size:.84,m:-1,front:1});
add('ballfly',[60,60,64,64],80,0,t=>{const q=(t*1.4/TAU+.28)%1;if(q<.5){const k=q*2,[a,b]=iso(26+k*90,128-k*66,20+Math.sin(k*PI)*70);Ci(a,b,1.9,C(CREAM,1))}});
add('stand',[120,134,160,148],30,()=>{for(let i=0;i<3;i++)box(118,134+i*4.6,0,160,138.6+i*4.6,18-i*6,'#B9773F')});plant(152,14,1);plant(134,20,0);

/* allotments, orchard and the empty lot */
tpl('orchard',0,150,164,10,{always:1});add('orchground',[2,2,162,148],1,()=>{p3([[2,2],[162,2],[162,148],[2,148]],Ct('#93C79F'));for(let i=0;i<4;i++)p3([[8,20+i*34],[156,20+i*34],[156,30+i*34],[8,30+i*34]],Ct('#7FB48E'))},0,{flat:1});for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i*4+j!=10)plant(22+i*40,25+j*34,(i+j)%2);put('bench',104,128);
tpl('garden',0,150,164,10,{always:1});add('gardenground',[2,2,162,148],1,()=>{p3([[2,2],[162,2],[162,148],[2,148]],Ct('#9CCBA4'));for(let i=0;i<3;i++)for(let j=0;j<4;j++){const x=8+i*52,y=8+j*35;p3([[x,y],[x+44,y],[x+44,y+27],[x,y+27]],Ct('#8A6444',.7));for(let k=0;k<4;k++)for(let m=0;m<9;m++){const[a,b]=iso(x+4+m*4.6,y+4+k*6.4);Ci(a,b-1.4,2.1,Ct(['#3E9A5A','#E08A4A','#7DBF6A','#C9502F'][(i+j*2)%4],.5),1.7)}}},0,{flat:1});add('shed',[136,8,158,28],34,()=>{box(138,8,0,156,26,18,'#B9773F');p3([[135,5,18],[159,5,18],[159,29,18],[135,29,18]],C(T1,.7));const a=iso(135,29,18),b=iso(159,29,18),d=iso(159,5,18),m=iso(147,29,28),k=iso(147,5,28);poly([b,d,k,m],C(RUST,.5));poly([a,iso(135,5,18),k,m],Ct(RUST));poly([a,b,m],C('#B9773F',LY))});idle(76,72,{k:'man',c:'#6B6F8E',c2:'#4A3A32',hat:'sun',m:-1,front:1},t=>({arm:.8+Math.sin(t*2.6)*.4}));idle(130,120,{k:'lady',c:PINK,hair:5,hat:'sun',m:1,front:1,carry:'bag'});

/* ---- 1958's own signals and monorail, lifted out so other ages can bring theirs ---- */
let KIT=null;
const RZ=86;                                       // the height of the elevated line
const signalArt=(st,wk)=>{ln([[0,0],[0,-54]],C(INK,.8),2.6);R(-5,-60,10,25,C(BRASS,.9),2.4);['#ff4a35','#ffcf4a','#4fe08a'].forEach((c,i)=>{const on=i==st&&!OUT;if(on)glow(c,10);Ci(0,-55.4+i*7.6,2.7,on?c:'#3a3322');dark()});R(-5,-33,10,8,C(INK,1),1.5);Ci(0,-29,2,OUT?'#3a3322':wk?'#f4fff0':'#e0523a')};
const beamArt=span=>{box(-span/2-.5,-5,RZ-9,span/2+.5,5,RZ,CREAM,'#E3D7B6');line3([[-span/2,5,RZ-4.4],[span/2,5,RZ-4.4]],C(ORNG,.9),2)};
const pylonArt=()=>{shadow(-5,-5,5,5,60);box(-5,-4,0,5,4,RZ-14,'#D9CFAE');p3([[-14,5,RZ-9],[14,5,RZ-9],[5,5,RZ-26],[-5,5,RZ-26]],C('#D9CFAE',LY+.08))};
const haltArt=()=>{for(const x of[-58,58])pole(x,54,0,RZ-10,T0,4);box(-74,14,RZ-12,74,56,RZ-5,CREAM,'#D9CFAE');line3([[-74,56,RZ+6],[74,56,RZ+6]],C(BRASS,1),1.6);for(let x=-74;x<=74;x+=12.3)line3([[x,56,RZ-5],[x,56,RZ+6]],C(BRASS,1),1);for(const x of[-44,44])pole(x,34,RZ-5,RZ+32,T0,3);p3([[-64,10,RZ+42],[0,10,RZ+30],[0,58,RZ+30],[-64,58,RZ+42]],Ct(ORNG));p3([[0,10,RZ+30],[64,10,RZ+42],[64,58,RZ+42],[0,58,RZ+30]],Ct('#FF8A5E'));poly([iso(-64,58,RZ+42),iso(0,58,RZ+30),iso(64,58,RZ+42),iso(64,58,RZ+38),iso(0,58,RZ+26),iso(-64,58,RZ+38)],C(CREAM,.95));onL(56,()=>{R(-34,-RZ+13,68,11,C(INK,.9),2);txt('MONORAIL',0,-RZ+18.6,7,E(BRASS,'#ffe08a'),{sp:1.2})})};
const trainArt=e=>{const z=RZ,L=e?30:38;box(e<0?-30:-38,-12,z-2,e>0?30:38,12,z+28,CREAM,'#F6EAD0');if(e>0){p3([[30,12,z-2],[38,12,z],[34,12,z+16],[30,12,z+28]],C(CREAM,LY));p3([[30,-12,z+28],[34,-12,z+16],[34,12,z+16],[30,12,z+28]],E('#4B9AA0','#ffe6a4'));p3([[34,-12,z+16],[38,-12,z],[38,12,z],[34,12,z+16]],C(CREAM,.6));p3([[38,-12,z-2],[38,12,z-2],[38,12,z+3],[38,-12,z+3]],C(ORNG,.6))}if(e<0)p3([[-30,12,z-2],[-38,12,z],[-34,12,z+16],[-30,12,z+28]],C(CREAM,LY));onL(12.2,()=>{R(-L+(e<0?0:0),-z-8,L+(e>0?30:38),5,C(ORNG,LY+.14));for(let j=0;j<5;j++)R(-28+j*12,-z-23,9.4,10,E('#4B9AA0','#ffe6a4'),1.5);R(-30,-z-28,60,1.6,C(T2,LY))});if(!e)onR(38.2,()=>R(-9,-z-20,18,18,C(INK,.8)))};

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
 if(s.weather[1]>.02)blit(sprite('wet',gb,wetRoads),0,0,0,s.weather[1]);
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
const API={TAU,PI,FONT,hx,mx,hash,LS,C,Ct,LX,LY,E,iso,poly,p3,line3,onL,onR,onT,R,Ci,ln,txt,glow,dark,neon,box,edge,
 parapet,rpts,band,lid,drum,glassCol,SHADE,shadow,spark,F,fill,person,rig,car,robot,dog,CLO,HATS,HOLD,LONG,
 gable,gableY,hip,spire,dome,round,archP,archW,pointP,pane,panes,bricks,board,cog,horse,walls,sites,parkGround,
 flatLot,notes,wardrobe,tpl,add,idle,sitter,put,plant,win,grid,awn,door,roofUnit,pole,flag,house,lamp,prop,
 tree0,lawn,fence,parkedCar,clockHands,puffs,rect3,GR0,hull,upon,BOAT,RZ,beamArt,pylonArt,haltArt,trainArt,
 signalArt,rim,skin,ledge,wheelArt,cartWheel,facesOf,motor,rider,march,homes,parked,bigWheel,booth,rowsOf,beds,
 poolArt,ripples,yule,
 jets,
 st:{get N(){return N},get OUT(){return OUT},get T(){return T},get SK(){return SK},get HAIR(){return HAIR},get MUSIC(){return MUSIC},get CHILL(){return CHILL},get HOUR(){return HOUR},get REEL(){return REEL},get ROCK(){return ROCK},get TICKER(){return TICKER},get SEASON(){return SEASON},get W(){return W},get S(){return S},get still(){return still}}};                                      // what an age may draw with; filled in by the build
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
})();
