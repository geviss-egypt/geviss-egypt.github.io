const C='geviss-v94';
const A=['./','index.html','manifest.json?v=20261214','logo.png','icon-180.png?v=20261214','icon-192.png?v=20261214','icon-512.png?v=20261214',
'icon-192-maskable.png?v=20261214','icon-512-maskable.png?v=20261214',
'fonts/cairo-arabic-400-normal.woff2','fonts/cairo-arabic-700-normal.woff2','fonts/cairo-arabic-800-normal.woff2',
'fonts/cairo-latin-400-normal.woff2','fonts/cairo-latin-700-normal.woff2','fonts/cairo-latin-800-normal.woff2',
'img/akh.png','img/akk.png','img/ckk.png','img/cyl.png','img/double.png','img/hm90.png','img/isk.png',
'img/isp202.png','img/ispm.png','img/ispsur.png','img/ispz.png','img/kdh.png','img/kik.png',
'img/kk360.png','img/knm.png','img/kpt.png','img/ksm.png','img/mks.png','img/pdp.png','img/pme.png',
'img/pmebeige.png','img/single.png','img/sks.png','img/sm606.png','img/srg_long.png','img/srg_short.png',
'img/tmp.png','img/vmk.png','img/wc25.png','img/wc35.png','img/geviss-web-logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:'no-cache'}))))));});
self.addEventListener('message',e=>{var d=e.data;if(d==='SKIP_WAITING'||(d&&d.type==='SKIP_WAITING'))self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>{try{self.clients.claim();}catch(e){}}));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin===location.origin && !url.pathname.startsWith('/admin') && (e.request.mode==='navigate' || url.pathname.endsWith('index.html') || url.pathname.endsWith('/'))){
  e.respondWith(fetch(e.request,{cache:'reload'}).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put('./',cp));return n;}).catch(()=>caches.match('./')));
  return;
 }
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(url.origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));}return n;}).catch(()=>new Response('',{status:504,statusText:'Offline'}))));
});