export default async({open,evalJs})=>{for(const seed of process.env.SEEDS.split(',')){await open('gate=1&nointro=1&seed='+seed,50);
console.log(seed,await evalJs(`MUNICITRON_STEP(.05,2);const M=MUNICITRON_ISO.debug(),W=M.W;let hits=0,ped=0,worst=0,done=0,vis=0,n=0,cross=0;const st=new Map,ex=[],px=[],sc=q=>{const D=M.CAR[q.type];return D};
const pts=c=>{const D=sc(c),o=[];for(let u=-D.L/2+4;u<=D.L/2-4;u+=12)for(const v of[-D.W/2+3,D.W/2-3])o.push([c.x+Math.cos(c.a)*u-Math.sin(c.a)*v,c.y+Math.sin(c.a)*u+Math.cos(c.a)*v]);return o};
const inside=(p,c,m)=>{const D=sc(c),dx=p[0]-c.x,dy=p[1]-c.y,u=dx*Math.cos(c.a)+dy*Math.sin(c.a),v=-dx*Math.sin(c.a)+dy*Math.cos(c.a);return Math.abs(u)<D.L/2+m&&Math.abs(v)<D.W/2+m};
for(let i=0;i<${process.env.MIN||20}*60*10;i++){M.step(.1);const L=W.cars.filter(c=>!c.hide);n++;if(i%2==0){for(const c of L){const sx=(c.x-c.y)*.866-W.cx,sy=(c.x+c.y)/2-W.top;if(Math.abs(sx)<1100&&sy>30&&sy<560)vis++}
 for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)if(Math.hypot(L[a].x-L[b].x,L[a].y-L[b].y)<150&&pts(L[a]).some(p=>inside(p,L[b],-3))){hits++;if(ex.length<4)ex.push([i,L[a].type,L[a].x|0,L[a].y|0,L[a].a.toFixed(1),L[b].type,L[b].x|0,L[b].y|0,L[b].a.toFixed(1)].join(' '))}
 for(const q of W.walkers){if(q.cross==2&&q.go)cross++;for(const c of L)if(q.x+q.y>W.v0+80&&inside([q.x,q.y],c,1)){ped++;if(px.length<3)px.push([i,'walker',q.x|0,q.y|0,'cross',q.cross,'go',q.go,'dir',q.dx,q.dy,'car',c.type,c.x|0,c.y|0,c.a.toFixed(1),c.v|0,'junction',q.t.x,q.t.y,q.t.sig].join(' '))}}}
 for(const c of W.cars){if(c.hide){st.set(c.id,0);continue}const v=c.v<2?(st.get(c.id)||0)+.1:0;st.set(c.id,v);if(v>worst)worst=v}}
return JSON.stringify({hits,ped,worst:+worst.toFixed(1),carsInView:+(vis/(n/2)).toFixed(1),of:W.fleet,cross,ex,px})`))}}
