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
const LX=.42,LY=.74;                              // right wall, left wall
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
