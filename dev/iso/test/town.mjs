export default async({open,evalJs,send,shot,errors,sleep})=>{const st=`return JSON.stringify({name:MUNICITRON_CITY.name,pop:MUNICITRON_CITY.population,iso:MUNICITRON_ISO.debug().W.insts.length,h:!!MUNICITRON_CITY.harbor})`;
await open('town=Lisbon&nointro=1',9000);console.log('live',await evalJs(st));await shot('t_live.jpg');
await send('Network.setBlockedURLs',{urls:['*fonts.g*','*open-meteo*']});await evalJs('localStorage.clear()');await open('town=Oslo&nointro=1',5000);console.log('no network',await evalJs(st),'errors',errors.length)}
