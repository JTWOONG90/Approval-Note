/* Stable worker: app releases are selected manually from the Settings screen.
   Keep this worker unchanged for ordinary version upgrades. */
const SCOPE=self.registration.scope;
const PREFIX='approval-note:'+SCOPE;
const META=PREFIX+':meta';
const POINTER=new URL('__approval_current__',SCOPE).href;
const SHELL=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','version.json'];
const url=f=>new URL(f,SCOPE).href;
const valid=v=>typeof v==='string'&&/^\d+\.\d+\.\d+$/.test(v);
async function activeVersion(){
 const c=await caches.open(META),r=await c.match(POINTER);
 return r?await r.text():null;
}
async function latest(){
 const r=await fetch(url('version.json')+'?t='+Date.now(),{cache:'no-store'});
 if(!r.ok)throw Error('버전 파일을 불러올 수 없습니다.');
 const data=await r.json();
 if(!valid(data.version))throw Error('버전 정보가 올바르지 않습니다.');
 return data.version;
}
async function stage(version){
 if(!valid(version))throw Error('잘못된 버전입니다.');
 const cacheName=PREFIX+':app:'+version;
 const current=await activeVersion();
 if(current===version)return;
 const cache=await caches.open(cacheName);
 try{
  for(const f of SHELL){
   const r=await fetch(url(f)+'?release='+encodeURIComponent(version)+'&t='+Date.now(),{cache:'no-store'});
   if(!r.ok)throw Error(f+' 다운로드 실패');
   if(f==='index.html'&&!(await r.clone().text()).includes('name="approval-version" content="'+version+'"'))throw Error('배포가 진행 중입니다. 잠시 후 확인하세요.');
   if(f==='version.json'&&(await r.clone().json()).version!==version)throw Error('버전 파일이 일치하지 않습니다.');
   await cache.put(url(f),r);
  }
  const meta=await caches.open(META);
  await meta.put(POINTER,new Response(version));
 }catch(e){await caches.delete(cacheName);throw e;}
 // Only delete other releases after the new release is committed.
 for(const key of await caches.keys())if(key.startsWith(PREFIX+':app:')&&key!==cacheName)await caches.delete(key);
}
let updateTask=null;
self.addEventListener('install',e=>e.waitUntil((async()=>{if(!await activeVersion())await stage(await latest());await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==new URL(SCOPE).origin||!u.href.startsWith(SCOPE))return;
 if(e.request.mode==='navigate'||SHELL.includes(u.pathname.slice(new URL(SCOPE).pathname.length))){
  e.respondWith((async()=>{
   const v=await activeVersion(),c=v?await caches.open(PREFIX+':app:'+v):null;
   const key=e.request.mode==='navigate'?url('index.html'):u.origin+u.pathname;
   const cached=c&&await c.match(key);
   return cached||fetch(e.request);
  })());
 }
});
self.addEventListener('message',e=>{
 const p=e.ports[0];if(!p)return;
 e.waitUntil((async()=>{
  try{
   if(e.data.type==='CHECK_UPDATE'){p.postMessage({ok:true,version:await latest()});return;}
   if(e.data.type==='APPLY_UPDATE'){
    if(updateTask)throw Error('이미 업데이트 중입니다.');
    const v=await latest();if(v!==e.data.version)throw Error('새 버전을 다시 확인하세요.');
    updateTask=stage(v);
    try{await updateTask}finally{updateTask=null}
    p.postMessage({ok:true,version:v});return;
   }
   throw Error('지원하지 않는 요청입니다.');
  }catch(err){p.postMessage({ok:false,error:err.message})}
 })());
});
