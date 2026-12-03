/* MYOSIGHT tools.js: navigasi, gestur, panel tetapan, Tools (tuner & metronome), rajah chord, metronome sync, PWA */
const css=document.createElement("style");css.textContent=`
body[data-off] .live{background:#f33;box-shadow:0 0 10px #f33}
button,.it,.cta,.role{position:relative;overflow:hidden;transition:transform .12s}
button:active,.it:active,.role:active,.cta:active{transform:scale(.94)}
.st i:active,.cd:active{transform:scale(1.3);background:rgba(53,232,212,.3);border-radius:6px}
.rp{position:absolute;border-radius:50%;background:rgba(255,255,255,.32);transform:scale(0);animation:rp .6s ease-out forwards;pointer-events:none}
@keyframes rp{to{transform:scale(1);opacity:0}}
body.mate .ldr,body.leader .mt{display:none!important}
body.song #hd{display:none}body.song .wrap{padding-top:env(safe-area-inset-top)}
#live2{display:none;position:fixed;top:calc(env(safe-area-inset-top) + 8px);right:10px;z-index:5}body.song #live2{display:block}
.cd{cursor:pointer;padding:0 3px;margin:0 -3px}
#hist .it{padding:8px 10px;margin-bottom:6px;border-radius:12px;gap:6px}#hist .tt{min-width:0}
#hist .tt b{font-size:14px;font-weight:600;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#hist .mt{display:none}#hist .st i{font-size:14px;padding:1px}#hist .mini{width:34px;height:34px;font-size:14px;border-radius:10px}#menu .sec{margin:20px 0 8px}
.rw{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--bd)}.rw>span{font-size:14px}
.sh{font-size:11px;letter-spacing:.22em;color:var(--mu);margin:20px 0 2px;font-weight:800}
.grp{display:flex;align-items:center;gap:8px}.grp button,.chp{min-width:44px;height:44px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-weight:700;padding:0 10px;display:inline-flex;align-items:center;justify-content:center}
.chp.on,.seg button.on{background:var(--ac);border-color:var(--ac);color:#fff}
.sw{width:56px;height:32px;border-radius:99px;border:1px solid var(--bd);background:var(--gl);padding:0}
.sw::after{content:"";position:absolute;top:4px;left:4px;width:22px;height:22px;border-radius:50%;background:#888;transition:.2s}.sw.on{background:var(--ac);border-color:var(--ac)}.sw.on::after{left:28px;background:#fff}
.dts{display:flex;justify-content:center;gap:16px;margin:14px 0}.dts i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.15);transition:.08s}
.dts i.on{background:var(--ac2);box-shadow:0 0 18px var(--ac2);transform:scale(1.35)}.dts i.on.a{background:var(--ac);box-shadow:0 0 22px var(--ac)}
#cp{display:none;position:fixed;inset:0;z-index:70;align-items:center;justify-content:center;background:rgba(0,0,0,.72)}#cp.o{display:flex}
.cd2{background:#0f1627;border:1px solid var(--bd);border-radius:22px;padding:20px 28px;text-align:center}
.seg{display:flex;gap:6px;margin:12px 0}.seg button{flex:1;padding:12px 4px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-weight:700;font-size:13px}
.card{border:1px solid var(--bd);border-radius:22px;background:var(--gl);padding:16px;text-align:center;margin-bottom:12px}
.nn{font-size:96px;font-weight:900;line-height:1.05}
#cbar{position:relative;height:14px;border-radius:9px;margin:20px 8px;background:linear-gradient(90deg,#ff4d4d,#35e8d4 40%,#2ee66b 50%,#35e8d4 60%,#ff4d4d)}
#cbar i{position:absolute;top:-7px;left:50%;width:6px;height:28px;border-radius:3px;background:#fff;box-shadow:0 0 12px #fff;transform:translateX(-50%)}
.chips{display:flex;gap:8px;justify-content:center;margin-top:14px}.chips .chp.on{background:#2ee66b;border-color:#2ee66b;color:#000}
#dly{width:100%;margin-top:8px;border-collapse:collapse}#dly td{padding:8px 4px;border-bottom:1px solid var(--bd);font-size:14px}

#sp{position:fixed;left:0;top:0;z-index:60;width:min(88vw,320px);max-height:min(68vh,480px);overflow:auto;scrollbar-width:none;background:#0f1627;border:1px solid var(--bd);border-radius:22px;padding:12px;box-shadow:0 20px 60px rgba(0,0,0,.7);opacity:0;pointer-events:none;transform:scale(.92);transition:opacity .18s,transform .18s}
#sp::-webkit-scrollbar{display:none}#sp.o{opacity:1;pointer-events:auto;transform:none}
#sbd{position:fixed;inset:0;background:rgba(0,0,0,.28);opacity:0;pointer-events:none;transition:.2s;z-index:55}#sbd.o{opacity:1;pointer-events:auto}
#sp .seg{margin:0 0 6px}#sp .seg button{padding:9px 2px;font-size:12px}#sp .rw{padding:8px 0}#sp .rw>span{font-size:13px}
#sp .grp button,#sp .chp{min-width:38px;height:38px}#sp .sw{width:50px;height:28px}#sp .sw::after{width:20px;height:20px}#sp .sw.on::after{left:25px}
#sp .cta{margin-top:10px;padding:12px;border-radius:14px;font-size:13px}
#fb2{display:none;position:fixed;left:0;top:0;width:52px;height:52px;padding:0;border-radius:50%;z-index:26;touch-action:none;font-size:22px;background:rgba(20,20,28,.82);border:1px solid rgba(255,255,255,.2);box-shadow:0 6px 24px rgba(0,0,0,.6),0 0 14px rgba(61,139,255,.35);opacity:.8;align-items:center;justify-content:center}body.song #fb2{display:flex}
body.leader::after,body.mate::after{content:"";position:fixed;left:0;right:0;bottom:0;height:calc(env(safe-area-inset-bottom) + 72px);background:linear-gradient(to top,#060a14 65%,transparent);pointer-events:none;z-index:24}
#dots{position:fixed;left:auto;right:10px;top:50%;bottom:auto;transform:translateY(-50%);flex-direction:column;align-items:center;gap:18px;margin:0;z-index:25;pointer-events:none;opacity:.55}#dots i{width:64px;height:64px}#dots i.on{transform:scale(1.1);box-shadow:0 0 36px var(--ac2)}#dots i.on.a{box-shadow:0 0 36px var(--ac)}
#song{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#song::-webkit-scrollbar{display:none}
.hf{width:30px;text-align:center;font-size:16px;color:#555}.hf.on{color:#ff4d79}.st.ro i{cursor:default}.st.ro i:active{transform:none;background:none}



#home{padding:6vh 16px 0}.big{width:68px;height:68px}.brand{font-size:30px;margin:6px 0 4px}.tag{margin:0 0 22px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.grid .role{flex-direction:column;align-items:flex-start;justify-content:space-between;gap:14px;margin:0;padding:16px;min-height:136px}.grid .role b{font-size:13px;line-height:1.25}.grid .role small{font-size:11px}
body.ext .mt{display:none!important}body.ext [data-p="b"],body.ext #pc .adr,body.ext #pc .rw:nth-child(n+3){display:none}
#yt{display:none;margin:12px 0}#yt.o{display:block}#yv{position:fixed;left:-9999px;top:0;width:320px;height:180px}
.yb{display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:20px;background:rgba(20,20,27,.95);border:1px solid var(--bd);box-shadow:0 8px 28px rgba(0,0,0,.5)}
.yb button{width:48px;height:48px;border-radius:50%;border:1px solid var(--bd);background:var(--gl);font-size:18px;padding:0;flex:none}
.yb .mm{flex:1;min-width:0}#mtt{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ms{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--mu)}.ms input{flex:1;accent-color:var(--ac);height:22px;min-width:0}
#yl{display:flex;gap:6px;margin-top:8px}#yl button{flex:1;display:flex;flex-direction:column;gap:4px;padding:5px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);text-align:left;font-size:10px;line-height:1.2;min-width:0;color:inherit}
#yl button.on{border-color:var(--ac);box-shadow:0 0 12px rgba(61,139,255,.4)}#yl img{width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px}
#yl span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ad{display:flex;align-items:center;gap:10px;font-size:12px;font-weight:800;letter-spacing:.04em;min-width:0}.ad input{width:24px;height:24px;accent-color:var(--ac);flex:none}
#adt{color:var(--mu)}#adt.busy{animation:bl 1s infinite;color:var(--ac2)}#adt.ok{color:#2ee66b}#adt.err{color:#ff6a6a}@keyframes bl{50%{opacity:.25}}

body.kb .cd{background:color-mix(in srgb,var(--k,#888) 28%,transparent);border-bottom:3px solid var(--k,#888);border-radius:5px;padding:0 4px;margin:0 -4px}
body.kb #ttl::before{content:"🎹 ";font-size:.7em}
#ks{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.kc{display:flex;flex-direction:column;gap:5px;padding:8px 6px;border-radius:14px;border:2px solid var(--k);background:var(--gl);text-align:center;color:inherit;font-size:11px}
.kc b{font-size:17px;color:var(--k)}.kc small{color:var(--mu);font-size:10px;line-height:1.2}
.kbo{display:none}body.kb .kbo{display:flex}#cpd svg{width:min(78vw,320px)}

body.kb #song{white-space:normal}body.kb .ln{white-space:pre;line-height:1.65;min-height:1.65em}

.kl{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
body.kb .ln.pr{white-space:normal;margin:6px 0 10px;line-height:1}
.sg{display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;vertical-align:top;margin:0 4px 5px 0}
.tx{white-space:pre;line-height:1.5}

.km{display:inline-flex;align-items:center;justify-content:center;min-width:50px;height:42px;padding:0 10px;border-radius:12px;border:2px solid color-mix(in srgb,var(--k) 75%,transparent);background:color-mix(in srgb,var(--k) 16%,transparent);cursor:pointer;margin-bottom:2px}
.km b{font-size:20px;line-height:1;color:#fff}.km.sel{background:var(--k);box-shadow:0 0 18px var(--k)}.km.sel b{color:#000}
#kp{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 62px);width:min(100%,560px);z-index:27;padding:8px 12px 10px;background:rgba(14,14,20,.97);border:1px solid var(--bd);border-radius:18px 18px 0 0;box-shadow:0 -8px 30px rgba(0,0,0,.6)}
body.kb.song #kp{display:block}body.kb.song{padding-bottom:calc(env(safe-area-inset-bottom) + 340px)}body.kb.song #dots{top:33%}
.kh{display:flex;align-items:center;gap:10px;margin-bottom:6px}.kh b{font-size:28px;line-height:1;min-width:48px}.kh .mut{flex:1;font-size:13px;font-weight:700;letter-spacing:.04em}
.kh .chp{width:48px;height:42px;flex:none;padding:0}#kpd svg{width:100%;display:block}#kpt{margin-top:6px;font-size:11px;color:var(--mu);text-align:center}

#keyv{min-width:64px;text-align:center;color:var(--ac2);font-size:13px;letter-spacing:.08em}
.km:active{transform:scale(.9)}.km.ph{min-width:0;width:1px;padding:0;border:0;background:none;visibility:hidden;cursor:default}
#kpd svg rect{cursor:pointer}#kpd svg circle,#kpd svg text{pointer-events:none}
.schips{display:flex;flex-wrap:wrap;gap:8px;padding-top:8px}.schips .chp{height:40px;padding:0 14px;font-size:13px;border-color:var(--k);background:color-mix(in srgb,var(--k) 18%,transparent)}
`;document.head.appendChild(css);
document.body.insertAdjacentHTML("beforeend",`<i id="live2" class="live"></i><div id="dots" class="dts hide"></div>
<div id="cp" onclick="if(event.target==this)popup(0)"><div class="cd2"><b id="cpn" style="font-size:28px"></b><div id="cpd"></div><div id="cpa" class="mut" style="font-size:12px"></div></div></div>
<div id="sbd" onclick="if(Date.now()-spT>300)spanel(0)"></div><button id="fb2" aria-label="Tetapan">⚙</button>
<aside id="sp"><div class="seg"><button class="on" data-p="a">Skrin</button><button class="ldr" data-p="c">Lagu</button><button data-p="b">Metronome</button><button data-p="d">Part</button></div>
<div id="pa"><div class="rw"><span>🎹 Mod Keyboard</span><button id="tKb" class="sw" onclick="kbToggle('on')"></button></div><div class="rw kbo"><span>Nama nota Do-Re-Mi</span><button id="tDo" class="sw" onclick="kbToggle('solf')"></button></div><div class="rw kbo"><span>Chord mudah (3 nota)</span><button id="tSm" class="sw" onclick="kbToggle('simple')"></button></div><div class="rw"><span>Saiz tulisan</span><div class="grp"><button onclick="fs(-1)">A−</button><b id="fsz">16</b><button onclick="fs(1)">A+</button></div></div>
<div class="rw ldr"><span>Auto-scroll</span><button id="tAuto" class="sw" onclick="togAuto()"></button></div>
<div class="rw ldr"><span>Kelajuan</span><input id="spd" type="range" min="1" max="20" value="4" style="width:130px;accent-color:var(--ac)"></div>
<div class="rw mt"><span>Ikut leader</span><button id="tFol" class="sw on" onclick="togFol()"></button></div></div>
<div id="pb" class="hide"><div class="rw"><span>Papar titik panduan</span><button id="tShow" class="sw" onclick="metToggle('show')"></button></div>
<div class="rw"><span>Bunyi klik (telefon ini)</span><button id="tSnd" class="sw" onclick="metToggle('snd')"></button></div>
<div class="rw ldr"><span>BPM</span><div class="grp"><button onclick="metBpm(-1)">−</button><b id="mBpm">100</b><button onclick="metBpm(1)">+</button></div></div>
<input id="mSl" class="ldr" type="range" min="40" max="220" value="100" style="width:100%;margin:6px 0;accent-color:var(--ac)" oninput="metSet({bpm:+this.value})">
<div class="rw ldr"><span>Time signature</span><div class="grp" id="mTs"></div></div>
<div class="rw ldr"><span>Main / Henti</span><button id="mPlay" class="chp" onclick="metSet({play:!(met&&met.play)})">▶ MAIN</button></div>
<div class="rw mt"><span id="mInfo"></span></div></div>
<div id="pc" class="hide ldr"><div class="rw adr"><label class="ad"><input type="checkbox" id="adc" onchange="adToggle(this.checked)"><span id="adt">Auto Detect: TEMPO &amp; KEY</span></label></div><div class="rw"><span>Key</span><div id="keyrow" class="grp"><button id="km" onclick="tp(-1)">−</button><b id="keyv">KEY 0</b><button id="kp" onclick="tp(1)">+</button></div></div>
<div class="rw"><span>Kegemaran</span><button id="lk" class="lk" onclick="like(st.url)">♡ SIMPAN</button></div>
<div class="rw" style="flex-direction:column;align-items:flex-start"><span>Level kesukaran</span><div id="rate"></div></div></div><div id="pd" class="hide"><div class="rw"><button class="chp" style="flex:1;width:auto;font-size:12px" onclick="secUI()">🔎 Auto Detect Bahagian</button></div><div id="sc" class="schips"></div></div></aside>`);
document.querySelector("main.wrap").insertAdjacentHTML("beforeend",`<section id="ex" class="hide"><div class="sec">🔗 EXTERNAL LINK &amp; CIPTAAN SENDIRI</div><div class="seg"><button id="exTL" class="on" onclick="exTab('l')">🔗 Link</button><button id="exTC" onclick="exTab('c')">🎼 Ciptaan Sendiri</button></div><div id="exL"><p class="mut" style="font-size:13px;margin:0 0 12px">Tampal pautan laman chord yang tak dijumpai oleh carian. Chord dan lirik disusun automatik.</p><input id="exu" type="url" inputmode="url" placeholder="https://…" autocomplete="off" style="width:100%;padding:15px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);outline:0"><button class="cta" onclick="exGo()" style="margin-top:12px">BUKA LIRIK &amp; CHORD</button><div id="exm" class="mut" style="margin-top:12px;font-size:13px"></div></div><div id="exC" class="hide"><div class="exh"><span id="exCs" class="mut"></span><button class="exr" onclick="cipLoad(1)" aria-label="Muat semula senarai">⟳</button></div><div id="exCl"></div></div></section><section id="tl" class="hide">
<div class="seg"><button id="tbT" class="on" onclick="tlTab('t')">🎸 Tuner</button><button id="tbM" onclick="tlTab('m')">⏱ Metronome</button></div>
<div id="pT"><div class="seg" id="sM"><button data-m="elec" class="on">Elektrik</button><button data-m="acou">Akustik</button><button data-m="bass">Bass</button><button data-m="kb">🎹 Keyboard</button></div>
<div class="seg" id="sU"><button data-u="dg" class="on">Digital</button><button data-u="an">Analog / Strobe</button></div>
<div class="card"><canvas id="cv" width="640" height="360" class="hide" style="width:100%;max-width:440px"></canvas>
<div id="dgp"><div class="nn" id="tn">--</div><div id="cbar"><i id="cm"></i></div><div id="th" class="mut">Petik tali gitar…</div></div><div id="tc" class="chips"></div></div>
<button class="cta" id="tGo" onclick="tunerToggle()">🎤 MULA TUNE</button></div>
<div id="pM" class="hide"><div class="card"><div style="font-size:72px;font-weight:900" id="lb">100</div><div class="mut">BPM</div>
<div class="grp" style="margin:12px 0"><button onclick="lbSet(-1)">−</button><input id="lsl" type="range" min="40" max="220" value="100" oninput="lbSet(0,+this.value)" style="flex:1;accent-color:var(--ac)"><button onclick="lbSet(1)">+</button></div>
<div class="seg" id="lTs"></div><div class="seg" id="lSn"></div><div id="ld" class="dts"></div><button class="cta" id="lGo" onclick="lmToggle()">▶ MAIN</button></div>
<div class="card"><b>DELAY CALCULATOR</b><table id="dly"></table></div></div></section>`);

/* ---- navigasi + gestur ---- */
let stk=[];
function show(v){const pv=vw;vw=v;document.body.classList.toggle("song",v=="song");
 $("menu").classList.toggle("hide",v!="menu");$("sv").classList.toggle("hide",v!="song");$("tl").classList.toggle("hide",v!="tools");$("ex").classList.toggle("hide",v!="ex");
 $("bk").classList.toggle("hide",stk.length<2);if(v!="tools")toolsOff();if(v!="song")ytClose();if(v!="song"&&auto)togAuto();if(v=="song"&&pv!="song")resetFx();dotsVis();if(v!="song")scrollTo(0,0)}
function nav(v){if(stk[stk.length-1]==v)return;stk.push(v);history.pushState(null,"");show(v)}
function view(v){if(stk.length)nav(v);else{stk=[v];history.pushState(null,"");show(v)}}
const ov=()=>["dr","sp","cp","znp","zs"].some(i=>$(i)&&$(i).classList.contains("o"));
function closeOv(){drawer(0);spanel(0);popup(0);if(typeof mzNP=="function"){mzNP(0);mzSheet(0)}}
function swipeBack(){if(ov())closeOv();else history.back()}
addEventListener("popstate",()=>{if(!role)return;if(document.body.classList.contains("zdark")){history.pushState(null,"");return}if(ov()){closeOv();history.pushState(null,"");return}
 if(stk.length>1){stk.pop();show(stk[stk.length-1])}else if(typeof mzBack=="function"&&role=="music"&&mzBack())history.pushState(null,"");else goHome()});
let spT=0;
function spanel(o){$("sp").classList.toggle("o",!!o);$("sbd").classList.toggle("o",!!o);if(o){spT=Date.now();ui();metUI();$("fsz").textContent=size;placeSP()}}
function popup(o){$("cp").classList.toggle("o",!!o)}
let g0=null;
addEventListener("touchstart",e=>{const t=e.touches[0];g0=e.touches.length==1?{x:t.clientX,y:t.clientY,el:e.target}:null},{passive:true});
addEventListener("touchend",e=>{if(!g0)return;const t=e.changedTouches[0],dx=t.clientX-g0.x,dy=t.clientY-g0.y,el=g0.el;g0=null;
 if(!role||document.body.classList.contains("zdark")||Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.5||el.closest("input,canvas"))return;
 const s=$("song");if(el.closest("#song")&&s.scrollWidth>s.clientWidth+2)return;
 if(dx>0)swipeBack()});
document.addEventListener("pointerdown",e=>{const b=e.target.closest("button,.it,.role,.cta");if(!b||b.disabled)return;
 const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement("span");s.className="rp";
 s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);s.onanimationend=()=>s.remove()});
/* ---- kawalan lirik (panel sisi) ---- */
function ui(){$("tAuto").classList.toggle("on",auto);$("tFol").classList.toggle("on",fol);$("tKb").classList.toggle("on",kb.on);$("tDo").classList.toggle("on",kb.solf);$("tSm").classList.toggle("on",kb.simple)}
let autoAcc=0;function togAuto(){auto=!auto;clearInterval(timer);autoAcc=0;timer=auto?setInterval(()=>{autoAcc+=.12*Math.pow(+$("spd").value,1.25);const n=Math.floor(autoAcc);if(n>0){scrollBy(0,n);autoAcc-=n}},50):0;ui()}
function togFol(){fol=!fol;lastP=0;ui()}
function fs(n){size=Math.min(42,Math.max(12,size+n*2));L.fs=size;$("song").style.fontSize=size+"px";$("fsz").textContent=size}
$("fsz").textContent=size;
/* ---- rajah chord ---- */
const OPEN={C:"x32010",D:"xx0232",E:"022100",G:"320003",A:"x02220",Am:"x02210",Dm:"xx0231",Em:"022000",E7:"020100",A7:"x02020",D7:"xx0212",G7:"320001",B7:"x21202",C7:"x32310",Cmaj7:"x32000",Fmaj7:"xx3210",Dmaj7:"xx0222",Amaj7:"x02120",Gmaj7:"320002",Em7:"020000",Am7:"x02010",Dm7:"xx0211",Asus2:"x02200",Asus4:"x02230",Dsus2:"xx0230",Dsus4:"xx0233",Esus4:"022200"};
const TE={"":[0,2,2,1,0,0],m:[0,2,2,0,0,0],7:[0,2,0,1,0,0],m7:[0,2,0,0,0,0],maj7:[0,2,1,1,0,0],sus4:[0,2,2,2,0,0],5:[0,2,2,"x","x","x"]};
const TA={"":["x",0,2,2,2,0],m:["x",0,2,2,1,0],7:["x",0,2,0,2,0],m7:["x",0,2,0,1,0],maj7:["x",0,2,1,2,0],sus2:["x",0,2,2,0,0],sus4:["x",0,2,2,3,0],dim:["x",0,1,2,1,"x"],5:["x",0,2,2,"x","x"]};
function shape(c){const m=c.match(/^([A-G][#b]?)([^\/]*)/);if(!m)return null;const r=N.indexOf(F[m[1]]||m[1]);if(r<0)return null;
 let q=m[2].replace(/^min/,"m").replace(/^M7$/,"maj7"),ap=0;
 if(!(q in TA)&&!(q in TE)){ap=1;q=/^dim/.test(q)?"dim":/^m(?!aj)/.test(q)?"m":""}
 const nm=N[r]+q;if(OPEN[nm])return{f:OPEN[nm].split("").map(x=>x=="x"?x:+x),ap};
 const fe=(r-4+12)%12,fa=(r-9+12)%12,useE=TE[q]&&(!TA[q]||fe<=fa),b=useE?fe:fa,t=useE?TE[q]:TA[q];
 return t?{f:t.map(x=>x=="x"?x:x+b),ap}:null}
function diag(f){const nz=f.filter(x=>x!="x"&&x>0),mx=Math.max(0,...nz),mn=nz.length?Math.min(...nz):1,s0=mx>5?mn:1,x0=30,y0=40,dx=24,dy=30;
 let s=`<svg viewBox="0 0 180 210" width="200">`;
 for(let i=0;i<6;i++)s+=`<line x1="${x0+i*dx}" y1="${y0}" x2="${x0+i*dx}" y2="${y0+5*dy}" stroke="#888" stroke-width="1.5"/>`;
 for(let j=0;j<=5;j++)s+=`<line x1="${x0}" y1="${y0+j*dy}" x2="${x0+5*dx}" y2="${y0+j*dy}" stroke="#888" stroke-width="${j==0&&s0==1?4:1.5}"/>`;
 if(s0>1)s+=`<text x="2" y="${y0+dy*.65}" fill="#35e8d4" font-size="14">${s0}fr</text>`;
 const bs=f.map((x,i)=>x==mn&&mn>0?i:-1).filter(i=>i>=0);
 if(mn>0&&bs.length>=3&&nz.length>=4)s+=`<rect x="${x0+bs[0]*dx-8}" y="${y0+(mn-s0+.5)*dy-8}" width="${(bs[bs.length-1]-bs[0])*dx+16}" height="16" rx="8" fill="#3d8bff"/>`;
 f.forEach((x,i)=>{const cx=x0+i*dx;if(x=="x")s+=`<text x="${cx}" y="${y0-12}" fill="#888" font-size="16" text-anchor="middle">×</text>`;
  else if(x==0)s+=`<circle cx="${cx}" cy="${y0-16}" r="6" fill="none" stroke="#888" stroke-width="2"/>`;
  else s+=`<circle cx="${cx}" cy="${y0+(x-s0+.5)*dy}" r="9" fill="#3d8bff"/>`});return s+"</svg>"}
document.addEventListener("click",e=>{const c=e.target.closest(".cd");if(!c)return;const n=c.dataset.c,s=shape(n);if(kb.on)return kbPop(n);
 $("cpn").textContent=n;$("cpd").innerHTML=s?diag(s.f):'<p class="mut">Rajah tiada</p>';$("cpa").textContent=s&&s.ap?"≈ versi asas bagi chord ini":"";if(s)gtPlay(s.f);popup(1)});
/* ---- audio + metronome ---- */
let AX,snd=L.sn||"klik",met=null,off=0,metShow=false,metSnd=false,lastN=-1;
function ac(){AX=AX||new(window.AudioContext||window.webkitAudioContext)();if(AX.state=="suspended")AX.resume();return AX}
function click(acc,t){const A=ac(),T=t||A.currentTime,o=A.createOscillator(),g=A.createGain();let d=.05;
 if(snd=="klik"){o.type="square";o.frequency.value=acc?1500:1000}
 else if(snd=="kayu"){o.type="sine";o.frequency.value=acc?900:600;d=.1}
 else{o.type="triangle";o.frequency.setValueAtTime(acc?220:160,T);o.frequency.exponentialRampToValueAtTime(50,T+.12);d=.15}
 g.gain.setValueAtTime(acc?.9:.55,T);g.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(g);g.connect(A.destination);o.start(T);o.stop(T+d)}
const dotsVis=()=>$("dots").classList.toggle("hide",!(metShow&&met&&vw=="song"));
function metUI(){const m=met||{bpm:100,ts:4,play:false};
 $("mBpm").textContent=m.bpm;$("mSl").value=m.bpm;$("mPlay").textContent=m.play?"⏸ HENTI":"▶ MAIN";
 $("mTs").innerHTML=[1,2,3,4].map(n=>`<button class="chp ${m.ts==n?"on":""}" onclick="metSet({ts:${n}})">${n}/4</button>`).join("");
 $("mInfo").textContent=met?`Leader: ${m.bpm} BPM · ${m.ts}/4 · ${m.play?"Main":"Henti"}`:"Metronome leader belum aktif";
 $("tShow").classList.toggle("on",metShow);$("tSnd").classList.toggle("on",metSnd);
 $("dots").innerHTML=Array.from({length:m.ts},(_,i)=>`<i class="${i?"":"a"}"></i>`).join("");lastN=-1;dotsVis()}
function metSet(p){if(role!="leader")return;met={bpm:100,ts:4,play:false,t0:0,...met,...p};
 if(met.play&&("play" in p||"bpm" in p||"ts" in p))met.t0=Date.now()+off;
 fetch("/api/sync",{method:"POST",body:JSON.stringify({lid:myId,met})});metUI()}
const metBpm=n=>metSet({bpm:Math.min(220,Math.max(40,(met?met.bpm:100)+n))});
function metToggle(k){if(k=="show"){metShow=!metShow;L.ms=metShow?1:0}else{metSnd=!metSnd;L.mz=metSnd?1:0;if(metSnd)ac()}metUI()}
function syncMet(d,a){if(d.now){const o=d.now-(a+Date.now())/2;off=off?off*.6+o*.4:o}
 if(d.met&&(role=="mate"||!met)&&JSON.stringify(d.met)!=JSON.stringify(met)){met=d.met;metUI()}}
function tick(){requestAnimationFrame(tick);if(!met||!met.play||!(metShow||metSnd)||vw!="song")return;
 const e=Date.now()+off-met.t0;if(e<0)return;const n=Math.floor(e/(60000/met.bpm));if(n==lastN)return;lastN=n;const b=n%met.ts;
 document.querySelectorAll("#dots i").forEach((x,i)=>x.classList.toggle("on",i==b));if(metSnd)click(b==0)}
tick();metUI();
/* ---- Tools: metronome tempatan + delay ---- */
let mb=100,mts=4,mrun=0,mTm,mNext,mBeat=0;
function dly(){const q=60000/mb;$("dly").innerHTML=[["1/2",2],["1/4",1],["1/8",.5],["1/8 bertitik",.75],["1/8 triplet",1/3],["1/16",.25]].map(([n,k])=>`<tr><td>${n}</td><td>${(q*k).toFixed(1)} ms</td><td>${(1000/(q*k)).toFixed(2)} Hz</td></tr>`).join("")}
function lbSet(d,a){mb=a||Math.min(220,Math.max(40,mb+d));$("lb").textContent=mb;$("lsl").value=mb;dly()}
function lmUI(){$("lTs").innerHTML=[1,2,3,4].map(n=>`<button data-t="${n}" class="${n==mts?"on":""}">${n}/4</button>`).join("");
 $("lSn").innerHTML=[["klik","Klik"],["kayu","Kayu"],["drum","Drum"]].map(([k,n])=>`<button data-s="${k}" class="${k==snd?"on":""}">${n}</button>`).join("");
 $("ld").innerHTML=Array.from({length:mts},(_,i)=>`<i class="${i?"":"a"}"></i>`).join("")}
function lmToggle(){if(mrun){mrun=0;clearInterval(mTm);$("lGo").textContent="▶ MAIN";$("ld").querySelectorAll("i").forEach(i=>i.classList.remove("on"));return}
 const A=ac();mrun=1;mBeat=0;mNext=A.currentTime+.06;$("lGo").textContent="⏹ HENTI";
 mTm=setInterval(()=>{while(mNext<A.currentTime+.12){const b=mBeat;click(b==0,mNext);
  setTimeout(()=>{if(mrun)$("ld").querySelectorAll("i").forEach((x,i)=>x.classList.toggle("on",i==b))},Math.max(0,(mNext-A.currentTime)*1000));mBeat=(mBeat+1)%mts;mNext+=60/mb}},25)}
$("lTs").onclick=e=>{const b=e.target.closest("[data-t]");if(b){mts=+b.dataset.t;mBeat=0;lmUI()}};
$("lSn").onclick=e=>{const b=e.target.closest("[data-s]");if(b){snd=b.dataset.s;L.sn=snd;lmUI();click(true)}};
lmUI();dly();
function tlTab(t){$("pT").classList.toggle("hide",t!="t");$("pM").classList.toggle("hide",t!="m");$("tbT").classList.toggle("on",t=="t");$("tbM").classList.toggle("on",t=="m");if(t!="t")tunerStop()}
/* ---- Tools: tuner ---- */
const TG={elec:[["E2",82.41],["A2",110],["D3",146.83],["G3",196],["B3",246.94],["E4",329.63]],bass:[["E1",41.2],["A1",55],["D2",73.42],["G2",98]]};TG.acou=TG.elec;
let tu={on:0,mode:"elec",ui:"dg",c:0,needle:0,idle:1,name:"--",str:-1,seen:0,t:0,ls:-2};
function tuChips(){if(tu.mode=="kb"){$("tc").innerHTML='<div id="tpk" style="width:100%;margin-top:6px"></div>';tu.ls=-2;paintKbT(-1);return}$("tc").innerHTML=TG[tu.mode].map((s,i)=>`<span class="chp" id="tc${i}">${s[0]}</span>`).join("");tu.ls=-2}
$("sM").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;tu.mode=b.dataset.m;[...$("sM").children].forEach(x=>x.classList.toggle("on",x==b));tuChips()};
$("sU").onclick=e=>{const b=e.target.closest("[data-u]");if(!b)return;tu.ui=b.dataset.u;[...$("sU").children].forEach(x=>x.classList.toggle("on",x==b));$("cv").classList.toggle("hide",tu.ui!="an");$("dgp").classList.toggle("hide",tu.ui=="an")};
tuChips();
async function tunerToggle(){if(tu.on)return tunerStop();
 try{const A=ac(),s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),an=A.createAnalyser();an.fftSize=4096;
  A.createMediaStreamSource(s).connect(an);Object.assign(tu,{on:1,s,an,buf:new Float32Array(4096),seen:0});$("tGo").textContent="⏹ HENTI";tloop()}
 catch(e){alert("Tidak dapat akses mikrofon. Benarkan kebenaran mikrofon untuk laman ini.")}}
function tunerStop(){tu.on=0;if(tu.s)tu.s.getTracks().forEach(t=>t.stop());tu.s=null;tu.idle=1;$("tGo").textContent="🎤 MULA TUNE"}
function toolsOff(){tunerStop();if(mrun)lmToggle()}
function pitch(){const b=tu.buf,bass=tu.mode=="bass";tu.an.getFloatTimeDomainData(b);let r=0;for(let i=0;i<4096;i+=4)r+=b[i]*b[i];
 if(Math.sqrt(r/1024)<(bass?.01:tu.mode=="acou"?.015:.008))return 0;
 const sr=ac().sampleRate/2,x=new Float32Array(2048);for(let i=0;i<2048;i++)x[i]=(b[2*i]+b[2*i+1])/2;
 const lo=bass?28:tu.mode=="kb"?60:70,hi=bass?150:tu.mode=="kb"?1100:420,minL=Math.floor(sr/hi),maxL=Math.floor(sr/lo),n=2048-maxL-2,c=new Float32Array(maxL+3);let mx=0;
 for(let l=minL;l<=maxL+1;l++){let s=0;for(let i=0;i<n;i++)s+=x[i]*x[i+l];c[l]=s;if(l<=maxL&&s>mx)mx=s}
 if(mx<=0)return 0;let l=minL+1;for(;l<=maxL;l++)if(c[l]>.9*mx&&c[l]>=c[l-1]&&c[l]>=c[l+1])break;if(l>maxL)return 0;
 const y1=c[l-1],y2=c[l],y3=c[l+1],den=y1-2*y2+y3;return sr/(l+(den?.5*(y1-y3)/den:0))}
function tloop(){if(!tu.on)return;requestAnimationFrame(tloop);const now=performance.now();
 if(now-tu.t>50){tu.t=now;const f=pitch();
  if(f&&tu.mode=="kb"){const m=69+12*Math.log2(f/440),n=Math.round(m);tu.c=(m-n)*100;tu.str=n;tu.name=nname(n);tu.seen=now;tu.idle=0}else if(f){const T=TG[tu.mode];let bi=0,bd=1e9;T.forEach((s,i)=>{const d=Math.abs(1200*Math.log2(f/s[1]));if(d<bd){bd=d;bi=i}});
   tu.c=1200*Math.log2(f/T[bi][1]);tu.str=bi;tu.name=T[bi][0];tu.seen=now;tu.idle=0}else if(now-tu.seen>800)tu.idle=1}
 tu.needle+=((tu.idle?0:tu.c)-tu.needle)*.22;paintTu()}
function paintTu(){const ok=!tu.idle&&Math.abs(tu.c)<5,c=Math.max(-50,Math.min(50,tu.needle)),s=tu.idle?-1:tu.str;
 if(tu.ui=="an")drawAn(ok,c);else{$("tn").textContent=tu.idle?"--":tu.name;$("tn").style.color=ok?"#2ee66b":"";$("cm").style.left=(50+c)+"%";
  $("th").textContent=tu.idle?"Petik tali gitar…":ok?"✔ TEPAT":tu.c<0?"Rendah — tala NAIK ↑ ("+Math.round(tu.c)+"¢)":"Tinggi — tala TURUN ↓ (+"+Math.round(tu.c)+"¢)"}
 if(tu.ls!=s){tu.ls=s;if(tu.mode=="kb")paintKbT(s);else TG[tu.mode].forEach((_,i)=>{const e=$("tc"+i);if(e)e.classList.toggle("on",i==s)})}}
function drawAn(ok,n){const cv=$("cv"),g=cv.getContext("2d"),w=cv.width,h=cv.height,cx=w/2,cy=h-40,R=h-80;g.clearRect(0,0,w,h);g.textAlign="center";
 for(let i=-5;i<=5;i++){const a=(-90+i*12)*Math.PI/180,l=i%5==0?34:20;g.strokeStyle=i==0?"#2ee66b":"#666";g.lineWidth=i==0?6:3;g.beginPath();
  g.moveTo(cx+Math.cos(a)*(R-l),cy+Math.sin(a)*(R-l));g.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);g.stroke()}
 g.fillStyle="#8b8b99";g.font="bold 40px system-ui";g.fillText("♭",cx-R*.95,cy-R*.35);g.fillText("♯",cx+R*.95,cy-R*.35);
 const a=(-90+n*1.2)*Math.PI/180,col=ok?"#2ee66b":"#3d8bff";g.strokeStyle=col;g.shadowColor=col;g.shadowBlur=ok?32:10;g.lineWidth=7;g.lineCap="round";
 g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*(R-12),cy+Math.sin(a)*(R-12));g.stroke();g.shadowBlur=0;
 g.fillStyle=col;g.beginPath();g.arc(cx,cy,12,0,7);g.fill();g.fillStyle=ok?"#2ee66b":"#f4f4f7";g.font="bold 54px system-ui";g.fillText(tu.idle?"--":tu.name,cx,cy-R*.3)}
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});

/* ---- butang terapung boleh alih + pop-out tetapan compact ---- */
function placeSP(){const s=$("sp"),b=$("fb2").getBoundingClientRect(),w=s.offsetWidth,h=s.offsetHeight;
 const x=Math.min(innerWidth-w-8,Math.max(8,b.right-w));let y=b.bottom+10;if(y+h>innerHeight-80)y=Math.max(8,b.top-h-10);s.style.left=x+"px";s.style.top=y+"px"}
$("sp").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;
 [...b.parentNode.children].forEach(x=>x.classList.toggle("on",x==b));["a","b","c","d"].forEach(k=>$("p"+k).classList.toggle("hide",k!=b.dataset.p));placeSP()});
let fbReset=()=>{};
(()=>{const b=$("fb2");let p=JSON.parse(L.fbp||"null")||{x:innerWidth-70,y:innerHeight-230},d=null;
 const put=()=>{p.x=Math.min(innerWidth-56,Math.max(4,p.x));p.y=Math.min(innerHeight-130,Math.max(4,p.y));b.style.left=p.x+"px";b.style.top=p.y+"px"};put();addEventListener("resize",put);fbReset=()=>{p.x=innerWidth-64;p.y=30;put()};
 b.addEventListener("pointerdown",e=>{d={x:e.clientX,y:e.clientY,px:p.x,py:p.y,m:0};b.setPointerCapture(e.pointerId)});
 b.addEventListener("pointermove",e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.abs(dx)+Math.abs(dy)>8)d.m=1;if(d.m){p.x=d.px+dx;p.y=d.py+dy;put()}});
 b.addEventListener("pointerup",()=>{if(!d)return;if(d.m){L.fbp=JSON.stringify(p);b._mv=1;setTimeout(()=>b._mv=0,80)}d=null});
 b.addEventListener("click",()=>{if(b._mv)return;spanel(!$("sp").classList.contains("o"))});
 b.addEventListener("pointercancel",()=>{d=null})})();
/* ---- sejarah di menu utama: bintang & hati read-only, delete sahaja ---- */
const rst=n=>'<span class="st ro">'+[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}">★</i>`).join("")+"</span>";
function lists(){const h=[...lib].sort((a,b)=>b.t-a.t).slice(0,30);
 $("hist").innerHTML=h.length?h.map(s=>`<div class="it lib ro" data-u="${esc(s.url)}"><div class="tt"><b>${esc(clean(s.title))}</b>${rst(s.rating||0)}</div><span class="hf ${s.fav?"on":""}">${s.fav?"♥":"♡"}</span><button class="mini" data-a="d">🗑</button></div>`).join(""):'<div class="mut">Belum ada sejarah. Tekan Cari untuk mula.</div>';
 if(drMode=="f"&&$("dr").classList.contains("o"))showFavs()}

/* ---- Lagu YouTube auto: bar audio + 3 pilihan (tiada video dipaparkan) ---- */
const dec=s=>{const x=document.createElement("textarea");x.innerHTML=s;return x.value};
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
let ytR=[],ytp=null,ytTm=0,ytDrag=0,ytCur=0,ytUrl="",ad={on:false,run:0};
$("rate").insertAdjacentHTML("afterend",`<div id="yt"><div class="yb"><button id="mpp" onclick="ytPP()">▶</button><div class="mm"><div id="mtt"></div><div class="ms"><span id="mcur">0:00</span><input id="mseek" type="range" min="0" max="100" value="0" step="1"><span id="mdur">0:00</span></div></div></div><div id="yl"></div><div id="yv"></div></div>`);
{const k=$("mseek");k.addEventListener("input",()=>{ytDrag=1;$("mcur").textContent=fmt(+k.value)});k.addEventListener("change",()=>{if(ytp)ytp.seekTo(+k.value,true);ytDrag=0})}
{const r0=render;render=function(){r0();if(st&&st.url!=ytUrl){ytUrl=st.url;ytClose();ytAuto()}}}
const ytApi=()=>new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=no;window.onYouTubeIframeAPIReady=ok;document.head.appendChild(s)});
function ytPP(){if(ytp)ytp.getPlayerState()==1?ytp.pauseVideo():ytp.playVideo()}
function ytTick(){if(!ytp||!ytp.getCurrentTime)return;const c=ytp.getCurrentTime(),d=ytp.getDuration();$("mpp").textContent=ytp.getPlayerState()==1?"⏸":"▶";
 if(!ytDrag){$("mseek").max=d||100;$("mseek").value=c;$("mcur").textContent=fmt(c)}$("mdur").textContent=fmt(d)}
async function ytAuto(){const u=st&&st.url;if(!u||st.own)return;
 const q=clean(st.title).replace(/\(ver\s*\d+\)/ig,"").replace(/\s+/g," ").trim().toLowerCase(),C=JSON.parse(L.yc||"{}");
 try{if(!C[q]){const r=await fetch("/api/yt?q="+encodeURIComponent(q));if(!r.ok)return;C[q]=await r.json();const k=Object.keys(C);if(k.length>40)delete C[k[0]];L.yc=JSON.stringify(C)}
  if(!st||st.url!=u||!C[q].length)return;ytR=C[q];$("yt").classList.add("o");ytPlay(0,role!="mate")}catch{}}
async function ytPlay(i,go){const v=ytR[i];ytCur=i;adStop();$("mtt").textContent=dec(v.title);
 $("yl").innerHTML=ytR.map((x,j)=>`<button class="${j==i?"on":""}" onclick="ytPlay(${j},1)"><img src="${esc(x.th||"")}" alt=""><span>${esc(dec(x.title))}</span></button>`).join("");
 try{await ytApi()}catch{return}
 if(ytp){try{ytp.destroy()}catch{}ytp=null}
 $("yv").innerHTML='<div id="ytp"></div>';
 ytp=new YT.Player("ytp",{videoId:v.id,width:"320",height:"180",playerVars:{autoplay:go?1:0,playsinline:1,rel:0}});
 clearInterval(ytTm);ytTm=setInterval(ytTick,500);if(ad.on)adStart()}
function ytClose(){clearInterval(ytTm);adStop();if(ytp){try{ytp.destroy()}catch{}ytp=null}$("yt").classList.remove("o");$("yv").innerHTML=""}
/* ---- halaman utama, navigasi peranan, External Link ---- */
function goHome(){location.reload()}
$("logo").onclick=goHome;
async function push(){render();if(role!="leader")return;const r=await fetch("/api/sync",{method:"POST",body:JSON.stringify({lid:myId,state:st})});if(r.status==403)lost()}
function resetFx(){metShow=false;metSnd=false;if(auto)togAuto();ad.on=false;adStop();$("adc").checked=false;adUI("off");
 if(role=="leader"&&met&&met.play)metSet({play:false});metUI();fbReset()}
async function go(r){
 if(r=="leader"){try{const x=await fetch("/api/sync",{method:"POST",body:JSON.stringify({claim:1,lid:myId})});
  if(!x.ok){alert(await x.text());return}lib=await(await fetch("/api/lib")).json()}catch(e){alert("⚠️ "+e);return}}
 role=r;document.body.classList.add(r);$("home").classList.add("hide");$("app").classList.remove("hide");lock();
 if(r=="leader"){["fb","cnt"].forEach(i=>$(i).classList.remove("hide"));lists();view("menu")}
 else if(r=="mate"){$("ttl").textContent="Menunggu leader…";view("song")}
 else view(r=="tools"?"tools":"ex");
 ui();if(r=="leader"||r=="mate")poll(++pgen)}
$("exu").addEventListener("keydown",e=>{if(e.key=="Enter")exGo()});
async function exGo(){const u=$("exu").value.trim();if(!/^https?:\/\//i.test(u)){$("exm").textContent="Tampal pautan penuh yang bermula dengan https://";return}
 $("exm").textContent="Memuatkan…";
 try{const r=await fetch("/api/chord?url="+encodeURIComponent(u));if(!r.ok)throw new Error(await r.text());const d=await r.json();
  $("exm").textContent="";st={title:d.title,url:d.url,text:d.text,tr:0};nav("song");render();scrollTo(0,0)}
 catch(e){$("exm").textContent="⚠️ "+e.message}}
/* ---- auto detect BPM & KEY melalui mikrofon (leader sahaja) ---- */
//#pure-start
const KM=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],Kn=[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
function keyOf(ch){const cor=(a,b)=>{const ma=a.reduce((x,y)=>x+y)/12,mb2=b.reduce((x,y)=>x+y)/12;let n=0,da=0,db=0;for(let i=0;i<12;i++){n+=(a[i]-ma)*(b[i]-mb2);da+=(a[i]-ma)**2;db+=(b[i]-mb2)**2}return n/Math.sqrt(da*db||1)};
 let best={s:-2};for(let k=0;k<12;k++)for(const mn of[0,1]){const p=mn?Kn:KM,rot=Array.from({length:12},(_,i)=>p[(i-k+12)%12]),s=cor(Array.from(ch),rot);if(s>best.s)best={pc:k,mn,s}}return best}
function bpmOf(env,dt){const o=[];for(let i=1;i<env.length;i++)o.push(Math.max(0,env[i]-env[i-1]));
 const m=o.reduce((a,b)=>a+b,0)/(o.length||1);for(let i=0;i<o.length;i++)o[i]-=m;let best=0,bs=-1e9;
 for(let b=70;b<=180;b+=.5){const lag=60/(b*dt);let s=0,c=0;for(let i=0;i+lag+1<o.length;i++){const j=Math.floor(i+lag),f=i+lag-j;s+=o[i]*(o[j]*(1-f)+o[j+1]*f);c++}
  s=c?s/c:0;s*=Math.exp(-Math.pow(Math.log2(b/110),2)/(2*.81));if(s>bs){bs=s;best=b}}return best}
//#pure-end
function chartChroma(text){const c=new Float64Array(12);text.split("\n").forEach(l=>{const tk=l.trim().split(/\s+/);if(l.trim()&&tk.every(isCh))tk.forEach(x=>{const m=x.match(/^([A-G][#b]?)(m(?!aj))?/);if(!m)return;const r=N.indexOf(F[m[1]]||m[1]);if(r<0)return;c[r]+=1;c[(r+(m[2]?3:4))%12]+=.7;c[(r+7)%12]+=.8})});return c}
function adUI(s,b,k){const e=$("adt");e.className=s;e.textContent=s=="busy"?"Auto Detect: TEMPO & KEY…":s=="ok"?`✔ ${b} BPM · KEY ${k}`:s=="off"?"Auto Detect: TEMPO & KEY":"⚠ "+b}
function adToggle(on){ad.on=on;if(on){adUI("busy");adStart()}else{adStop();adUI("off")}}
async function adStart(){if(role!="leader"||!ad.on||ad.run||!st)return;ad.run=1;adUI("busy");
 try{const A=ac(),s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
  if(!ad.run){s.getTracks().forEach(x=>x.stop());return}
  const src=A.createMediaStreamSource(s),an=A.createAnalyser(),sp=A.createScriptProcessor(512,1,1),z=A.createGain(),sr=A.sampleRate,bw=sr/8192,dt=512/sr,fb=new Float32Array(4096);
  an.fftSize=8192;an.smoothingTimeConstant=0;z.gain.value=0;src.connect(an);src.connect(sp);sp.connect(z);z.connect(A.destination);
  Object.assign(ad,{s,src,an,sp,z,env:[],chr:new Float64Array(12),aud:0,go:0,loud:0});
  sp.onaudioprocess=e=>{const x=e.inputBuffer.getChannelData(0);let q=0;for(let i=0;i<x.length;i++)q+=x[i]*x[i];q/=x.length;ad.loud=q>1.6e-5;
   if(ad.loud)ad.go=1;if(!ad.go)return;ad.env.push(Math.log(q+1e-9));if(ad.loud)ad.aud+=dt};
  ad.iv=setInterval(()=>{if(!ad.loud)return;an.getFloatFrequencyData(fb);const c=new Float64Array(12);let sum=0;
   for(let k=Math.ceil(65/bw);k<2200/bw;k++){const m=Math.pow(10,fb[k]/20),pc=(Math.round(12*Math.log2(k*bw/440)+69)%12+12)%12;c[pc]+=m;sum+=m}
   if(sum>0)for(let i=0;i<12;i++)ad.chr[i]+=c[i]/sum;
   if(ad.aud>=14){const env=ad.env,chr=ad.chr;adStop();adDone(bpmOf(env,dt),keyOf(chr))}},250);
  ad.to=setTimeout(()=>{if(ad.run){adStop();adUI("err","Tiada bunyi dikesan. Guna speaker, bukan earphone.")}},90000)}
 catch(e){ad.run=0;adUI("err","Mikrofon tak dapat diakses")}}
function adStop(){ad.run=0;clearInterval(ad.iv);clearTimeout(ad.to);try{if(ad.sp)ad.sp.onaudioprocess=null;if(ad.src)ad.src.disconnect();if(ad.sp)ad.sp.disconnect();if(ad.z)ad.z.disconnect()}catch{}
 if(ad.s)ad.s.getTracks().forEach(x=>x.stop());ad.s=ad.src=ad.sp=ad.z=null}
function adDone(bpm,key){if(!st)return;const b=Math.round(bpm),kn=N[key.pc]+(key.mn?"m":""),cm=keyOf(chartChroma(st.text)),rel=k=>k.mn?(k.pc+3)%12:k.pc,d=(rel(key)-rel(cm)+12)%12;
 st.tr=d>6?d-12:d;push();metSet({bpm:b});lbSet(0,b);adUI("ok",b,kn)}

/* ---- Mod Keyboard: chord sheet di atas lirik, chord berwarna, pop-up piano + nombor jari, tuner keyboard ---- */
let kb={on:L.kb=="1",solf:L.kn=="1",simple:L.ks=="1",cols:{},cur:null};
//#kb-start
const WH=[0,2,4,5,7,9,11],SOL=["Do","Do#","Re","Re#","Mi","Fa","Fa#","Sol","Sol#","La","La#","Si"],KC=["#35e8d4","#ff5fa8","#ffc22e","#3d8bff","#b061ff","#2ee66b","#ff8a3d","#6ae0ff"];
const KI={"":[0,4,7],m:[0,3,7],dim:[0,3,6],aug:[0,4,8],sus2:[0,2,7],sus4:[0,5,7],5:[0,7],6:[0,4,7,9],m6:[0,3,7,9],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],mmaj7:[0,3,7,11],m7b5:[0,3,6,10],dim7:[0,3,6,9],aug7:[0,4,8,10],"7sus4":[0,5,7,10],add9:[0,4,7,2],madd9:[0,3,7,2],9:[4,7,10,2],m9:[3,7,10,2],maj9:[4,7,11,2],11:[7,10,2,5],m11:[3,7,10,5],13:[4,10,2,9]};
const nn=p=>(kb.solf?SOL:N)[((p%12)+12)%12],nname=n=>nn(n)+(Math.floor(n/12)-1);
function kbQ(q){q=q.replace(/[()\s]/g,"").replace(/^min/,"m").replace(/^M(?=\d)/,"maj").replace(/^Δ/,"maj");
 if(/^dim7/.test(q))return"dim7";if(/^(dim|o)/.test(q))return"dim";if(/^(m7b5|ø)/.test(q))return"m7b5";
 if(/^(aug|\+)7/.test(q))return"aug7";if(/^(aug|\+)/.test(q))return"aug";
 if(/^m(maj|M)7/.test(q))return"mmaj7";if(/^maj(9|11|13)/.test(q))return"maj9";if(/^maj/.test(q))return"maj7";
 if(/^sus2/.test(q))return"sus2";if(/^7sus/.test(q))return"7sus4";if(/^sus/.test(q))return"sus4";if(q=="5")return"5";
 if(/^m(11|13)/.test(q))return"m11";if(/^m9/.test(q))return"m9";if(/^m6/.test(q))return"m6";if(/^madd9/.test(q))return"madd9";if(/^m7/.test(q))return"m7";if(/^m/.test(q))return"m";
 if(/^13/.test(q))return"13";if(/^11/.test(q))return"11";if(/^9/.test(q))return"9";if(/^7/.test(q))return"7";if(/^6/.test(q))return"6";if(/^add(9|2)/.test(q))return"add9";return""}
const kbSimple=q=>/^m(?!aj)|^mmaj/.test(q)?(/^dim|^m7b5/.test(q)?"dim":"m"):/^dim/.test(q)?"dim":/^aug/.test(q)?"aug":/sus/.test(q)?(q=="sus2"?"sus2":"sus4"):q=="5"?"5":"";
function kbVoice(c){const m=c.match(/^([A-G][#b]?)([^\/]*)(?:\/([A-G][#b]?))?/);if(!m)return null;const r=N.indexOf(F[m[1]]||m[1]);if(r<0)return null;
 let q=kbQ(m[2]);if(kb.simple)q=kbSimple(q);
 const pcs=[...new Set((KI[q]||KI[""]).map(x=>x%12))].sort((a,b)=>a-b).map(x=>(r+x)%12);let best=null;
 for(let k=0;k<pcs.length;k++){const rot=pcs.slice(k).concat(pcs.slice(0,k));let p=60+rot[0];const ns=[p];
  for(let i=1;i<rot.length;i++){p+=((rot[i]-p)%12+12)%12||12;ns.push(p)}
  if(ns[ns.length-1]>79)continue;const sc=Math.abs(ns.reduce((a,b)=>a+b)/ns.length-66);if(!best||sc<best.sc)best={ns,sc}}
 if(!best)best={ns:pcs.map(x=>60+x)};const n=best.ns.length;
 return{notes:best.ns,f:n==2?[1,5]:n==3?[1,3,5]:n==4?[1,2,3,5]:[1,2,3,4,5],bass:m[3]?N.indexOf(F[m[3]]||m[3]):r,name:c,col:kb.cols[c]}}
function kbSvg(v,big,base,span){base=base||60;const W=30,H=104,hi=base+(span||16),P=[];for(let p=base;p<=hi;p++)if(WH.includes(p%12))P.push(p);
 const x=p=>WH.includes(p%12)?P.indexOf(p)*W:P.indexOf(p-1)*W+W-9,col=v.col||"#3d8bff",ix=p=>v.notes.indexOf(p);
 let s=`<svg viewBox="0 0 ${P.length*W} ${H}" width="100%" preserveAspectRatio="none">`;
 P.forEach(p=>{const i=ix(p);s+=`<rect data-p="${p}" x="${x(p)}" y="0" width="${W}" height="${H}" rx="3" fill="${i>=0?col:"#f4f4f7"}" stroke="#222"/>`;
  if(i>=0&&big)s+=`<circle cx="${x(p)+W/2}" cy="62" r="10" fill="#fff"/><text x="${x(p)+W/2}" y="67" text-anchor="middle" font-size="13" font-weight="800" fill="#111">${v.f[i]}</text><text x="${x(p)+W/2}" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${nn(p)}</text>`});
 for(let p=base;p<=hi;p++)if(!WH.includes(p%12)&&P.includes(p-1)&&P.includes(p+1)){const i=ix(p);s+=`<rect data-p="${p}" x="${x(p)}" y="0" width="18" height="62" rx="2" fill="${i>=0?col:"#111"}" stroke="#000"/>`;
  if(i>=0&&big)s+=`<circle cx="${x(p)+9}" cy="22" r="8" fill="#fff"/><text x="${x(p)+9}" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#111">${v.f[i]}</text><text x="${x(p)+9}" y="52" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">${nn(p)}</text>`}
 return s+"</svg>"}
//#kb-end
$("song").insertAdjacentHTML("beforebegin",'<div id="ks" class="hide"></div>');
$("ks").addEventListener("click",e=>{const b=e.target.closest(".kc");if(b)kbPop(b.dataset.k)});
function kbRender(){document.body.classList.toggle("kb",kb.on);$("ks").classList.add("hide");if(!kb.on||!st)return;
 const seen=[];st.text.split("\n").forEach(l=>{const tk=l.trim().split(/\s+/);if(l.trim()&&tk.every(isCh))tk.forEach(x=>{if(/^[|%]/.test(x))return;const n=tr(x,st.tr);if(!seen.includes(n))seen.push(n)})});
 kb.cols={};seen.forEach((n,i)=>kb.cols[n]=KC[i%KC.length]);if(!seen.includes(kb.sel))kb.sel=seen[0];$("song").innerHTML=kbBody();kbPanel();kbMark()}
function kbBody(){const L2=st.text.split("\n"),out=[],isC=l=>l.trim()&&l.trim().split(/\s+/).every(isCh);
 const chip=tok=>{const n=tr(tok,st.tr);return kbVoice(n)?`<span class="km" data-c="${esc(n)}" style="--k:${kb.cols[n]}"><b>${esc(n)}</b></span>`:""};
 for(let i=0;i<L2.length;i++){const l=L2[i];
  if(isC(l)){const toks=[],re=/\S+/g;let m;while((m=re.exec(l)))if(!/^[|%]/.test(m[0]))toks.push({c:m.index,t:m[0]});
   const nx=(L2[i+1]||"").replace(/\s+$/,"");
   if(nx.trim()&&!isC(nx)&&!/^\s*\[.+\]\s*$/.test(nx)){let h="";
    if(!toks.length)h=esc(nx);else{if(toks[0].c>0)h+=`<span class="sg"><span class="km ph"><b>&nbsp;</b></span><span class="tx">${esc(nx.slice(0,toks[0].c))}</span></span>`;
     toks.forEach((k,j)=>{const e=j+1<toks.length?toks[j+1].c:Math.max(nx.length,k.c);h+=`<span class="sg">${chip(k.t)}<span class="tx">${esc(nx.slice(k.c,e))}</span></span>`})}
    out.push(`<div class="ln pr" data-i="${i}">${h}</div>`);i++;continue}
   out.push(`<div class="kl" data-i="${i}">${toks.map(k=>chip(k.t)).join("")}</div>`);continue}
  out.push(/^\s*\[.+\]\s*$/.test(l)?`<div class="ln" data-i="${i}"><span class="h">${esc(l.trim())}</span></div>`:`<div class="ln" data-i="${i}">${esc(l)||" "}</div>`)}
 return out.join("")}
$("song").addEventListener("click",e=>{const b=e.target.closest(".km");if(b)kbSelect(b.dataset.c)});
{const r1=render;render=function(){r1();kbRender()}}
function kbToggle(k){kb[k]=!kb[k];L[{on:"kb",solf:"kn",simple:"ks"}[k]]=kb[k]?"1":"0";ui();render()}
function kbPop(n){const v=kbVoice(n);if(!v)return;kb.cur=v;$("cpn").textContent=n;
 $("cpd").innerHTML=kbSvg(v,true,60,19)+`<p style="margin:10px 0 4px;font-size:14px"><b>Tangan kanan:</b> ${v.notes.map((p,i)=>`${v.f[i]}=${nn(p)}`).join(" · ")}</p><p class="mut" style="margin:0 0 10px;font-size:13px">Tangan kiri: ${nn(v.bass)}</p><button class="chp" style="width:100%" onclick="kbPlay()">🔊 Dengar chord</button>`;
 $("cpa").textContent="Nombor jari: 1 = ibu jari, 5 = kelingking";popup(1)}
function kbNote(p){const A=ac(),t=A.currentTime,f=440*Math.pow(2,(p-69)/12);
 [1,2].forEach((h,j)=>{const o=A.createOscillator(),g=A.createGain();o.type=j?"sine":"triangle";o.frequency.value=f*h;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(j?.07:.22,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+1.4)})}
function kbPlay(){const v=kb.cur;if(v)v.notes.concat([v.bass+48]).forEach(kbNote)}
function gtPlay(f){const A=ac(),T=A.currentTime+.01,sr=A.sampleRate;
 f.forEach((x,i)=>{if(x=="x")return;const fr=440*Math.pow(2,([40,45,50,55,59,64][i]+ +x-69)/12),n=Math.floor(sr*1.8),b=A.createBuffer(1,n,sr),d=b.getChannelData(0),p=Math.max(2,Math.round(sr/fr));
  for(let k=0;k<p;k++)d[k]=Math.random()*2-1;for(let k=p;k<n;k++)d[k]=.5*(d[k-p]+d[k-p+1])*.9965;
  const s=A.createBufferSource(),g=A.createGain();s.buffer=b;g.gain.value=.3;s.connect(g);g.connect(A.destination);s.start(T+i*.04)})}
const paintKbT=n=>{const e=$("tpk");if(e)e.innerHTML=kbSvg({notes:n<0?[]:[n],f:[""],col:"#2ee66b"},false,n<0?60:12*Math.floor(n/12))};
document.body.classList.toggle("kb",kb.on);

/* ---- panel piano tetap di bawah: pilih chord pada lirik, kekunci & nota ditunjuk ---- */
document.body.insertAdjacentHTML("beforeend",'<div id="kp"><div class="kh"><b id="kpn">—</b><span id="kpx" class="mut"></span><button class="chp" onclick="kbPlay()" aria-label="Dengar chord">🔊</button></div><div id="kpd"></div></div>');
function kbPanel(){const v=kb.sel&&kbVoice(kb.sel);kb.cur=v||null;const n=$("kpn");n.textContent=v?kb.sel:"—";n.style.color=v?kb.cols[kb.sel]:"";
 $("kpx").textContent=v?v.notes.map(nn).join(" · "):"Tekan chord pada lirik";$("kpd").innerHTML=kbSvg(v||{notes:[],f:[]},true,60,19)}
function kbMark(){}
function kbSelect(c){kb.sel=c;kbPanel();kbPlay()}

$("kpd").addEventListener("pointerdown",e=>{const r=e.target.closest("[data-p]");if(r)kbNote(+r.dataset.p)});
/* ---- Part: baca seluruh lagu, kesan intro / verse / pre-chorus / chorus / bridge / outro ---- */
//#sec-start
const isCL=l=>!!l.trim()&&l.trim().split(/\s+/).every(isCh);
const KW="intro|verse|pre[\\s-]?chorus|chorus|refrain|bridge|solo|instrumental|interlude|break|outro|ending|coda|hook|bait|korus|reff?",
 SR1=new RegExp("^\\s*[\\[\\(]\\s*("+KW+")\\b[^\\]\\)]*[\\]\\)]\\s*:?\\s*$","i"),SR2=new RegExp("^\\s*("+KW+")\\s*\\d*\\s*:?\\s*$","i"),
 SN=[[/^intro/,"Intro"],[/^pre/,"Pre-Chorus"],[/^(chorus|refrain|korus|ref)/,"Chorus"],[/^(verse|bait)/,"Verse"],[/^bridge/,"Bridge"],[/^(solo|instrumental|interlude|break)/,"Solo"],[/^(outro|ending|coda)/,"Outro"],[/^hook/,"Hook"]];
function secHead(l){const m=l.match(SR1)||l.match(SR2);if(!m)return null;const w=m[1].toLowerCase().replace(/[\s-]+/g,""),n=(l.match(/\d+/)||[""])[0],k=SN.find(x=>x[0].test(w));return k?k[1]+(n?" "+n:""):null}
function secSmart(L2){const P=[];let cur=null;
 L2.forEach((l,i)=>{if(!l.trim()){cur=null;return}if(!cur){cur={i,ch:[],ly:[]};P.push(cur)}(isCL(l)?cur.ch:cur.ly).push(l.trim())});
 const sim=(a,b)=>{if(a.w.size>2&&b.w.size>2){let n=0;a.w.forEach(x=>b.w.has(x)&&n++);return n/Math.min(a.w.size,b.w.size)}return a.cs&&a.cs==b.cs?1:0};
 P.forEach((p,a)=>{p.w=new Set(p.ly.join(" ").toLowerCase().replace(/[^a-z\u00c0-\u024f\s]/g," ").split(/\s+/).filter(x=>x.length>2));p.cs=p.ch.join(" ").replace(/\s+/g," ");p.k=a;p.sm=1;
  for(let b=0;b<a;b++){const s=sim(P[b],p);if(s>=.6){p.k=P[b].k;p.sm=s;break}}});
 const cnt={},sm={};P.forEach(p=>{cnt[p.k]=(cnt[p.k]||0)+1;sm[p.k]=(sm[p.k]||0)+p.sm});let ck=-1,bs=0;for(const k in cnt)if(cnt[k]>1){const s=cnt[k]*10+sm[k]/cnt[k];if(s>bs){bs=s;ck=+k}}
 P.forEach((p,a)=>{p.n=!p.ly.length?(a==0?"Intro":a==P.length-1?"Outro":"Solo"):p.k==ck?"Chorus":null});
 let chS=0;P.forEach((p,a)=>{if(p.n=="Chorus")chS++;if(p.n)return;const nx=P[a+1],pv=P[a-1];
  p.n=nx&&nx.n=="Chorus"&&pv&&pv.n=="Verse"&&(p.cs!=pv.cs||p.ly.length<pv.ly.length)?"Pre-Chorus":chS>=2?"Bridge":"Verse"});
 return P.map(p=>({n:p.n,i:p.i}))}
function secNum(a){const bs=s=>s.replace(/\s*\d+$/,""),tot={},run={};a.forEach(s=>tot[bs(s.n)]=(tot[bs(s.n)]||0)+1);
 return a.map(s=>{const b=bs(s.n);if(/\d$/.test(s.n)||tot[b]<2)return s;run[b]=(run[b]||0)+1;return{n:b+" "+run[b],i:s.i}})}
function secParse(text){const L2=text.split("\n"),ex=[];L2.forEach((l,i)=>{const n=secHead(l);if(n)ex.push({n,i})});return secNum(ex.length>=2?ex:secSmart(L2))}
//#sec-end
const SC={Intro:"#3aa0ff",Verse:"#2ee66b","Pre-Chorus":"#35e8d4",Chorus:"#3d8bff",Bridge:"#b36bff",Solo:"#22d3c5",Outro:"#ff4d79",Hook:"#ff9f40"};
function secUI(){const a=st?secParse(st.text):[];$("sc").innerHTML=a.length?a.map(s=>`<button class="chp" style="--k:${SC[s.n.replace(/\s*\d+$/,"")]||"#888"}" onclick="secGo(${s.i})">${esc(s.n)}</button>`).join(""):'<div class="mut" style="font-size:13px">Tiada bahagian dikesan</div>'}
function secGo(i){spanel(0);const e=kb.on&&$("song").querySelector(`[data-i="${i}"]`),s=$("song");let y;
 if(e)y=e.getBoundingClientRect().top+scrollY;else{const lh=parseFloat(getComputedStyle(s).lineHeight)||size*1.65;y=s.getBoundingClientRect().top+scrollY+i*lh}
 scrollTo({top:Math.max(0,y-70),behavior:"smooth"})}
let secK="";{const r2=render;render=function(){r2();if(st){const k=st.url+st.text.length;if(k!=secK){secK=k;secUI()}}}}
