/* MR service worker: يفتح التطبيق بدون إنترنت. بيانات Supabase ما تُخزَّن هنا أبدًا */
const V='mr-v2',SHELL=['./','./index.html','./style.css?v=1','./core.js?v=1','./novels.js?v=1','./comics.js?v=1','./admin.js?v=1','./boot.js?v=1'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.hostname.endsWith('.supabase.co')&&!u.pathname.includes('/storage/v1/object/public/'))return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put('./index.html',cp))}return x}).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./'))));
    return}
  if(u.origin===location.origin&&/\.(js|css)$/.test(u.pathname)){
    e.respondWith(fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x}).catch(()=>caches.match(r)));
    return}
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r);
    const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x}).catch(()=>hit);
    return hit||net}))});
