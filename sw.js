// Subir el numero de version cada vez que cambie algun archivo.
const C='anotador-5';
const F=['./','ver.html','palabras.js','red.js','manifest.webmanifest','icono-192.png','icono-512.png'];
const W=['a', 'b', 'c', 'd', 'e', 'enie', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'].map(l=>'palabras/'+l+'.txt');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll([...F,...W].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('anotador-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;
  const own=q.url.startsWith(self.location.origin),font=/fonts\.(googleapis|gstatic)\.com/.test(q.url);
  if(!own&&!font)return;
  e.respondWith(caches.match(q.mode==='navigate'?(new URL(q.url).pathname.endsWith('/ver.html')?'ver.html':'./'):q).then(h=>h||fetch(q).then(r=>{if(font){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r})));
});
