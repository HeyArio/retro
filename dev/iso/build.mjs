import{readFileSync as r,writeFileSync as w}from'node:fs';
const here=import.meta.dirname,P=here+'/../../js/isocity.js';
const head=`/* ====================================================================
   MUNICITRON — THE ISOMETRIC CITY OF 1958
   The Atomic Age seen from above, in flat colour: three tones to a wall,
   no gradients, one light. js/city.js still runs the simulation (growth,
   census, weather, calendar, events); this file only draws what that says,
   as a town laid out from the same seed. The other ages keep the
   side-on view in js/city.js.
   Order below: toolkit, people and vehicles, buildings, plots, landmarks,
   town plan, traffic, painting, ground, frame.
   ==================================================================== */
(function () {
'use strict';
`;
w(P,head+['kit2','town','furn2','plots','more','engine1','engine2','engine3','engine4'].map(f=>r(here+'/parts/'+f+'.js','utf8').trimEnd()).join('\n\n')+'\n})();\n');
