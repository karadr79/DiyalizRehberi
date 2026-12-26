const prefix="diyaliz-rehberi-v", version="diyaliz-rehberi-vrelease-8048d5c1f9b35b992bb8";
const shell=["./","app.js","apple-touch-icon.png","atkinson-hyperlegible-mono-latin-400-normal.woff2","atkinson-hyperlegible-mono-latin-600-normal.woff2","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2","atkinson-hyperlegible-next-latin-400-normal.woff2","atkinson-hyperlegible-next-latin-500-normal.woff2","atkinson-hyperlegible-next-latin-700-normal.woff2","atkinson-hyperlegible-next-latin-800-normal.woff2","atkinson-hyperlegible-next-latin-ext-400-normal.woff2","atkinson-hyperlegible-next-latin-ext-500-normal.woff2","atkinson-hyperlegible-next-latin-ext-700-normal.woff2","atkinson-hyperlegible-next-latin-ext-800-normal.woff2","cekirdek.js","disaktar.js","fonts.css","hareket.css","hareket.js","icon-192.png","icon-512.png","icon-maskable-512.png","icon.svg","index.html","manifest.json","ortak.css","ortak.js","yonetmelik.js"];
const integrity={"app.js":"sha256-Ku5jETSZKt5VO9IaFboXne4SFMCjTD0EKI5k9b5OFyA=","apple-touch-icon.png":"sha256-YPb2PzAvDRGtF+gK/ndWaA6KNfEX2RVeWEq2zVxKlro=","atkinson-hyperlegible-mono-latin-400-normal.woff2":"sha256-h7W5TBgCVyn8btTowlIhreN0bchyE5Q/pN5J8fDyZ4c=","atkinson-hyperlegible-mono-latin-600-normal.woff2":"sha256-pSwTlrPMG3x+UtyzntntKusbew/zVyvKB25EGqfZBvY=","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2":"sha256-GWBgj/bxxsRQrbfGzk49BafgXd5hRJufiK4tFN5446E=","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2":"sha256-MMK4mAA/X3XOI5QBNAiwz1sGZ8f/gmsoBo0DjPNnFnU=","atkinson-hyperlegible-next-latin-400-normal.woff2":"sha256-XLJApNmat+b8Ok1ObRHYl4n9/+nIaoOEAA1mLFMoP28=","atkinson-hyperlegible-next-latin-500-normal.woff2":"sha256-9SQ7gPvKvGdWpPZ6KEOlgSFuy4kBmniTNbhckk8FcC4=","atkinson-hyperlegible-next-latin-700-normal.woff2":"sha256-Db4H7XZ5QH252Q90fVyjvRsrt8y8vkHIJGz8bSx7w7w=","atkinson-hyperlegible-next-latin-800-normal.woff2":"sha256-N31sMtgM3Cwle0i04CpkN/8QGcd+ScFg7ejr1kU74GE=","atkinson-hyperlegible-next-latin-ext-400-normal.woff2":"sha256-D55EIYS1iZIROpsmwLhcOAQQpg5fjz3cA8VP6A+Bu+g=","atkinson-hyperlegible-next-latin-ext-500-normal.woff2":"sha256-Czpy50+RUSTHMEjTppcEY8nS8U04d8yx8s0NfjPgxdY=","atkinson-hyperlegible-next-latin-ext-700-normal.woff2":"sha256-rNXQdxZQzt2vor6xctx62kVYH3ZB2wOnD0oTZ3znmdE=","atkinson-hyperlegible-next-latin-ext-800-normal.woff2":"sha256-yI/xsMWki3zUgVeo70fA2KN169SqZuV0rWZVq90lN7w=","cekirdek.js":"sha256-uJ/PO8mLQm088q8IhdrG1PME3FWSSadq7h/uq+L3hu4=","disaktar.js":"sha256-DnulNHlz/IshhWoDD70FFwakRHmbKeabQy9901+d9cg=","fonts.css":"sha256-Tw4rK+y3M1NqlBQy/Ao/eukPCzvUBUUIGsn52r6VIOg=","hareket.css":"sha256-f3S29nH9WnSgCBp4xBTF4W2gOg7qZF0yFBW3/ue/HtU=","hareket.js":"sha256-BIqAy+ylDbipZcGcUDwnotE3H75q5iHOpfaovvzswlg=","icon-192.png":"sha256-8fzMNeKdfSLLQ+sbbJmKvYw4D3QMDsSZqzBar5p2zBE=","icon-512.png":"sha256-V70r6c1YH+QQNMeWGeuMLBXWMQ4KaonD8V25a4e43TQ=","icon-maskable-512.png":"sha256-Ty8Wfthb5izH4LIWZMv/+SR3SMSUTSl2P56B2OhrruM=","icon.svg":"sha256-xcg3dfiufaQjs0aRz33Hpu0e9odXrKo1aO+uGF9z49Y=","index.html":"sha256-RsW0pBROZYzBVgpduY6zSE9TuhL5vG50VlEdfR+xLE4=","manifest.json":"sha256-VQ6jtewqLJgaLiYtPB0QSkRBw45oZ3imwApbq209sGw=","ortak.css":"sha256-NxxspmGHm5wi9PdOi4Qv2yyLcHHcKFTGUmfrx1zTiho=","ortak.js":"sha256-b4Zq20NvYFULaxO1h8Ss/EeolQxF8RvPJd/b44O9BXI=","yonetmelik.js":"sha256-/dFmj6sFGpW2Nq6WyLvnvL/Walg6nMCwbiCZ9GKXZzU="};
// Only this application's declared shell may enter its own cache.
const root = new URL('./', self.location.href);
const allowed = new Set(shell.filter(p=>p!=="./").map(p => new URL(p,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload',redirect:'error',integrity:integrity[new URL(url).pathname.split('/').pop()]})))));
});
self.addEventListener('message',event=>{if(event.data==='skip')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(url.href===root.href)url.href=new URL('index.html',root).href;
  if(!allowed.has(url.href))return;
  const index=new URL('index.html',root).href;
  const nav=req.mode==='navigate'&&(url.href===root.href||url.href===index);
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    // Serve HTML and its dependencies from one installed revision.
    if(nav)return (await cache.match(index))||fetch(req);
    return (await cache.match(url.href))||fetch(req);
  })());
});
