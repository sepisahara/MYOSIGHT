/* MYOSIGHT panel.js: panel tetapan padat, auto-scroll sebelah watermark, zoom dua jari, bahagian lagu di hujung halaman */
(()=>{const o=$("sp"),b=$("sbd");if(o)o.remove();if(b)b.remove()})();
document.body.insertAdjacentHTML("beforeend",`<div id="sbd" onclick="if(Date.now()-spT>300)spanel(0)"></div>
<aside id="sp">
<div class="pr ldr" id="keyrow"><span>Key</span><div class="pg"><button id="kmn" onclick="tp(-1)" aria-label="Turun key">−</button><b id="keyv">KEY 0</b><button id="kpl" onclick="tp(1)" aria-label="Naik key">+</button></div></div>
<div class="pr ldr" id="mbr"><span>BPM</span><div class="pg"><button onclick="metBpm(-1)" aria-label="Kurang BPM">−</button><b id="mBpm">100</b><button onclick="metBpm(1)" aria-label="Tambah BPM">+</button></div><button id="mPlay" class="pt" onclick="metSet({play:!(met&&met.play)})">▶</button></div>
<div class="pts ldr" id="mtr"><span id="mTs" class="pts"></span></div>
<div class="pr mt"><span id="mInfo"></span></div>
<div class="pts"><button id="tShow" class="pt" onclick="metToggle('show')">Titik</button><button id="tSnd" class="pt" onclick="metToggle('snd')">Bunyi</button><button id="tFol" class="pt mt" onclick="togFol()">Ikut leader</button><button id="tKb" class="pt" onclick="kbToggle('on')">🎹 Keyboard</button></div>
<div class="pts kbo"><button id="tDo" class="pt" onclick="kbToggle('solf')">Do-Re-Mi</button><button id="tSm" class="pt" onclick="kbToggle('simple')">Mudah</button></div>
<label class="pt ad ldr" id="adl"><input type="checkbox" id="adc" onchange="adToggle(this.checked)"><span id="adt">Auto Detect: Tempo &amp; Key</span></label>
</aside>
<div id="asp" aria-label="Kelajuan auto-scroll"><button data-v="0">0</button><button data-v="1">1</button><button data-v="2">2</button><button data-v="3">3</button><button data-v="4">4</button><button data-v="5">5</button></div>`);
const pcss=document.createElement("style");pcss.textContent=`
#sp{width:min(84vw,276px);padding:10px;border-radius:18px}
.pr{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-bottom:8px;font-size:12px;color:var(--mu)}
.pg{display:flex;align-items:center;gap:6px}.pg button{width:34px;height:34px;border-radius:10px;border:1px solid var(--bd);background:var(--gl);font-size:16px;font-weight:700;color:inherit;padding:0}
.pg b{min-width:56px;text-align:center;color:var(--ac2);font-size:13px;letter-spacing:.06em}
.pts{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}#mTs{margin:0}#mtr{margin-bottom:8px}
.pt{height:32px;padding:0 11px;border-radius:99px;border:1px solid var(--bd);background:var(--gl);font-size:11px;font-weight:800;color:inherit;display:inline-flex;align-items:center;gap:6px;margin:0}.pt.on{background:var(--ac);border-color:var(--ac);color:#fff}
.ad{width:100%;margin:0;border-radius:12px}.ad input{width:18px;height:18px;accent-color:var(--ac);flex:none}
body.ext #mbr,body.ext #mtr,body.ext #tShow,body.ext #tSnd,body.ext #adl{display:none}
#asp{display:none;position:fixed;left:10px;bottom:calc(env(safe-area-inset-bottom) + 26px);width:clamp(120px,calc(100vw - 232px),188px);height:34px;z-index:28;gap:2px;padding:3px;border-radius:17px;background:rgba(14,22,40,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid var(--bd)}
body.song.leader #asp,body.song.ext #asp{display:flex}
#asp button{flex:1;min-width:0;border:0;border-radius:14px;background:none;color:var(--mu);font-size:13px;font-weight:800;padding:0}#asp button.on{background:var(--gr);color:#fff;box-shadow:0 0 10px rgba(61,139,255,.45)}
.th{display:flex;align-items:flex-start;gap:8px;margin:20px 0 6px}.th #ttl{margin:0;flex:1;min-width:0}
.hrt{flex:none;width:42px;height:42px;margin-top:2px;border-radius:50%;border:0;background:none;font-size:30px;line-height:1;color:#fff;padding:0}.hrt.on{color:#ff3d5a;text-shadow:0 0 14px rgba(255,61,90,.6)}
#rate{margin:2px 0 0;display:block}#rate .st i{font-size:26px}#scw{margin:28px 0 6px}#scw .sec{margin:0 0 8px}
`;document.head.appendChild(pcss);
/* ---- auto-scroll: 0 = mati, 1 paling perlahan ... 5 sederhana laju ---- */
const ASP=[0,2,4,7,11,16]; /* px sesaat: 0 mati, 1 amat perlahan ... 5 sederhana laju. Ubah nombor di sini untuk tala kelajuan */let asL=0;
function asUI(){document.querySelectorAll("#asp button").forEach(b=>b.classList.toggle("on",+b.dataset.v==asL))}
function setSpd(n){asL=n;auto=n>0;clearInterval(timer);autoAcc=0;timer=n?setInterval(()=>{autoAcc+=ASP[asL]*.05;const k=Math.floor(autoAcc);if(k>0){scrollBy(0,k);autoAcc-=k}},50):0;asUI()}
function togAuto(){setSpd(0)}
$("asp").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)setSpd(+b.dataset.v)});
/* ---- panel padat ---- */
function ui(){const t=(i,on)=>{const e=$(i);if(e)e.classList.toggle("on",!!on)};t("tFol",fol);t("tKb",kb.on);t("tDo",kb.solf);t("tSm",kb.simple);asUI()}
function spanel(o){$("sp").classList.toggle("o",!!o);$("sbd").classList.toggle("o",!!o);if(o){spT=Date.now();ui();metUI();placeSP()}}
function metUI(){const m=met||{bpm:100,ts:4,play:false};
 $("mBpm").textContent=m.bpm;$("mPlay").textContent=m.play?"⏸":"▶";$("mPlay").classList.toggle("on",!!m.play);
 $("mTs").innerHTML=[1,2,3,4].map(n=>`<button class="pt ${m.ts==n?"on":""}" onclick="metSet({ts:${n}})">${n}/4</button>`).join("");
 $("mInfo").textContent=met?`Leader: ${m.bpm} BPM · ${m.ts}/4 · ${m.play?"Main":"Henti"}`:"Metronome leader belum aktif";
 $("tShow").classList.toggle("on",metShow);$("tSnd").classList.toggle("on",metSnd);
 $("dots").innerHTML=Array.from({length:m.ts},(_,i)=>`<i class="${i?"":"a"}"></i>`).join("");lastN=-1;dotsVis()}
function fs(n){size=Math.min(48,Math.max(10,size+n*2));L.fs=size;$("song").style.fontSize=size+"px"}
/* ---- zoom dua jari pada halaman lirik: jari dibuka = tulisan besar, jari dirapatkan = tulisan kecil ---- */
{let d0=0,s0=0,pz=0,fy=0,cy=0;const dist=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY),
 end=()=>{if(pz){pz=0;L.fs=size}};
 addEventListener("touchstart",e=>{if(vw=="song"&&e.touches.length==2){const m=$("song");d0=dist(e);s0=size;pz=1;cy=(e.touches[0].clientY+e.touches[1].clientY)/2;fy=(scrollY+cy-m.offsetTop)/(m.offsetHeight||1)}else if(e.touches.length>2)pz=0},{passive:true});
 /* tidak pasif: halang skrol/zoom pelayar semasa mencubit supaya tulisan sahaja yang berubah */
 addEventListener("touchmove",e=>{if(!pz||e.touches.length!=2||!d0)return;if(e.cancelable)e.preventDefault();const m=$("song");
  size=Math.max(10,Math.min(48,Math.round(s0*dist(e)/d0)));m.style.fontSize=size+"px";
  /* kekalkan baris di bawah jari: kedudukan skrol mengikut nisbah dalam lirik */
  scrollTo(0,Math.max(0,m.offsetTop+fy*m.offsetHeight-cy))},{passive:false});
 addEventListener("touchend",e=>{if(e.touches.length<2)end()},{passive:true});addEventListener("touchcancel",end,{passive:true});
 /* Safari iOS: matikan gestur zoom halaman */
 ["gesturestart","gesturechange"].forEach(t=>addEventListener(t,e=>{if(vw=="song")e.preventDefault()},{passive:false}))}
/* ---- bahagian lagu di hujung lirik ---- */
function secUI(){const a=st?secParse(st.text):[];$("sc").innerHTML=a.map(s=>`<button class="chp" style="--k:${SC[s.n.replace(/\s*\d+$/,"")]||"#888"}" onclick="secGo(${s.i})">${esc(s.n)}</button>`).join("");$("scw").classList.toggle("hide",!a.length)}
asUI();
