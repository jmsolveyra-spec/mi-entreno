const CACHE='mi-entreno-v10';
const FILES=["./", "index.html", "manifest.webmanifest", "datos-iniciales.json", "alimentos.json", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-square.svg", "icons/logo.svg", "img/e0.jpg", "img/e1.jpg", "img/e10.jpg", "img/e11.jpg", "img/e12.jpg", "img/e13.jpg", "img/e14.jpg", "img/e15.jpg", "img/e16.jpg", "img/e17.jpg", "img/e18.jpg", "img/e19.jpg", "img/e2.jpg", "img/e20.jpg", "img/e21.jpg", "img/e22.jpg", "img/e23.jpg", "img/e3.jpg", "img/e4.jpg", "img/e5.jpg", "img/e6.jpg", "img/e7.jpg", "img/e8.jpg", "img/e9.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));return}
 if(u.host.endsWith('fonts.googleapis.com')||u.host.endsWith('fonts.gstatic.com')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return n})))}
});
