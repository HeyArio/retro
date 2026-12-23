// usage: node rig.mjs job.mjs   — job exports default async ({open, evalJs, strip, shot, errors})
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { createServer } from 'node:net';
const here = import.meta.dirname; mkdirSync(path.join(here, 'out'), { recursive: true });
const port = await new Promise(r => { const s = createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => r(p)); }); });
const chrome = spawn(process.env.CHROME || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome'), [
  ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
  '--headless=new', '--remote-debugging-port=' + port, '--no-first-run', '--mute-audio',
  '--user-data-dir=' + path.join(here, 'prof' + port), '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const wait = new Map(); export const errors = [];
for (let i = 0; i < 60; i++) {
  try {
    const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    ws = new WebSocket(l.find(t => t.type === 'page').webSocketDebuggerUrl); break;
  } catch { await sleep(200); }
}
await new Promise(r => ws.onopen = r); globalThis.__ws = ws;
ws.onmessage = m => {
  const d = JSON.parse(m.data);
  if (d.id) { const w = wait.get(d.id); wait.delete(d.id); d.error ? w[1](new Error(JSON.stringify(d.error))) : w[0](d.result); }
  else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
};
const send = (method, params = {}) => new Promise((a, b) => { const n = ++id; wait.set(n, [a, b]); ws.send(JSON.stringify({ id: n, method, params })); });
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
// gate rAF so strips are stepped by hand
await send('Page.addScriptToEvaluateOnNewDocument', { source: `
  window.__gate = /[?&]gate=1/.test(location.search); window.__held = [];
  const _r = window.requestAnimationFrame.bind(window);
  window.__raf = _r;
  window.requestAnimationFrame = f => window.__gate ? (window.__held.push(f), 0) : _r(f);
  window.__tick = t => { const h = window.__held; window.__held = []; h.forEach(f => f(t)); };
  window.fire = (n, d) => document.dispatchEvent(new CustomEvent('municitron:' + n, { detail: d }));
  window.__strip = (o) => { // o: {n, every, dt, crop:[x,y,w,h] in 1600-space, cols, w}
    const c = document.getElementById('sim-canvas'); const k = c.width / 1600;
    const [x, y, w, h] = o.crop; const cw = o.w, ch = Math.round(cw * h / w); const rows = Math.ceil(o.n / o.cols);
    const s = document.createElement('canvas'); s.width = o.cols * (cw + 4); s.height = rows * (ch + 4); const g = s.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, s.width, s.height);
    for (let i = 0; i < o.n; i++) {
      if (i || o.pre) MUNICITRON_STEP(o.dt || 1/60, o.every);
      g.drawImage(c, x*k, y*k, w*k, h*k, (i % o.cols) * (cw + 4), Math.floor(i / o.cols) * (ch + 4), cw, ch);
    }
    return s.toDataURL('image/jpeg', 0.9);
  };` });
const evalJs = async (expression) => {
  const r = await send('Runtime.evaluate', { expression: `(async()=>{${expression}})()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
await send('Network.enable'); await send('Network.setBlockedURLs', { urls: ['*fonts.googleapis.com*', '*fonts.gstatic.com*'] });
const open = async (q, ms = 150) => {
  await evalJs('window.__stale = 1');
  await send('Page.navigate', { url: 'http://127.0.0.1:' + (process.env.PORT || 8458) + '/?' + q });
  for (let i = 0; i < 80; i++) {
    await sleep(100);
    try { if (await evalJs('return !window.__stale && typeof MUNICITRON_STEP === "function" && document.readyState !== "loading"')) return sleep(ms); } catch {}
    if (errors.length) break;
  }
  console.log('page never became ready');
};
const save = (name, b64) => { mkdirSync(path.join(here, 'out'), { recursive: true }); const f = path.join(here, 'out', name); writeFileSync(f, Buffer.from(b64, 'base64')); return f; };
const strip = async (name, o) => save(name, (await evalJs(`return __strip(${JSON.stringify(o)})`)).split(',')[1]);
const shot = async (name) => save(name, (await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 })).data);
try { await (await import(pathToFileURL(path.resolve(process.argv[2])).href)).default({ open, evalJs, strip, shot, send, sleep, errors }); }
catch (e) { console.log('JOB FAILED', e.message); }
if (errors.length) console.log('PAGE ERRORS', [...new Set(errors)].slice(0, 6));
ws.close(); chrome.kill(); await sleep(200); process.exit(0);
