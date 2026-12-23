/* node dev/iso/build.mjs — joins parts/ into js/isocity.js and ages/ into js/iso/ */
import{readFileSync as r,writeFileSync as w,readdirSync as ls,mkdirSync}from'node:fs';
const here=import.meta.dirname,js=here+'/../../js/';
const head=`/* ====================================================================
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
`;
const parts=['kit2','wardrobe','workshop','town','furn2','plots','more','arts','engine1','engine2','engine3','outskirts','engine4'].map(f=>r(here+'/parts/'+f+'.js','utf8').trimEnd()).join('\n\n');
/* what an age may use: every plain name the parts declare, minus the palette it brings itself */
const out='TAU,PI,FONT,hx,mx,hash,LS,C,Ct,LX,LY,E,iso,poly,p3,line3,onL,onR,onT,R,Ci,ln,txt,glow,dark,neon,box,edge,parapet,rpts,band,lid,drum,glassCol,SHADE,shadow,spark,F,fill,person,rig,car,robot,dog,CLO,HATS,HOLD,LONG,gable,gableY,hip,spire,dome,round,archP,archW,pointP,pane,panes,bricks,board,cog,horse,walls,sites,parkGround,flatLot,notes,wardrobe,tpl,add,idle,sitter,put,plant,win,grid,awn,door,roofUnit,pole,flag,house,lamp,prop,tree0,lawn,fence,parkedCar,clockHands,puffs,rect3,GR0,hull,upon,BOAT,RZ,beamArt,pylonArt,haltArt,trainArt,signalArt,rim,skin,ledge,wheelArt,cartWheel,facesOf,motor,rider,march,homes,parked,bigWheel,booth,rowsOf,beds,poolArt,ripples,yule,jets'.split(',');
const names=n=>n.join(',').replace(/(.{1,110}),/g,'$1,\n ');
const live='N,OUT,T,SK,HAIR,MUSIC,CHILL,HOUR,REEL,ROCK,TICKER,SEASON,W,S,still'.split(',');
w(js+'isocity.js',head+parts.replace('const API={};',`const API={${names(out)},\n st:{${live.map(n=>`get ${n}(){return ${n}}`).join(',')}}};`)+'\n})();\n');
mkdirSync(js+'iso',{recursive:true});
for(const f of ls(here+'/ages')){if(!f.endsWith('.js'))continue;const id=f.slice(0,-3),src=r(here+'/ages/'+f,'utf8').trimEnd(),note=src.match(/^\/\*[^]*?\*\//)[0],body=src.slice(note.length).trim();
 const used=out.filter(n=>new RegExp('(?<![\\w$.\'])'+n+'(?![\\w$])').test(body));
 w(js+'iso/'+f,`${note}\n/* GENERATED from dev/iso/ages/${f} — edit there, then run node dev/iso/build.mjs */\nMUNICITRON_ISO.kit('${id}',(K,ear)=>{'use strict';let g;ear(c=>{g=c});\nconst{${names(used)}}=K,st=K.st;\n{\n${body}\n}});\n`)}
