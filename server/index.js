// The only server part of Hello Moss: it keeps one locked box per family, so that several devices can share the progress.
// What is in a box is encrypted on the device. The family code never comes here, only an address worked out from it, and even that is hashed once more.
import { DurableObject } from 'cloudflare:workers';
const MAX = 600000, KEEP = 400 * 864e5, WEEK = 7 * 864e5;
const say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });

export class Family extends DurableObject {
  // every use moves the day on which a forgotten box is thrown away
  async touch(box) { const now = Date.now(); if (now - (box.t || 0) < WEEK) return false; box.t = now; await this.ctx.storage.setAlarm(now + KEEP); return true; }
  async read(have) { const box = await this.ctx.storage.get('box'); if (!box) return { gone: true }; if (await this.touch(box)) await this.ctx.storage.put('box', box); return box.v === have ? { v: box.v, same: true } : { v: box.v, data: box.data }; }
  // written only on top of the version the device has seen; otherwise the device reads again and merges first
  async write(base, data) { const box = await this.ctx.storage.get('box') || { v: 0 }; if (!box.v && base) return { gone: true }; if (box.v !== base) return { conflict: true, v: box.v }; box.v++; box.data = data; await this.touch(box); await this.ctx.storage.put('box', box); return { v: box.v }; }
  async remove() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); return { gone: true }; }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

async function family(request, env) {
  if (request.method !== 'POST') return say({ error: 'method' }, 405);
  if (!/^application\/json\b/.test(request.headers.get('content-type') || '')) return say({ error: 'type' }, 415);
  if (+request.headers.get('content-length') > MAX) return say({ error: 'size' }, 413);
  if (env.LIMIT && !(await env.LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || '-' })).success) return say({ error: 'slow down' }, 429);
  const text = await request.text(); if (text.length > MAX) return say({ error: 'size' }, 413);
  let q; try { q = JSON.parse(text); } catch { return say({ error: 'json' }, 400); }
  if (!/^[0-9a-f]{64}$/.test(q?.id)) return say({ error: 'id' }, 400);
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(q.id)))].map(b => b.toString(16).padStart(2, '0')).join(''), box = env.FAMILY.get(env.FAMILY.idFromName(hash));
  if (q.do === 'read') return say(await box.read(q.v | 0));
  if (q.do === 'write' && Number.isInteger(q.v) && q.v >= 0 && typeof q.data === 'string' && /^[A-Za-z0-9+/=]{20,}$/.test(q.data)) return say(await box.write(q.v, q.data));
  if (q.do === 'remove') return say(await box.remove());
  return say({ error: 'request' }, 400);
}
export default { async fetch(request, env) { const { pathname } = new URL(request.url); if (pathname === '/api/family') return family(request, env).catch(() => say({ error: 'server' }, 500)); if (pathname.startsWith('/api/')) return say({ error: 'not found' }, 404); return env.ASSETS.fetch(request); } };
