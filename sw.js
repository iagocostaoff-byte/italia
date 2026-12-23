// Site sem sinal: guarda tudo na primeira visita. Com sinal, busca a versão nova; sem sinal ou lento (3 s), usa a guardada.
// Arquivo novo no site? Inclua em ARQUIVOS e mude a versão.
const V='italia-1';
const ARQUIVOS=["./", "index.html", "dados.js", "temas.js", "app.js", "manifest.webmanifest", "icone.png", "fotos/ams.jpg", "fotos/aosta.jpg", "fotos/bell.jpg", "fotos/ber.jpg", "fotos/como.jpg", "fotos/duomo.jpg", "fotos/egi.jpg", "fotos/gal.jpg", "fotos/lug.jpg", "fotos/mole.jpg", "fotos/pila.jpg", "fotos/reale.jpg", "fotos/sky.jpg", "fotos/var.jpg", "fotos/ver.jpg", "fotos/zer.jpg", "fontes/bodoni-moda.woff2", "fontes/figtree.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('italia-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V),g=await c.match(e.request,{ignoreSearch:true});
  if(g&&/\.(jpg|woff2|png)$/.test(u.pathname))return g;
  const rede=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
  if(!g)return rede;
  rede.catch(()=>{});
  return Promise.race([rede.catch(()=>g),new Promise(r=>setTimeout(()=>r(g),3000))]);
 })());
});
