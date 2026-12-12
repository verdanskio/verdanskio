"use strict";
window.startVerdanskFrontend=function(ui){
 const {engine,canvas,status,progress,play,username,bootSplash,finishBootSplash,resumeVerdanskAudio,setBootTime}=ui;
 let entered=false,started=false,legacy=false,packed=null,preloadError=null;
 const abort=new AbortController();
 const intro=document.getElementById("intro"),preloadLabel=document.getElementById("preload-state");
 function fail(error){preloadError=error;abort.abort();bootSplash.style.display="none";intro.classList.remove("hidden");status.textContent="Could not load: "+error.message;document.getElementById("retry").style.display="block";console.error(error);}
 async function waitFor(test,timeout=180000){const end=performance.now()+timeout;while(!test()){if(window.__verdanskBootError)throw Error(window.__verdanskBootError);if(performance.now()>end)throw Error("Menu preparation timed out");await new Promise(r=>setTimeout(r,30));}}
 async function readPack(manifest,base,total,title){
  const output=new Uint8Array(manifest.size);let offset=0;
  for(const part of manifest.parts){
   const response=await fetch(part.file+"?v="+part.sha256,{signal:abort.signal});if(!response.ok)throw Error("Game data HTTP "+response.status);
   const reader=response.body.getReader(),encrypted=!!manifest.encryption,buffer=encrypted?new Uint8Array(part.size):null;let received=0;
   for(;;){const {done,value}=await reader.read();if(done)break;if(received+value.byteLength>part.size)throw Error("Invalid game data size");if(encrypted)buffer.set(value,received);else output.set(value,offset+received);received+=value.byteLength;
    const completed=base+offset+received*(encrypted?part.plain_size/part.size:1),pct=Math.min(100,Math.round(100*completed/total));progress.value=completed/total;status.textContent=title+" "+pct+"%";preloadLabel.textContent="PREPARING VERDANSK "+pct+"%";
   }
   if(received!==part.size)throw Error("Incomplete game data");
   if(encrypted){const plain=await window.decryptVerdanskPckPart(buffer,part,manifest);output.set(plain,offset);offset+=plain.byteLength;}else offset+=received;
  }
  if(offset!==manifest.size)throw Error("Invalid manifest size");return output;
 }
 const preloaded=(async()=>{
  if(!Engine.isWebGLAvailable(2))throw Error("WebGL 2 is unavailable.");
  const init=engine.init("index");const response=await fetch("assets.json",{cache:"no-store",signal:abort.signal});if(!response.ok)throw Error("Asset manifest HTTP "+response.status);const core=await response.json();
  let frontend=null;
  try{const response=await fetch("frontend-assets.json",{cache:"no-store",signal:abort.signal});if(response.ok){const candidate=await response.json();if(candidate.core_sha256===core.sha256)frontend=candidate;}}catch(error){if(abort.signal.aborted)throw error;}
  if(frontend){
   let bytes=await readPack(frontend,0,frontend.size+core.size,"Preparing menus...");await init;engine.copyToFS("/frontend.pck",bytes);bytes=null;
   const previousFocus=document.activeElement;await engine.start({args:["--main-pack","/frontend.pck"],focusCanvas:false});started=true;
   if(!entered&&previousFocus&&previousFocus!==canvas&&previousFocus.focus)previousFocus.focus();
   window.__verdanskFrontendStartedDuringDownload=true;
   packed=await readPack(core,frontend.size,frontend.size+core.size,"Downloading game...");engine.copyToFS("/core.pck",packed);packed=null;window.__verdanskCoreFileReady=true;
   status.textContent="Preparing menu and lobby...";await waitFor(()=>window.__verdanskCoreMounted&&window.__verdanskFrontendReady);
  }else{legacy=true;packed=await readPack(core,0,core.size,"Preparing game files...");await init;}
  status.textContent=entered?"Opening game...":"Ready. Enter your username to play.";preloadLabel.textContent="VERDANSK READY";progress.value=1;window.__verdanskDownloadReady=true;console.log("WEB_ASSETS_PRELOADED");
 })();preloaded.catch(fail);
 document.getElementById("profile-form").addEventListener("submit",async event=>{
  event.preventDefault();const name=username.value.trim().replace(/[\u0000-\u001f\u007f]/g,"").slice(0,24);if(!name){document.getElementById("error").textContent="Choose a username.";username.focus();return;}if(preloadError)return;
  entered=true;play.disabled=true;username.disabled=true;window.VerdanskProfile={username:name};try{localStorage.setItem("verdanskio.username",name);}catch{}
  resumeVerdanskAudio();
  try{await preloaded;status.textContent="Opening game...";await bootSplash.querySelector("img").decode().catch(()=>{});setBootTime();bootSplash.style.display="flex";intro.classList.add("hidden");await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   if(legacy){engine.copyToFS("/index.pck",packed);packed=null;await engine.start({args:["--main-pack","/index.pck"],focusCanvas:true});started=true;}
   else{window.__verdanskLaunchRequested=true;await waitFor(()=>window.__verdanskLaunchAccepted,10000);}
   finishBootSplash();resumeVerdanskAudio();intro.classList.add("hidden");canvas.focus();console.log("WEB_ENGINE_STARTED");
  }catch(error){fail(error);play.disabled=false;username.disabled=false;}
 });
 return {ready:preloaded};
};
