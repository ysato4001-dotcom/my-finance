const CACHE='myfinance-shell-v014';
const SHELL=['./','./index.html','./config.js','./manifest.json','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('myfinance-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);
 if(!SHELL.some(p=>new URL(p,scope).pathname===u.pathname)&&r.mode!=='navigate')return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)await c.put(r,response.clone());return response}catch{const saved=await c.match(r,{ignoreSearch:true});if(saved)return saved;if(r.mode==='navigate')return await c.match(new URL('./index.html',scope).href);return Response.error()}})());
});
