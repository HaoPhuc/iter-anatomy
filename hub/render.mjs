#!/usr/bin/env node
// render.mjs: transparent renders of this page for the Fusion Anatomy Hub. It serves the page itself, makes the
// background transparent in memory (no file is changed), takes screenshots in headless Chrome and crops them.
//   node hub/render.mjs [cutaway] [exploded] [divertor]     no name = all three
// Needs Node 22+, Chrome (CHROME_PATH) and Python with Pillow (PYTHON).
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HUB = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.dirname(HUB);
const VIEWS = {
  cutaway: { js: "A.setMode('cut'); A.setPlasma(true); A.homeView();", hero: true },
  exploded: { js: "A.setMode('explode'); A.setSpread(1.35); A.homeView();" },
  divertor: { js: "A.setMode('cut'); A.homeView(); A.inspect('divertor', A.piecesOf.get('divertor')[0]); A.setApart(true); A.setGhost(false);" },
};
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(VIEWS);
for (const n of names) if (!VIEWS[n]) { console.error(`unknown view ${n}`); process.exit(2); }

const SWAPS = [
  ['antialias: false, preserveDrawingBuffer: true', 'antialias: false, alpha: true, preserveDrawingBuffer: true'],
  [/function insets\(\) \{[\s\S]*?\r?\n\}/, 'function insets() { return { l: 0, r: 0, t: 0, b: 0 }; }'],
  ['renderer.setRenderTarget(null); renderer.render(postScene, postCam);', 'renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(postScene, postCam);'],
  ['vec3 bg = backgroundAt(px);', 'vec3 bg = vec3(0.0);'],
  ['backgroundAt(px) * (1.0 - col.a) + col.rgb', 'col.rgb'],
  ['gl_FragColor = vec4(mix(c, selLine, line * 0.9), 1.0);', 'gl_FragColor = vec4(mix(c, selLine, line * 0.9), d0 > uRange - 0.1 * uScale || gas ? clamp(col.a, 0.0, 1.0) : 1.0);'],
];
const page = SWAPS.reduce((s, [from, to]) => {
  const out = s.replace(from, to);
  if (out === s) throw new Error(`index.html changed: no match for ${from}`);
  return out;
}, fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'));

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const srv = http.createServer((q, r) => {
  const rel = decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html', file = path.join(ROOT, rel);
  if (rel === 'index.html') { r.writeHead(200, { 'content-type': TYPES['.html'] }); return r.end(page); }
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); r.end(fs.readFileSync(file));
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'iter-hub-'));
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${path.join(tmp, 'profile')}`, '--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank'], { stdio: 'ignore' });
let ws;
try {
  let url;
  for (let i = 0; i < 120 && !url; i++) {
    await sleep(250);
    try { const [port] = fs.readFileSync(path.join(tmp, 'profile', 'DevToolsActivePort'), 'utf8').split('\n'); url = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch { /* starting */ }
  }
  if (!url) throw new Error('Chrome did not start');
  ws = new WebSocket(url); await new Promise((r) => ws.addEventListener('open', r));
  let id = 0; const wait = new Map();
  ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); wait.get(d.id)?.(d); wait.delete(d.id); });
  const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (js) => {
    const r = (await send('Runtime.evaluate', { expression: `(async () => { const A = window.__app; ${js} })()`, awaitPromise: true, returnByValue: true })).result;
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 400));
    return r.result.value;
  };
  const until = async (js) => { for (let i = 0; i < 200; i++) { if (await run(js)) return; await sleep(150); } throw new Error(`timed out: ${js}`); };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  for (const n of names) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 960, deviceScaleFactor: VIEWS[n].hero ? 2.5 : 1.5, mobile: false });
    await send('Page.navigate', { url: `http://127.0.0.1:${srv.address().port}/index.html?${n}` });
    await until('return !!(A && A.ready());');
    await run(`document.head.insertAdjacentHTML('beforeend', '<style>html,body,.app,#card,#stage,#canvas{background:transparent!important;border:0!important}body>*:not(.app),.app>*:not(#card),#card>*:not(#stage),#stage>*:not(#canvas){display:none!important}.app,#card,#stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;display:block!important;margin:0!important;padding:0!important}#canvas{width:100vw!important;height:100vh!important;display:block!important}</style>'); A.setTheme('lab'); window.dispatchEvent(new Event('resize'));`);
    await sleep(400); await run(VIEWS[n].js); await sleep(400); await until('return A.still();'); await sleep(400);
    fs.writeFileSync(path.join(tmp, `${n}.png`), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
  }
} finally { ws?.close(); chrome.kill(); srv.close(); }

execFileSync(process.env.PYTHON || 'python', ['-c', `
import sys, os
from PIL import Image
tmp, out = sys.argv[1:3]
for a in sys.argv[3:]:
    name, hero = a.split(':')
    im = Image.open(os.path.join(tmp, name + '.png')).convert('RGBA')
    assert im.getpixel((0, 0))[3] == 0, name + ': the background is not transparent'
    im = im.crop(im.getbbox()); w, h = im.size
    if hero == '1':
        assert w >= 1800, 'the cutaway is only %d px wide' % w
        for size, tail in ((1800, ''), (900, '-900'), (240, '-240')):
            f = os.path.join(out, 'hero-iter-' + name + tail + '.webp')
            im.resize((size, round(h * size / w)), Image.LANCZOS).save(f, 'WEBP', quality=86, method=6); print(os.path.basename(f), size, os.path.getsize(f))
    k = 980 / max(w, h); im = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
    c = Image.new('RGBA', (1100, 1100), (0, 0, 0, 0)); c.paste(im, ((1100 - im.width) // 2, (1100 - im.height) // 2))
    f = os.path.join(out, 'iter-' + name + '.webp'); c.save(f, 'WEBP', quality=90, method=6); print(os.path.basename(f), 1100, os.path.getsize(f))
`, tmp, HUB, ...names.map((n) => `${n}:${VIEWS[n].hero ? 1 : 0}`)], { stdio: 'inherit' });
for (let i = 0; i < 20; i++) { try { fs.rmSync(tmp, { recursive: true, force: true }); break; } catch { await sleep(250); } }
