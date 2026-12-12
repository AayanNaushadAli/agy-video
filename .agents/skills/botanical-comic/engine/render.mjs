// Usage:
//   node render.mjs stills 0.5,5.0,12.0 stills_dir
//   node render.mjs video silent.mp4 30
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const KIT_DIR = [path.resolve(ROOT, '..', '..', '.agents', 'kit'), path.resolve(ROOT, '..', '..', '..', '.agents', 'kit'), path.resolve(ROOT, '..', '..', '..', '..', '.agents', 'kit')].find(p => fs.existsSync(p)) || path.resolve(ROOT, '..', '..', '.agents', 'kit');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function resolveAsset(reqPath) {
  const clean = decodeURIComponent(reqPath.split('?')[0]);
  if (clean.startsWith('/fonts/')) {
    const p1 = path.join(ROOT, clean);
    if (fs.existsSync(p1)) return p1;
    return path.join(KIT_DIR, 'fonts', clean.slice('/fonts/'.length));
  }
  return path.join(ROOT, clean);
}

const server = http.createServer((req, res) => {
  const p = resolveAsset(req.url || '/');
  fs.readFile(p, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(0);

const port = server.address().port;
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('console', m => { if (m.type() === 'error') console.log('[page-err]', m.text()); });
page.on('pageerror', e => console.log('[pageerror]', e.message));

await page.goto(`http://localhost:${port}/index.html?render=1`);
await page.waitForFunction(() => window.renderAt && window.ready);
await page.evaluate(() => window.ready);

const shot = (type = 'png') => page.screenshot({
  clip: { x: 0, y: 0, width: 1080, height: 1920 },
  type,
  ...(type === 'jpeg' ? { quality: 96 } : {}),
});
const [mode, arg1, arg2] = process.argv.slice(2);

if (mode === 'stills') {
  const outDir = arg2 || 'stills';
  fs.mkdirSync(outDir, { recursive: true });
  for (const t of arg1.split(',').map(Number)) {
    const t0 = Date.now();
    await page.evaluate(t => window.renderAt(t), t);
    fs.writeFileSync(path.join(outDir, `t_${t.toFixed(2)}.png`), await shot('png'));
    console.log('still', t, Date.now() - t0, 'ms');
  }
} else {
  const outFile = arg1 || 'silent.mp4';
  const tmpFile = outFile.replace(/\.mp4$/i, '.tmp.mp4');
  const fps = Number(arg2 || 30);
  const dur = await page.evaluate(() => window.DURATION);
  const total = Math.ceil(dur * fps);
  const ff = spawn('ffmpeg', [
    '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps),
    '-c:v', 'mjpeg', '-i', '-',
    '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1',
    '-preset', 'fast', '-crf', '17', '-pix_fmt', 'yuv420p', '-color_range', 'tv',
    '-movflags', '+faststart', tmpFile,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  const tStart = Date.now();
  for (let n = 0; n < total; n++) {
    await page.evaluate(t => window.renderAt(t), n / fps);
    const buf = await shot('jpeg');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (n % 30 === 0) {
      console.log(`frame ${n}/${total} ${((Date.now() - tStart) / (n + 1)).toFixed(0)} ms/frame`);
    }
  }
  ff.stdin.end();
  const code = await new Promise(r => ff.on('close', r));
  if (code !== 0) {
    throw new Error(`ffmpeg exited with code ${code}`);
  }
  if (fs.existsSync(outFile)) fs.unlinkSync(outFile);
  fs.renameSync(tmpFile, outFile);
  console.log(`DONE: ${outFile} (${total} frames in ${((Date.now() - tStart) / 1000).toFixed(1)}s)`);
}

await browser.close();
server.close();
