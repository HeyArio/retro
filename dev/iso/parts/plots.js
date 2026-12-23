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
for(let v=0;v<6;v++){const hx0=[42,16,48,20,44,24][v],hy=[44,36,40,50,34,46][v];tpl('home'+v,0,150,176,30,{quiet:1});
 add('lawn'+v,[2,2,174,148],1,()=>{lawn(2,2,174,148,['#98C4A3','#A3CBA8','#93C09D'][v%3]);lawn(hx0+36,hy+62,hx0+48,148,'#E3D7B6');lawn(hx0+88,hy+56,hx0+106,148,'#D2C7A4');for(let i=0;i<16;i++){const x=6+hash(i,v+5)*160,y=8+hash(i,v+6)*134;if(x>hx0-8&&x<hx0+116&&y>hy-14)continue;const[a,b]=iso(x,y);if(LS.s<.5)Ci(a,b,1.4,C([CREAM,ORNG,PINK,BRASS][i%4],1))}},0,{flat:1});
 add('hfence'+v,[2,146,hx0+32,148],11,()=>fence(4,147,hx0+30,147,v%2?CREAM:'#D9A35A'));
 add('house'+v,[hx0,hy,hx0+110,hy+62],70,()=>house(hx0,hy,v));
 for(const[x,y,k]of[[[12,60,0],[166,128,1],[14,118,4]],[[150,30,1],[166,60,4],[10,130,2],[150,122,0]],[[18,40,2],[20,96,0],[168,126,4]],[[156,40,0],[162,100,1],[10,132,4]],[[14,36,4],[22,92,3],[168,120,0]],[[156,28,2],[12,132,0],[160,116,3]]][v])plant(x,y,k);
 if(v%2==0)parkedCar(hx0+97,hy+88,1,['sedan','wagon','conv'][v/2|0],['#7DBFAE','#F2E2BC',ORNG][v/2|0],v);
 if(v==0)idle(26,132,{k:'man',c:'#D9A35A',c2:'#3E6F8E',hat:'sun',m:1,front:1},t=>({arm:.9+Math.sin(t*2)*.2}));
 if(v==1){idle(110,128,{k:'boy',c:BRASS,c2:T1,size:.78,m:1,front:1},t=>({arm:2+Math.sin(t*5)*.4}));idle(134,134,{k:'girl',c:PINK,hair:2,size:.78,m:-1,front:1},t=>({arm:2+Math.cos(t*5)*.4}))}
 if(v==3)add('wash',[128,112,170,116],34,()=>{for(const x of[130,168])pole(x,114,0,28,CREAM,1.8);line3([[130,114,27],[168,114,27]],C(CREAM,1),.8)},t=>{for(let i=0;i<4;i++){const s=Math.sin(t*2+i)*1.6,x=134+i*9;p3([[x,114,27],[x+7,114,27],[x+7+s*.3,114+s,14],[x+s*.3,114+s,14]],C([CREAM,PINK,'#7DBFAE',BRASS][i],.95))}});
 if(v==4)idle(26,128,{k:'lady',c:'#F08FB0',hair:3,hat:'sun',m:1,front:1},t=>({arm:.8+Math.sin(t*3)*.3}));
 if(v==5)add('pup',[100,130,110,136],18,0,t=>{const[a,b]=iso(105+Math.sin(t*.8)*9,133);g.save();g.translate(a,b);dog(t*1.4,Math.cos(t*.8)>0?1:-1,1);g.restore()},{wx:20})}
/* ground the council is keeping for something grand */
let SIGN={};for(const[k,a,b]of[['saucer','OBSERVATION','TOWER'],['rocket','MUNICIPAL','ROCKETPORT'],['atom','ATOMIC','PAVILION']]){tpl('R.'+k,0,150,160,20,{quiet:1});add('rl'+k,[2,2,160,148],1,()=>{lawn(2,2,160,148,'#A9CDA6');lawn(30,60,130,120,'#CDBE98');line3([[30,60],[130,60],[130,120],[30,120],[30,60]],C(CREAM,1),1.2)},0,{flat:1});
 add('board'+k,[34,122,126,128],72,()=>{for(const x of[44,116])pole(x,125,0,30,INK,3);onL(128,()=>{R(32,-66,96,40,C(INK,LY),2);R(34,-64,92,36,C(CREAM,LY+.2),1);R(34,-64,92,11,C(ORNG,LY+.14));txt('FUTURE SITE OF',80,-58.2,6.8,C(CREAM,1),{sp:.8});txt(a,80,-46.6,9.4,C(T0,1),{sp:.6});txt(b,80,-35.6,9.4,C(T0,1),{sp:.6})})});
 for(const[x,y]of[[36,66],[124,66],[80,90]])add('stake'+x,[x-2,y-2,x+2,y+2],20,()=>{pole(x,y,0,16,'#B9773F',1.8);const p=iso(x,y,16);poly([p,[p[0]+9,p[1]+2.4],[p[0],p[1]+5.4]],C(RUST,1))});idle(60,104,{k:'work',c:CREAM,c2:'#3E6F8E',hat:'cap',hc:ORNG,m:1,front:1,carry:'case'});idle(146,140,{...FO[8],m:-1,front:1});plant(14,24,0);plant(148,28,4);plant(12,136,1)}
