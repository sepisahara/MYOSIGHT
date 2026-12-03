/* Ciptaan Sendiri: senaraikan fail .txt terus dari folder GitHub (GitHub Contents API) pada waktu larian.
   Fail baharu yang diupload ke folder itu muncul sendiri tanpa deploy semula Netlify.
   Tetapan repo di /config.json {github:{owner,repo,branch,folder}}; owner/repo diisi automatik oleh Netlify semasa build. */
(()=>{
const CF={owner:"",repo:"",branch:"",folder:"ciptaan"};let cfgP=null,LIST=[],busy=0,timer=0;
const cfg=()=>cfgP||(cfgP=fetch("/config.json",{cache:"no-store"}).then(r=>r.ok?r.json():{}).then(j=>Object.assign(CF,(j&&j.github)||{})).catch(()=>CF));
const css=document.createElement("style");css.textContent=`
.exh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 10px;font-size:13px}.exr{width:44px;height:44px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);font-size:20px;flex:none}.exr.spin{animation:exs .8s linear infinite}@keyframes exs{to{transform:rotate(360deg)}}
.cip{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:14px;margin:0 0 8px;border-radius:14px;border:1px solid var(--bd);background:var(--gl)}.cip>span{font-size:22px}.cip b{display:block;font-size:15px}.cip small{color:var(--mu);font-size:12px}.cip:active{transform:scale(.99)}
#src{padding-right:64px}
.cipm{padding:16px;border-radius:14px;border:1px dashed var(--bd);color:var(--mu);font-size:13px;line-height:1.6}.cipm code{background:var(--gl);padding:1px 6px;border-radius:6px;color:var(--tx)}`;document.head.appendChild(css);
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pretty=n=>n.replace(/\.txt$/i,"").replace(/[_]+/g," ").replace(/\s+/g," ").trim();
/* ---- ubah teks Notepad kepada format yang sama seperti lembaran chord dalam talian ---- */
function ownParse(name,raw){
 const t=String(raw).replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").replace(/\t/g,"    ").replace(/[ ]+$/gm,"");
 const lines=t.split("\n"),meta={},al={title:"judul",artist:"artis",penyanyi:"artis",kunci:"key",nada:"key",bpm:"tempo",capo:"kapo"};let i=0;
 for(;i<lines.length;i++){const m=lines[i].match(/^\s*(judul|title|artis|artist|penyanyi|key|kunci|nada|tempo|bpm|kapo|capo)\s*[:=]\s*(.+?)\s*$/i);if(!m)break;const k=m[1].toLowerCase();meta[al[k]||k]=m[2]}
 while(i<lines.length&&(/^\s*$/.test(lines[i])||/^\s*[-=_]{3,}\s*$/.test(lines[i])))i++;
 return{title:meta.judul||pretty(name),meta,text:lines.slice(i).join("\n").replace(/\n{4,}/g,"\n\n\n").trimEnd()+"\n"}}
const gh=()=>`https://api.github.com/repos/${encodeURIComponent(CF.owner)}/${encodeURIComponent(CF.repo)}/contents/${CF.folder.split("/").map(encodeURIComponent).join("/")}${CF.branch?"?ref="+encodeURIComponent(CF.branch):""}`;
const stat=m=>{const e=$("exCs");if(e)e.textContent=m};
function draw(msg){const e=$("exCl");if(!e)return;
 if(msg){e.innerHTML=`<div class="cipm">${msg}</div>`;return}
 e.innerHTML=LIST.length?LIST.map((e,i)=>`<button class="cip" onclick="ownOpen(${i})"><span>${e.mp3?"🎧":"🎼"}</span><div><b>${esc2(pretty(e.base))}</b><small>${[e.txt&&"chord",e.mp3&&"audio "+(e.mp3.size/1048576).toFixed(1)+" MB"].filter(Boolean).join(" + ")}${e.txt&&!e.mp3?" · tiada mp3":""}${!e.txt?" · tiada chord":""}</small></div></button>`).join(""):
 `<div class="cipm">Belum ada fail <code>.txt</code> atau <code>.mp3</code> dalam folder <code>${esc2(CF.folder)}</code>. Upload fail ke folder itu di GitHub dan ia akan muncul di sini dalam masa kira-kira seminit, tanpa deploy semula.</div>`}
async function cipLoad(manual){if(busy)return;await cfg();
 if(!CF.owner||!CF.repo){draw("Repo GitHub belum ditetapkan. Isi <code>owner</code> dan <code>repo</code> dalam <code>public/config.json</code>, atau biarkan Netlify mengisinya semasa deploy.");stat("");return}
 busy=1;const b=document.querySelector(".exr");if(b)b.classList.add("spin");stat("Menyemak GitHub…");
 try{const r=await fetch(gh(),{headers:{Accept:"application/vnd.github+json"}});
  if(r.status==404)throw new Error(`Folder <code>${esc2(CF.folder)}</code> tak dijumpai di <code>${esc2(CF.owner)}/${esc2(CF.repo)}</code>. Pastikan repo awam (public) dan folder itu wujud.`);
  if(r.status==403||r.status==429)throw new Error("Had permintaan GitHub dicapai buat sementara. Cuba lagi beberapa minit lagi.");
  if(!r.ok)throw new Error("GitHub membalas ralat "+r.status);
  const a=await r.json(),M=new Map();
  for(const f of (Array.isArray(a)?a:[]).filter(f=>f.type=="file"&&!/^[._]/.test(f.name))){const m=f.name.match(/^(.*)\.(txt|mp3)$/i);if(!m)continue;const k=m[1].toLowerCase(),e=M.get(k)||{base:m[1]};e[m[2].toLowerCase()]=f;if(/^txt$/i.test(m[2]))e.base=m[1];M.set(k,e)}
  LIST=[...M.values()].sort((x,y)=>x.base.localeCompare(y.base,"ms",{numeric:true,sensitivity:"base"}));
  try{L.cip2=JSON.stringify({t:Date.now(),l:LIST})}catch{}draw();stat(LIST.length+" lagu · dikemas kini "+new Date().toLocaleTimeString("ms-MY",{hour:"2-digit",minute:"2-digit"}))}
 catch(e){let c=null;try{c=JSON.parse(L.cip2||"null")}catch{}
  const m=e instanceof TypeError?"Tiada sambungan ke GitHub.":e.message;
  if(c&&c.l&&c.l.length){LIST=c.l;draw();stat("Guna senarai tersimpan · "+m.replace(/<[^>]+>/g,""))}else{draw(m);stat("")}}
 finally{busy=0;if(b)b.classList.remove("spin")}}
/* ---- buka satu fail ---- */
async function ownOpen(i){const e=LIST[i];if(!e)return;stat("Memuatkan "+e.base+"…");
 try{let d={title:pretty(e.base),meta:{},text:`[Tiada chord]\nUpload ${e.base}.txt ke folder ${CF.folder} untuk papar chord di sini.\n`};
  if(e.txt){const r=await fetch(e.txt.download_url+"?v="+encodeURIComponent(e.txt.sha));if(!r.ok)throw new Error("HTTP "+r.status);d=ownParse(e.txt.name,await r.text());if(!d.text.trim())throw new Error("fail kosong")}
  const ref=e.txt||e.mp3;st={title:d.title,url:ref.html_url||("https://github.com/"+CF.owner+"/"+CF.repo),text:d.text,tr:0,own:1,meta:d.meta};stat("");nav("song");render();scrollTo(0,0);
  if(e.mp3)apOpen(e.mp3.download_url+"?v="+encodeURIComponent(e.mp3.sha),d.title,d.meta.artis)}
 catch(x){stat("⚠️ Gagal membuka: "+x.message)}}
/* ---- pemain audio (rupa sama seperti pemain YouTube pada lembaran chord) ---- */
const tf=n=>{n=Math.max(0,Math.floor(n||0));return Math.floor(n/60)+":"+String(n%60).padStart(2,"0")};
$("rate").insertAdjacentHTML("afterend",`<div id="cap"><div class="yb"><button id="capb" onclick="apPP()" aria-label="Main atau jeda">▶</button><div class="mm"><div id="capt"></div><div class="ms"><span id="capc">0:00</span><input id="capk" type="range" min="0" max="100" value="0" step="1" aria-label="Kedudukan lagu"><span id="capd">0:00</span></div></div></div></div>`);
css.textContent+=`#cap{display:none;margin:12px 0}#cap.o{display:block}#capt{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;
const A=new Audio(),K=$("capk");let curUrl="",fb=0,drag=0;A.preload="metadata";
const ui=()=>{$("capb").textContent=A.paused||A.ended?"▶":"⏸"};
A.addEventListener("loadedmetadata",()=>{K.max=A.duration||100;$("capd").textContent=tf(A.duration)});
A.addEventListener("timeupdate",()=>{$("capc").textContent=tf(A.currentTime);if(!drag){if(A.duration&&K.max!=A.duration)K.max=A.duration;K.value=A.currentTime}});
["play","pause","ended"].forEach(t=>A.addEventListener(t,ui));
A.addEventListener("error",async()=>{if(fb||!A.getAttribute("src"))return;fb=1; /* sandaran: muat turun penuh jika penstriman terus gagal */
 try{const r=await fetch(curUrl);if(!r.ok)throw 0;A.src=URL.createObjectURL(await r.blob());A.play().catch(()=>{})}catch{$("capt").textContent="⚠️ Audio gagal dimuatkan"}});
["pointerdown","touchstart"].forEach(t=>K.addEventListener(t,()=>drag=1,{passive:true}));
["pointerup","touchend","change"].forEach(t=>K.addEventListener(t,()=>{drag=0},{passive:true}));
const seekTo=async t=>{const sk=A.seekable;if(sk.length&&sk.end(sk.length-1)>=t-.5){try{A.currentTime=t}catch{}return}
 if(fb||!curUrl)return;fb=1;const was=!A.paused; /* penstriman tak boleh lompat: muat turun penuh sekali */
 try{const r=await fetch(curUrl);if(!r.ok)throw 0;A.src=URL.createObjectURL(await r.blob());await new Promise(ok=>A.addEventListener("loadedmetadata",ok,{once:true}));A.currentTime=t;if(was)A.play().catch(()=>{})}catch{}};
K.addEventListener("input",()=>{$("capc").textContent=tf(K.value);seekTo(+K.value)});
function apOpen(url,title,artist){apStop();curUrl=url;fb=0;$("cap").classList.add("o");$("capt").textContent=title;K.value=0;$("capc").textContent="0:00";$("capd").textContent="0:00";
 A.src=url;A.load();A.play().catch(()=>{});ui();
 if("mediaSession" in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title,artist:artist||"MYOSIGHT"})}catch{}}
function apPP(){if(!A.getAttribute("src"))return;A.paused?A.play().catch(()=>{}):A.pause()}
function apStop(){try{A.pause();if(A.getAttribute("src")){A.removeAttribute("src");A.load()}}catch{}$("cap").classList.remove("o");ui()}
{const yc=ytClose;ytClose=function(){yc();apStop()}} /* audio berhenti bila keluar dari lagu atau tukar lagu */
/* ---- tab Link / Ciptaan Sendiri + segar semula automatik ---- */
function exTab(t){const c=t=="c";$("exL").classList.toggle("hide",c);$("exC").classList.toggle("hide",!c);$("exTL").classList.toggle("on",!c);$("exTC").classList.toggle("on",c);clearInterval(timer);
 if(c){cipLoad();timer=setInterval(()=>{if(!document.hidden&&typeof vw!="undefined"&&vw=="ex"&&!$("exC").classList.contains("hide"))cipLoad()},60000)}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&typeof vw!="undefined"&&vw=="ex"&&$("exC")&&!$("exC").classList.contains("hide"))cipLoad()});
Object.assign(window,{exTab,cipLoad,ownOpen,ownParse,apPP,apStop});
})();
