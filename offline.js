const prefix = 'puzzle-pond-'
const version = prefix + '17f9a630b72d1c01'
const base = self.registration.scope
const assets = ['index.html','app.webmanifest','icon-180.png','icon-192.png','icon-512.png']
const urls = assets.map(name => new URL(name,base).href)
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache = await caches.open(version)
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
  await self.skipWaiting()
 })())
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const key of await caches.keys()){
   if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
  }
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 url.search=''
 // Every scene is a query on the same self-contained game document.
 const key=url.href===base?urls[0]:url.href
 if(!urls.includes(key))return
 event.respondWith(caches.open(version).then(async cache=>
  (await cache.match(key))||fetch(event.request)))
})
