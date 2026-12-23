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
