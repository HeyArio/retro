export default async({open,evalJs,send,sleep})=>{const fs=await import('node:fs');await open('gate=1&nointro=1&seed=1'+(process.env.Q||''),100);
const lum=`(()=>{const c=document.getElementById('sim-canvas'),t=document.createElement('canvas');t.width=80;t.height=28;const x=t.getContext('2d',{willReadFrequently:true});x.drawImage(c,0,0,80,28);const d=x.getImageData(0,0,80,28).data;let a=[];for(let i=0;i<d.length;i+=4)a.push(d[i],d[i+1],d[i+2]);return a})()`;
await evalJs(`for(let i=0;i<30;i++)MUNICITRON_STEP(.05,1);window.__a=${lum}`);
// wipe every stored painting exactly as a reset does, then announce it
await evalJs(`const P=HTMLCanvasElement.prototype;const M=MUNICITRON_ISO.debug();for(const s of M.SPR.values())for(const k in s.c){const c=s.c[k];c.getContext('2d').setTransform(1,0,0,1,0,0);c.getContext('2d').clearRect(0,0,c.width,c.height)}for(const o of M.W.cars.concat(M.W.walkers))if(o.st){o.st.c.width=o.st.c.width}`);
const d=async()=>evalJs(`MUNICITRON_STEP(.001,1);const b=${lum};let s=0;b.forEach((v,i)=>s+=Math.abs(v-__a[i]));return (s/b.length).toFixed(1)`);
console.log('difference after the wipe',await d());await evalJs(`document.getElementById('sim-canvas').dispatchEvent(new Event('contextrestored'))`);await d();console.log('after recovery',await d());}
