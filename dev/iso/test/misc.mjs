export default async({open,evalJs,send,sleep,shot,errors})=>{
await open('seed=2&nointro=1',2500);
console.log('dial turn frames',await evalJs(`const run=async(js,n=150)=>{js();const f=[];let l=performance.now();await new Promise(r=>{const s=k=>{f.push(k-l);l=k;f.length<n?requestAnimationFrame(s):r()};requestAnimationFrame(s)});f.sort((a,b)=>b-a);return f.slice(0,4).map(v=>v|0).join('/')};return JSON.stringify({dusk:await run(()=>fire('time',{index:5})),night:await run(()=>fire('time',{index:7})),snow:await run(()=>fire('weather',{index:2})),clear:await run(()=>fire('weather',{index:0})),coin:await run(()=>fire('coin',{}))})`));
// live era switching through the page's own picker
console.log('eras',await evalJs(`const sel=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.value=='steampunk'));if(!sel)return 'no picker';const out=[];for(const v of['steampunk','atompunk','orbital','atompunk']){sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,1500));out.push(MUNICITRON_CITY.style)}return out.join()`));await shot('m_back.jpg');
await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await open('seed=2',1500);
console.log('reduced motion: moving pixels',await evalJs(`const c=document.getElementById('sim-canvas'),t=document.createElement('canvas');t.width=c.width;t.height=c.height;const x=t.getContext('2d',{willReadFrequently:true});const g=()=>{x.drawImage(c,0,0);return x.getImageData(0,0,t.width,t.height).data.slice()};const a=g();await new Promise(r=>setTimeout(r,1500));const b=g();let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])>12)n++;return (n/(a.length/4)*100).toFixed(2)+'%'`));await shot('m_still.jpg');
await send('Emulation.setEmulatedMedia',{features:[]});
// the new file missing: the old view must carry on
await send('Network.setBlockedURLs',{urls:['*isocity.js*','*fonts.g*']});await open('seed=2&nointro=1',1500);await shot('m_missing.jpg');console.log('without the file',await evalJs(`return typeof MUNICITRON_ISO+' '+typeof MUNICITRON_STEP`));
await send('Network.setBlockedURLs',{urls:['*fonts.g*']});}
