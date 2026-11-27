/* MYOSIGHT brand.js: tema, animasi, splash, kembali ke menu tanpa hentikan muzik */
const APP_VER="v2.0.0",APP_DATE="26 Nov 2026";
const THEMES={"Neon Aurora":["#3d8bff","#35e8d4","#b061ff"],"Sunset":["#ff6a1a","#ffc22e","#ff3d6e"],"Emerald":["#1fbf75","#7dffb3","#1fa3bf"],"Rose":["#ff4d8d","#ffb3d1","#a65cff"],"Mono":["#8f9bb0","#e8edf5","#5d6676"]};
function thApply(){const c=THEMES[L.th]||THEMES["Neon Aurora"],r=document.documentElement.style,b=document.body.classList;
 r.setProperty("--ac",L.thc||c[0]);r.setProperty("--ac2",c[1]);r.setProperty("--ac3",c[2]);
 b.toggle("oled",L.oled=="1");b.toggle("nomo",L.mo=="off");b.toggle("lomo",L.mo=="low");
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=L.oled=="1"?"#000":"#060a14"}
thApply();
const bs=document.createElement("style");bs.textContent=`
:root{--gr:linear-gradient(135deg,var(--ac2),var(--ac) 55%,var(--ac3))}body.oled{--bg:#000}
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
.hl{display:block;width:min(54vw,200px);margin:0 auto 4px;animation:rise .8s 2.2s both,flo 5s 3s ease-in-out infinite,glw 4s 3s ease-in-out infinite}
#home{padding:4vh 16px 0;position:relative}.hs{position:absolute;top:calc(env(safe-area-inset-top) + 10px);right:14px}
.tag{margin:0 0 16px!important;font-size:9px!important;animation:rise .6s 2.35s both}
.hero{display:flex!important;flex-direction:row!important;align-items:center;gap:14px!important;margin:0 0 12px!important;min-height:0!important;padding:14px 16px!important;border:0!important;background:var(--gr)!important;background-size:200% 200%!important;box-shadow:0 10px 34px rgba(61,139,255,.35);animation:gshift 9s ease infinite,rise .6s 2.4s both}
.hero img{width:46px;height:46px;object-fit:contain}.hero b{font-size:14px;letter-spacing:.14em}.hero small{color:#eaf4ff!important;font-size:11px}
.eq{margin-left:auto;display:flex;gap:3px;align-items:flex-end;height:24px}.eq i{width:4px;height:4px;background:#fff;border-radius:2px;animation:eq 1s ease-in-out infinite}
.eq i:nth-child(2){animation-delay:.2s}.eq i:nth-child(3){animation-delay:.4s}.eq i:nth-child(4){animation-delay:.6s}
.grid .role{min-height:108px;animation:rise .6s both}.grid .role:nth-child(1){animation-delay:2.5s}.grid .role:nth-child(2){animation-delay:2.58s}.grid .role:nth-child(3){animation-delay:2.66s}.grid .role:nth-child(4){animation-delay:2.74s}
.role.p{background:var(--gr)!important;background-size:200% 200%!important;animation:gshift 9s ease infinite,rise .6s 2.5s both!important}
.cta{background:var(--gr)!important;background-size:200% 200%!important;animation:gshift 9s ease infinite}
body.nomo *,body.nomo *::before,body.nomo *::after{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){body *,body *::before{animation-duration:.01s!important}}
`;document.head.appendChild(bs);
document.getElementById("home").insertAdjacentHTML("beforeend",'<button class="ib hs" onclick="go(\'music\');mzTab(\'set\')" aria-label="Tetapan">⚙</button>');
function softHome(){if(role=="leader")fetch("/api/sync",{method:"POST",body:JSON.stringify({release:1,lid:myId})}).catch(()=>{});
 pgen++;role=null;document.body.classList.remove("leader","mate","tools","ext","song","music","kb");stk=[];st=null;ytUrl="";secK="";lastV=0;lastP=0;
 if(auto)togAuto();ytClose();toolsOff();closeOv();$("app").classList.add("hide");$("zu").classList.add("hide");$("home").classList.remove("hide");$("song").innerHTML="";scrollTo(0,0);peek()}
function goHome(){if(typeof mz=="undefined"||!mz.cur){location.reload();return}softHome()}
$("logo").onclick=goHome;
{const s=document.getElementById("splash");if(s){s.onclick=()=>s.remove();setTimeout(()=>s.remove(),3300)}}
