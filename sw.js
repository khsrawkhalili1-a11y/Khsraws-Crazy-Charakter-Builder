const CACHE = 'kccb-1.0.137-footerfix';
const BASE = self.registration.scope;
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install', e => {e.waitUntil((async()=>{const c=await caches.open(CACHE); await c.addAll(ASSETS.map(p=>new Request(new URL(p,BASE),{cache:'reload'}))); await self.skipWaiting();})());});
self.addEventListener('activate', e => {e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('kccb-') && k!==CACHE) await caches.delete(k); await self.clients.claim();})());});
self.addEventListener('fetch', e => {const r=e.request; if(r.method!=='GET'||!r.url.startsWith(BASE))return; if(r.mode==='navigate'){e.respondWith((async()=>{try{const res=await fetch(r,{cache:'no-store'}); if(res.ok)return res; throw Error('HTTP '+res.status);}catch{const c=await caches.open(CACHE);return (await c.match(new URL('index.html',BASE)))||Response.error();}})());}else{e.respondWith((async()=>{try{return await fetch(r);}catch{return (await (await caches.open(CACHE)).match(r))||Response.error();}})());}});
