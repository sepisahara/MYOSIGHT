/* MYOSIGHT brand.js: tema, animasi, splash, kembali ke menu tanpa hentikan muzik */
let APP_VER="v2.3.0",APP_DATE="3 Dis 2026",VNOTA=[];
const THEMES={"Neon Aurora":["#3d8bff","#35e8d4","#b061ff"],"Sunset":["#ff6a1a","#ffc22e","#ff3d6e"],"Emerald":["#1fbf75","#7dffb3","#1fa3bf"],"Rose":["#ff4d8d","#ffb3d1","#a65cff"],"Mono":["#8f9bb0","#e8edf5","#5d6676"]};
function thApply(){const c=THEMES[L.th]||THEMES["Neon Aurora"],r=document.documentElement.style,b=document.body.classList;
 r.setProperty("--ac",L.thc||c[0]);r.setProperty("--ac2",c[1]);r.setProperty("--ac3",c[2]);
 b.toggle("oled",L.oled=="1");b.toggle("nomo",L.mo=="off");b.toggle("lomo",L.mo=="low");
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=L.oled=="1"?"#000":"#060a14"}
thApply();
const bs=document.createElement("style");bs.textContent=`
:root{--sd:2.2s}html.nosp{--sd:0s}:root{--gr:linear-gradient(135deg,var(--ac2),var(--ac) 55%,var(--ac3))}body.oled{--bg:#000}
body::before{content:"";position:fixed;inset:-20%;z-index:-1;pointer-events:none;background:radial-gradient(500px 400px at 20% 15%,rgba(61,139,255,.22),transparent 60%),radial-gradient(520px 420px at 85% 30%,rgba(176,97,255,.18),transparent 60%),radial-gradient(500px 400px at 50% 95%,rgba(53,232,212,.14),transparent 60%);animation:aur 22s ease-in-out infinite alternate}
body.oled::before{opacity:.5}body.lomo::before{animation:none}
@keyframes aur{to{transform:translate3d(4%,3%,0) rotate(6deg) scale(1.08)}}
@keyframes rise{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes gshift{50%{background-position:100% 50%}}@keyframes eq{0%,100%{height:4px}50%{height:22px}}
@keyframes flo{50%{transform:translateY(-5px)}}@keyframes glw{50%{filter:drop-shadow(0 0 20px rgba(53,232,212,.55)) drop-shadow(0 0 34px rgba(176,97,255,.35))}}
#menu:not(.hide),#sv:not(.hide),#tl:not(.hide),#ex:not(.hide){animation:fadeUp .35s both}
.logo img{width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(61,139,255,.6))}
.logo b{background:linear-gradient(90deg,#fff,#bcd7ff 50%,var(--ac2));-webkit-background-clip:text;background-clip:text;color:transparent}
.hl{display:block;width:min(54vw,200px);margin:0 auto 4px;animation:rise .8s var(--sd) both,flo 5s calc(var(--sd) + .8s) ease-in-out infinite,glw 4s calc(var(--sd) + .8s) ease-in-out infinite}
#home{padding:calc(4vh + env(safe-area-inset-top)) 16px calc(env(safe-area-inset-bottom) + 16px);position:relative;display:flex;flex-direction:column;min-height:100vh;min-height:100dvh;box-sizing:border-box}
body:not(.leader):not(.mate):not(.tools):not(.ext):not(.music){padding-bottom:0}
.cr{margin-top:auto;padding-top:30px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;color:var(--mu);letter-spacing:.04em}.cr b{color:var(--tx);font-weight:700}
.cr div{display:flex;gap:14px}.cr a{width:44px;height:44px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);display:flex;align-items:center;justify-content:center;color:var(--tx);transition:transform .15s,box-shadow .2s,color .2s}.cr a:active{transform:scale(.92)}
.cr a svg{width:22px;height:22px}.cr a.ig:hover,.cr a.ig:focus-visible{color:#ff7ac6;box-shadow:0 0 14px rgba(255,122,198,.5)}.cr a.tt:hover,.cr a.tt:focus-visible{color:#6ff0ff;box-shadow:0 0 14px rgba(111,240,255,.5)}.hs{position:absolute;top:calc(env(safe-area-inset-top) + 10px);right:14px}
.tag{margin:0 0 16px!important;font-size:9px!important;animation:rise .6s calc(var(--sd) + .15s) both}
.hero{display:flex!important;flex-direction:row!important;align-items:center;gap:14px!important;margin:0 0 12px!important;min-height:0!important;padding:14px 16px!important;border:0!important;background:var(--gr)!important;background-size:200% 200%!important;box-shadow:0 10px 34px rgba(61,139,255,.35);animation:gshift 9s ease infinite,rise .6s calc(var(--sd) + .2s) both}
.hero img{width:46px;height:46px;object-fit:contain}.hero b{font-size:14px;letter-spacing:.14em}.hero small{color:#eaf4ff!important;font-size:11px}
.eq{margin-left:auto;display:flex;gap:3px;align-items:flex-end;height:24px}.eq i{width:4px;height:4px;background:#fff;border-radius:2px;animation:eq 1s ease-in-out infinite}
.eq i:nth-child(2){animation-delay:.2s}.eq i:nth-child(3){animation-delay:.4s}.eq i:nth-child(4){animation-delay:.6s}
.grid .role{min-height:108px;animation:rise .6s both}.grid .role:nth-child(1){animation-delay:calc(var(--sd) + .3s)}.grid .role:nth-child(2){animation-delay:calc(var(--sd) + .38s)}.grid .role:nth-child(3){animation-delay:calc(var(--sd) + .46s)}.grid .role:nth-child(4){animation-delay:calc(var(--sd) + .54s)}
.role.p{background:var(--gr)!important;background-size:200% 200%!important;animation:gshift 9s ease infinite,rise .6s calc(var(--sd) + .3s) both!important}
.cta{background:var(--gr)!important;background-size:200% 200%!important;animation:gshift 9s ease infinite}
/* Intro hanya semasa app dibuka kali pertama: selepas itu animasi masuk dimatikan, animasi berterusan (terapung/bercahaya) kekal */
html.nosp .hl,body.noin .hl{animation:flo 5s ease-in-out infinite,glw 4s ease-in-out infinite}
html.nosp .tag,body.noin .tag,html.nosp .grid .role,body.noin .grid .role{animation:none}
html.nosp .hero,body.noin .hero{animation:gshift 9s ease infinite}
html.nosp .role.p,body.noin .role.p{animation:gshift 9s ease infinite!important}
body.nomo *,body.nomo *::before,body.nomo *::after{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){body *,body *::before{animation-duration:.01s!important}}
`;document.head.appendChild(bs);
setTimeout(()=>document.body.classList.add("noin"),4500);
function softHome(){document.body.classList.add("noin");if(role=="leader")fetch("/api/sync",{method:"POST",body:JSON.stringify({release:1,lid:myId})}).catch(()=>{});
 pgen++;role=null;document.body.classList.remove("leader","mate","tools","ext","song","music","kb");stk=[];st=null;ytUrl="";secK="";lastV=0;lastP=0;
 if(auto)togAuto();ytClose();toolsOff();closeOv();$("app").classList.add("hide");$("zu").classList.add("hide");$("home").classList.remove("hide");$("song").innerHTML="";scrollTo(0,0);peek()}
function goHome(){if(typeof mz=="undefined"||!mz.cur){location.reload();return}softHome()}
$("logo").onclick=goHome;
{const s=document.getElementById("splash");if(s){s.onclick=()=>s.remove();setTimeout(()=>s.remove(),3300)}}
/* ---- Pasang app: Install & Tambah ke Skrin Utama ---- */
//#ip-start
const ipIOS=(ua,pl,tp)=>/iphone|ipad|ipod/i.test(ua)||(pl==="MacIntel"&&tp>1);
function ipSteps(ua,pl,tp){
 if(ipIOS(ua,pl,tp)){const saf=/safari/i.test(ua)&&!/crios|fxios|edgios|gsa\//i.test(ua);
  return{t:saf?"Di iPhone / iPad, pasang melalui Safari:":"Untuk hasil terbaik, buka laman ini dalam Safari dahulu, kemudian:",s:["Tekan butang <b>Kongsi</b> ⬆️ (kotak dengan anak panah) pada bar Safari","Skrol ke bawah dan pilih <b>Tambah ke Skrin Utama</b> (Add to Home Screen)","Tekan <b>Tambah</b> di penjuru atas kanan"]}}
 if(/android/i.test(ua))return{t:"Di Android:",s:["Tekan menu <b>⋮</b> di penjuru atas browser","Pilih <b>Pasang app</b> atau <b>Tambah ke skrin utama</b>","Tekan <b>Pasang</b>"]};
 return{t:"Di komputer:",s:["Cari ikon <b>Pasang</b> ⊕ di hujung bar alamat","Atau buka menu browser dan pilih <b>Pasang MYOSIGHT</b>","Tekan <b>Pasang</b>"]}}
//#ip-end
const ipStd=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const ipCss=document.createElement("style");ipCss.textContent=`
.ipb{position:absolute;top:calc(env(safe-area-inset-top) + 10px);left:14px;height:44px;padding:0 14px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);font-weight:800;font-size:12px;display:flex;align-items:center;gap:6px;color:inherit}
.ipb.rd{background:var(--gr);background-size:200% 200%;border:0;color:#fff;animation:gshift 9s ease infinite,ipP 2.4s ease-in-out infinite}@keyframes ipP{50%{box-shadow:0 0 0 6px rgba(61,139,255,.25)}}
#ip{display:none;position:fixed;inset:0;z-index:950;background:rgba(0,0,0,.65);align-items:flex-end;justify-content:center}#ip.o{display:flex}
.ipc{width:min(100%,480px);background:#0e1628;border:1px solid var(--bd);border-radius:24px 24px 0 0;padding:20px 20px calc(env(safe-area-inset-bottom) + 20px);text-align:center;animation:rise .3s both}
.ipc img{width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(61,139,255,.6))}.ipc b.ipn{display:block;font-size:18px;margin:6px 0 2px}.ipc p{color:var(--mu);font-size:13px;margin:0 0 12px}
.ipc ol{text-align:left;margin:0 0 16px;padding:0;list-style:none;counter-reset:s}.ipc li{counter-increment:s;display:flex;gap:12px;align-items:flex-start;padding:10px 12px;margin-bottom:8px;border-radius:12px;background:var(--gl);font-size:14px;line-height:1.4}
.ipc li::before{content:counter(s);flex:none;width:24px;height:24px;border-radius:50%;background:var(--gr);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px}
.ipc .ipy{width:100%;height:48px;border-radius:14px;border:0;background:var(--gr);color:#fff;font-weight:800;font-size:14px;margin-bottom:8px}.ipc .ipx{width:100%;height:44px;border-radius:14px;border:1px solid var(--bd);background:none;color:inherit;font-weight:700}
`;document.head.appendChild(ipCss);
document.getElementById("home").insertAdjacentHTML("beforeend",'<button id="ipb" class="ipb hide" onclick="pasang()" aria-label="Pasang app">📲 Pasang App</button>');
document.body.insertAdjacentHTML("beforeend",'<div id="ip"><div class="ipc"><img src="/logo-m.png" alt=""><b class="ipn">Pasang MYOSIGHT</b><p id="ipt"></p><ol id="ipl"></ol><button id="ipy" class="ipy hide" onclick="pasang()">Pasang sekarang</button><button class="ipx" onclick="ipClose()">Tutup</button></div></div>');
document.getElementById("ip").addEventListener("click",e=>{if(e.target.id=="ip")ipClose()});
function ipUI(){const b=document.getElementById("ipb");b.classList.toggle("hide",ipStd());b.classList.toggle("rd",!!window.__ip)}
function ipOpen(){const s=ipSteps(navigator.userAgent,navigator.platform,navigator.maxTouchPoints);
 document.getElementById("ipt").textContent=s.t;document.getElementById("ipl").innerHTML=s.s.map(x=>"<li><span>"+x+"</span></li>").join("");
 document.getElementById("ipy").classList.toggle("hide",!window.__ip);document.getElementById("ip").classList.add("o")}
function ipClose(){document.getElementById("ip").classList.remove("o")}
async function pasang(){const e=window.__ip;if(e){try{e.prompt();const c=await e.userChoice;window.__ip=null;ipClose();if(c.outcome=="accepted"&&typeof mzToast=="function")mzToast("✔ Memasang MYOSIGHT…")}catch{}ipUI();return}ipOpen()}
function ipSec(){return ipStd()?'<section class="zbx"><p class="zinf">✔ App dah dipasang pada skrin utama.</p></section>':'<section class="zbx"><h3>📲 Pasang app</h3><p class="zinf">Pasang MYOSIGHT pada skrin utama supaya terbuka seperti app biasa, tanpa bar browser.</p><button class="zbtn zw" onclick="pasang()">Install &amp; Tambah ke Skrin Utama</button></section>'}
addEventListener("ipready",ipUI);addEventListener("ipdone",()=>{ipUI();ipClose()});
try{matchMedia("(display-mode: standalone)").addEventListener("change",ipUI)}catch{}
ipUI();

/* ---- skrin sentiasa muat: tiada skrol ke tepi, tiada tarik-ke-bawah muat semula ---- */
const fxCss=document.createElement("style");fxCss.textContent=`
html{overflow-x:hidden;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{overflow-x:clip;overscroll-behavior:none;touch-action:pan-y;max-width:100vw}
input[type=range]{touch-action:none}*{scrollbar-width:none;-ms-overflow-style:none}*::-webkit-scrollbar{width:0;height:0;display:none}img{-webkit-user-drag:none}
`;document.head.appendChild(fxCss);

/* ---- nota versi boleh disunting di GitHub: public/versi.json ---- */
fetch("/versi.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{const a=j.nota||[];VNOTA=a;if(a[0]){APP_VER="v"+String(a[0].versi).replace(/^v/i,"");APP_DATE=a[0].tarikh;const s=document.querySelector(".spv");if(s)s.textContent=APP_VER+" · Dikemaskini "+APP_DATE}}).catch(()=>{});
