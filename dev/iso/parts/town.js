const FO=[{k:'man',c:'#3E6F8E',c2:'#27475C',hat:'fedora',carry:'case',hc:'#5B4A3A'},{k:'lady',c:ORNG,c2:CREAM,hair:3,carry:'bag',cc:CREAM,dot:1},{k:'lady',c:'#2FA39A',hair:2,hat:'pill',hc:CREAM,carry:'shop',skin:1},{k:'boy',c:'#D8402B',c2:'#3E6F8E',hat:'cap',hair:0,skin:0,size:.8,carry:'cone'},{k:'coat',c:'#C08A4E',c2:'#4A3A32',hat:'fedora',hc:'#3A4A4C',skin:2},{k:'girl',c:PINK,hair:1,size:.78,carry:'balloon',skin:0},{k:'work',c:CREAM,c2:'#3E6F8E',hat:'cap',hc:'#3E6F8E',skin:1,hair:0},{k:'lady',c:'#F1C24A',hair:0,skin:2,hat:'sun',carry:'bag',dot:1},{k:'man',c:'#8C3F33',c2:'#E8DCC0',hair:2,skin:3,tie:BRASS},{k:'lady',c:'#F08FB0',hair:4,skin:0,carry:'shop',cc:T2},{k:'coat',c:'#2F5F63',c2:'#22343A',hat:'fedora',hc:'#2B3A3E',carry:'case',hair:5},{k:'man',c:CREAM,c2:CREAM,hat:'cap',hc:CREAM,tie:'#3E6F8E',skin:0}];
/* ---- the block: every building is its own drawing --------------------------- */
const TPL={};let cur=null;                        // a building: its lot, its height, its parts
/* ax,ay: front left corner of the drawing; w: its width; h: roof height the crane builds to */
const tpl=(name,ax,ay,w,h,o={})=>{cur=TPL[name]=Object.assign({name,ax,ay,w,h,parts:[],k:1},o)};
const bounds=n=>{const w=n.wx||0;return[(n.x0-n.y1)*KX-w-26,(n.x0+n.y0)*KY-n.h-26,(n.x1-n.y0)*KX+w+26,(n.x1+n.y1)*KY+22]};
const add=(id,box,h,draw,live,o={})=>{const n=Object.assign({id,x0:box[0],y0:box[1],x1:box[2],y1:box[3],h,draw,live,z0:0},o);n.sb=bounds(n);cur.parts.push(n);return n};
/* people with something to do; x,y on the ground */
const idle=(x,y,o,f)=>add('idle'+x+'.'+y,[x-3,y-3,x+3,y+3],46,0,t=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);Ci(1.5,.4,7,SHADE(),3.2);person({...o,...(f?f(t):0),size:o.size||1},t);g.restore()},{wx:16,idle:[x,y]});
const sitter=(x,y,o)=>add('sit'+x+'.'+y,[x-3,y+6,x+3,y+10],40,0,t=>{const[a,b]=iso(x,y);g.save();g.translate(a-4,b+5);person({...o,sit:1,m:1,carry:'',arm:.9,size:.95},t);g.restore()},{wx:16,idle:[x,y]});
const put=(k,x,y)=>add('prop.'+k+x+'.'+y,[x-9,y-7,x+9,y+7],k=='cart'?58:42,k=='cart'?0:()=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);prop[k]();g.restore()},k=='cart'?t=>{const[a,b]=iso(x,y);g.save();g.translate(a,b);prop.cart(t);g.restore()}:0,{wx:26});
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
