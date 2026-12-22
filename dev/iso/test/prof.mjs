export default async({open,evalJs,send})=>{const ps=(process.env.PORTS||'8458').split(',');for(const port of ps){process.env.PORT=port;await open('seed=2&nointro=1',4000);
const run=async(i)=>evalJs(`fire('time',{index:${i}});const f=[];let l=performance.now();await new Promise(r=>{const s=k=>{f.push([k-l|0,f.length]);l=k;f.length<150?requestAnimationFrame(s):r()};requestAnimationFrame(s)});f.sort((a,b)=>b[0]-a[0]);return f.slice(0,5).map(v=>v.join('@')).join(' ')`);
console.log(port,'dusk',await run(5));await send('Profiler.enable');await send('Profiler.setSamplingInterval',{interval:500});await send('Profiler.start');console.log(port,'night',await run(7));
const {profile:p}=await send('Profiler.stop');const by=new Map,N=new Map(p.nodes.map(n=>[n.id,n]));for(let i=0;i<p.samples.length;i++){const n=N.get(p.samples[i]),k=n.callFrame.functionName+' '+n.callFrame.url.split('/').pop()+':'+n.callFrame.lineNumber;by.set(k,(by.get(k)||0)+p.timeDeltas[i]/1000)}
console.log([...by].sort((a,b)=>b[1]-a[1]).slice(0,14).map(([k,v])=>v.toFixed(0)+'ms '+k).join('\n'));
console.log(port,'back to noon',await run(3),'| night again',await run(7))}}
