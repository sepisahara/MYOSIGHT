/* MYOSIGHT MUSIC: streaming YouTube (carian, playlist, terkini, radio, main seterusnya automatik) */
const MZG=[["Pop","🎤","#ff5fa8,#b061ff","pop hits mix"],["Rock","🎸","#ff6a3d,#b0123a","rock classics mix"],["Hip-Hop","🎧","#ffc22e,#ff6a1a","hip hop hits mix"],["R&B","💜","#7a5cff,#3d8bff","r&b soul mix"],["Indie","🌿","#35e8d4,#1fa36b","indie songs mix"],["Akustik","🪕","#ffb86b,#c06a2b","acoustic songs mix"],["Jiwang","💔","#ff5fa8,#7a1d5c","lagu jiwang malaysia"],["Rock Kapak","🔥","#ff3d3d,#5c0f0f","rock kapak malaysia 90an"],["Nasyid","🕌","#35e8d4,#1f6fb0","nasyid terbaik"],["Dangdut","🥁","#ffc22e,#c0392b","dangdut hits"],["K-Pop","✨","#b061ff,#3d8bff","kpop hits mix"],["Lo-fi","☕","#6a8bff,#2b2f66","lofi chill beats"],["Workout","💪","#2ee66b,#0f5c3a","workout music mix"],["Fokus","🧠","#3d8bff,#0f2a5c","focus study music"]];
let mz={p:null,q:[],i:-1,cur:null,shuf:false,rep:"off",playing:false,tab:"home",lib:"pl",openPl:null,lastQ:"",lastR:[],data:{recent:[],liked:[],playlists:[]},T:{},L:{},lc:0,drag:0,sleep:0,
 set:Object.assign({radio:1,shuf:0,speed:1,vol:100,vid:0},JSON.parse(L.mzs||"{}"))};
Object.assign(mz,{hist:[],qv:0,S:{},fill:0,fp:null,mood:"",qo:0});
Object.assign(mz.set,{speed:1,vol:100,vid:0}); /* kawalan ini dibuang dari app: pulihkan lalai supaya nilai lama tak tersangkut */
const mzSave=()=>{L.mzs=JSON.stringify(mz.set)};
//#pure-start
const durOK=d=>{if(!d)return true;const p=String(d).split(":").map(Number);const s=p.length==3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];return s>=60&&s<=720};
function mzT(x){if(!x||!x.id)return null;let ti=x.title||"",ar=(x.ch||"").replace(/\s*-\s*Topic$/i,"").replace(/VEVO$/i,"").trim();
 ti=ti.replace(/\s*[\(\[][^\)\]]*(official|video|audio|lyric|lirik|mv|hd|4k|visualizer|live)[^\)\]]*[\)\]]/ig,"").trim();
 const m=ti.match(/^(.{2,40}?)\s[-–—]\s(.+)$/);if(m){ar=m[1];ti=m[2]}
 return{id:x.id,title:ti||x.title,ch:ar,th:`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`,dur:x.dur||""}}
//#pure-end
document.body.insertAdjacentHTML("beforeend",`
<div id="zu" class="hide"><header class="mh"><button class="ib" onclick="goHome()" aria-label="Menu utama">‹</button><div class="logo"><img src="/logo-m.png" alt=""><b>MUSIC</b></div><span class="sp"></span><button class="ib" onclick="mzSetBtn()" aria-label="Tetapan">⚙</button></header><main id="zm"></main></div>
<div id="zdock"><div id="zmp"><i id="zpb"></i><div id="zmv"></div><div class="zmq" onclick="mzNP(1)"><b id="zpt"></b><span id="zpa"></span></div><button id="zpp" onclick="mzPP()" aria-label="Main">▶</button><button onclick="mzNext()" aria-label="Seterusnya">⏭</button></div>
<nav id="zn"><button data-t="home">🏠<small>Utama</small></button><button data-t="search">🔍<small>Cari</small></button><button data-t="lib">📚<small>Pustaka</small></button><button data-t="stats" aria-label="Diagnostik Genre">📊<small>Diagnostik</small></button></nav></div>
<div id="znp"><div id="nimg"><img id="nbg" src="/np-bg.jpg" alt=""></div>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb8ea"/><stop offset="1" stop-color="#9ed4ff"/></linearGradient><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9ffd9"/><stop offset="1" stop-color="#8ccfff"/></linearGradient><clipPath id="nwc" clipPathUnits="objectBoundingBox"><rect x=".115" y="0" width=".745" height=".199"/><rect x=".116" y=".2196" width=".741" height=".047"/><rect x=".116" y=".2196" width=".185" height=".178"/><rect x=".94" y="0" width=".06" height=".199"/></clipPath></defs></svg>
<div class="nfx"><div class="nroom"></div><div class="nmon" id="nmon"><i></i></div><div class="nstars" id="nstars"></div><div class="nwx" id="nwx"></div>
<div class="nrec" id="nrec"><div class="nsh"></div><div class="nlab"><b></b></div></div><div class="neq" id="neq"></div><div class="nlcd" id="nlcd"><span id="znt"></span></div>
<div class="nspk" id="nspk"><i></i><i></i><i></i><b class="nco"></b><b class="ntw ntw1"></b><b class="ntw ntw2"></b></div>
<div class="nnotes"><b style="--x:5%;--d:0s;color:#ffb8ea">♪</b><b style="--x:35%;--d:1.3s;color:#9ed4ff">♫</b><b style="--x:62%;--d:2.4s;color:#b9ffd9">♬</b><b style="--x:20%;--d:3.2s;color:#fff">♪</b></div></div>
<div class="ntop"><button class="nb" onclick="mzNP(0)" aria-label="Kembali"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="url(#gp)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="nmid"><button class="nb nh" id="znl" onclick="mzLike()" aria-label="Suka">♡</button><button class="nb" id="nctl" onclick="mzPan()" aria-label="Papan kawalan"><svg viewBox="0 0 24 24"><path d="M6 4v16M12 4v16M18 4v16" fill="none" stroke="url(#gp)" stroke-width="2" stroke-linecap="round"/><circle cx="6" cy="9" r="2.7" fill="url(#gm)"/><circle cx="12" cy="15.5" r="2.7" fill="url(#gm)"/><circle cx="18" cy="8" r="2.7" fill="url(#gm)"/></svg></button></div><button class="nb" onclick="mzQueue()" aria-label="Playlist seterusnya"><svg viewBox="0 0 24 24"><path d="M3 6h12M3 11h12M3 16h7" fill="none" stroke="url(#gp)" stroke-width="2.4" stroke-linecap="round"/><path d="M19 17V7l3-1" fill="none" stroke="url(#gm)" stroke-width="2" stroke-linecap="round"/><circle cx="17" cy="17" r="2.4" fill="url(#gm)"/></svg></button></div>
<div class="npan" id="npan"><div class="nshn"><i></i></div><div class="nsp" aria-hidden="true"><b style="--x:4%;--y:8%;--d:0.05s;--z:14px;--c:#ffb8ea">✦</b><b style="--x:14%;--y:70%;--d:0.2s;--z:10px;--c:#9ed4ff">✧</b><b style="--x:27%;--y:15%;--d:0.12s;--z:16px;--c:#fff">✦</b><b style="--x:38%;--y:80%;--d:0.3s;--z:11px;--c:#b9ffd9">✧</b><b style="--x:49%;--y:5%;--d:0.18s;--z:13px;--c:#ffb8ea">✦</b><b style="--x:58%;--y:72%;--d:0.08s;--z:15px;--c:#9ed4ff">✦</b><b style="--x:69%;--y:12%;--d:0.26s;--z:10px;--c:#fff">✧</b><b style="--x:78%;--y:78%;--d:0.15s;--z:14px;--c:#b9ffd9">✦</b><b style="--x:88%;--y:6%;--d:0.22s;--z:12px;--c:#ffb8ea">✧</b><b style="--x:95%;--y:60%;--d:0.1s;--z:16px;--c:#fff">✦</b><b style="--x:8%;--y:40%;--d:0.34s;--z:9px;--c:#9ed4ff">✧</b><b style="--x:92%;--y:30%;--d:0.28s;--z:11px;--c:#ffb8ea">✦</b></div><div class="npb"><i id="zlev"></i><input id="zns" type="range" min="0" max="100" value="0" step="1"></div><div class="npt"><span id="znc">0:00</span><span id="znd">0:00</span></div>
<div class="npc"><button id="znh" onclick="mzShuf()" aria-label="Rawak"><svg viewBox="0 0 24 24"><path d="M3 7h3.5c2 0 3.2 1 4.3 2.7l2.4 3.6C14.3 15 15.5 16 17.5 16H21M3 17h3.5c1.2 0 2.1-.4 2.9-1.2M13.5 9c1-1.3 2.200-2 4-2H21M18.5 4L21 7l-2.500 3M18.500 13.500L21 16l-2.500 3" fill="none" stroke="url(#gp)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<button onclick="mzPrev()" aria-label="Sebelumnya"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="3" height="14" rx="1.2" fill="url(#gp)"/><path d="M20 5.500v13L9.500 12z" fill="url(#gp)"/></svg></button>
<button id="znp3" class="npp" onclick="mzPP()" aria-label="Main atau jeda"><svg viewBox="0 0 24 24"><path d="M7 4.500v15L20 12z" fill="url(#gm)"/></svg></button>
<button onclick="mzNext()" aria-label="Seterusnya"><svg viewBox="0 0 24 24"><path d="M4 5.500v13L14.500 12z" fill="url(#gp)"/><rect x="17" y="5" width="3" height="14" rx="1.2" fill="url(#gp)"/></svg></button>
<button id="znr" onclick="mzRep()" aria-label="Ulang"><svg viewBox="0 0 24 24"><path d="M5 11V9.500A2.500 2.500 0 0 1 7.500 7H18l-2.500-2.500M19 13v1.500a2.500 2.500 0 0 1-2.500 2.500H6l2.500 2.500" fill="none" stroke="url(#gp)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button><i class="nsep"></i>
<button onclick="mzAddPl(mz.cur&&mz.cur.id)" aria-label="Tambah ke playlist"><svg viewBox="0 0 32 24"><path d="M4 12h9M8.500 7.500v9" stroke="url(#gp)" stroke-width="2.600" stroke-linecap="round"/><path d="M24 17V6.500l6-1.800V15" fill="none" stroke="url(#gp)" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21.800" cy="17" r="2.500" fill="url(#gm)"/><circle cx="27.800" cy="15" r="2.500" fill="url(#gm)"/></svg><small>Playlist</small></button>
<button onclick="mzDark(1)" aria-label="Matikan skrin"><svg viewBox="0 0 24 24"><path d="M12 3v8" stroke="url(#gp)" stroke-width="2.600" stroke-linecap="round"/><path d="M7 6.500a8 8 0 1 0 10 0" fill="none" stroke="url(#gp)" stroke-width="2.400" stroke-linecap="round"/></svg><small>Off skrin</small></button></div></div><i id="nthin"></i></div>
<div id="zdk"><div class="zdc"><b id="zdt"></b><span id="zdr"></span></div><div class="zsl" id="zsl"><div class="zhd2" id="zhd"></div><span>Geser ke kanan untuk buka</span></div></div>
<div id="zs"></div><div id="zt"></div><div id="zv"><div id="zvp"></div><i class="zvm"></i></div>`);
const zs=document.createElement("style");zs.textContent=`
#zu{max-width:720px;margin:auto;padding-bottom:230px}#zm{padding:0 16px}
.mh{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 10px) 14px 10px;background:rgba(6,10,20,.8);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid var(--bd)}
#zn{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 62px);width:min(92vw,440px);z-index:60;justify-content:space-around;padding:6px;border-radius:22px;background:rgba(14,22,40,.92);backdrop-filter:blur(16px);border:1px solid var(--bd);box-shadow:0 10px 36px rgba(0,0,0,.6)}
body.music #zn{display:flex}#zn button{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 4px;border:0;background:none;border-radius:16px;font-size:18px;color:var(--mu)}#zn small{font-size:10px;font-weight:700}#zn button.on{color:#fff;background:color-mix(in srgb,var(--ac) 28%,transparent)}
.zgr{font-size:26px;margin:18px 0 12px}.zh3,.zsh h3,.zbx h3{font-size:15px;margin:20px 0 10px;letter-spacing:.02em}
.zqp{display:grid;grid-template-columns:1fr 1fr;gap:8px}.zq{display:flex;align-items:center;gap:8px;border-radius:10px;background:var(--gl);overflow:hidden;cursor:pointer;min-height:52px}.zq img{width:52px;height:52px;object-fit:cover;flex:none}.zq b{font-size:12px;line-height:1.2;padding-right:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.zhs{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}.zhs::-webkit-scrollbar{display:none}
.mc{flex:none;width:130px;cursor:pointer}.mi{width:130px;height:130px;border-radius:12px;overflow:hidden;background:var(--gr);display:flex;align-items:center;justify-content:center;font-size:40px}.mi img{width:100%;height:100%;object-fit:cover}
.mc b{display:block;font-size:12px;margin-top:6px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.mc span{font-size:11px;color:var(--mu)}
.zgt{flex:none;width:128px;height:78px;border-radius:14px;background:linear-gradient(135deg,var(--g));padding:10px;position:relative;overflow:hidden;cursor:pointer}.zgt b{font-size:15px}.zgt span{position:absolute;right:6px;bottom:2px;font-size:34px;transform:rotate(14deg);opacity:.9}
.zgrid2,.zgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.zgrid2 .zgt{width:auto}.zgrid .mc,.zgrid .mi{width:100%}.zgrid .mi{height:auto;aspect-ratio:1}
.mr{display:flex;align-items:center;gap:10px;padding:7px 0;cursor:pointer;border-radius:10px}.mr img{width:54px;height:54px;border-radius:8px;object-fit:cover;flex:none}.mr.on b{color:var(--ac2)}
.mt2{flex:1;min-width:0}.mt2 b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mt2 span{font-size:12px;color:var(--mu)}
.mr button,.zph button{width:38px;height:38px;border-radius:50%;border:0;background:none;font-size:16px;flex:none;color:inherit}
.eqm{display:flex;gap:2px;align-items:flex-end;height:16px}.eqm i{width:3px;height:3px;background:var(--ac2);animation:eq 1s ease-in-out infinite}.eqm i:nth-child(2){animation-delay:.25s}.eqm i:nth-child(3){animation-delay:.5s}
.zsb{display:flex;gap:8px;margin:16px 0}.zsb input{flex:1;padding:14px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);outline:0;color:inherit}.zsb input:focus{border-color:var(--ac)}
.zbtn{padding:0 16px;height:44px;border-radius:14px;border:1px solid var(--bd);background:var(--gl);font-weight:700;color:inherit}.zbtn.zw{width:100%;margin:12px 0}.zac{display:flex;gap:8px;margin:8px 0 12px}.zac .zbtn:first-child{background:var(--gr);border:0}
.zseg,.zsg{display:flex;gap:6px;margin:14px 0}.zseg button,.zsg button{flex:1;padding:10px 4px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-weight:700;font-size:13px;color:inherit}.zseg button.on,.zsg button.on{background:var(--ac);border-color:var(--ac);color:#fff}
.zph{display:flex;align-items:center;gap:8px}.zph h2{margin:0;font-size:20px}.zem{padding:18px 4px;font-size:13px}.zpe{opacity:.8}
.zsp{width:28px;height:28px;margin:30px auto;border:3px solid var(--bd);border-top-color:var(--ac2);border-radius:50%;animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.zbx{border:1px solid var(--bd);border-radius:18px;background:var(--gl);padding:4px 14px 8px;margin:14px 0}.zro{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid var(--bd);font-size:14px}.zro:last-child{border:0}
.zth{display:flex;flex-wrap:wrap;gap:8px;padding-bottom:6px}.zth button{padding:9px 14px;border-radius:99px;border:2px solid var(--a);background:linear-gradient(135deg,var(--a),var(--b),var(--c));font-weight:800;font-size:12px;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)}.zth button.on{box-shadow:0 0 0 3px rgba(255,255,255,.35)}
.zinf{font-size:12px;color:var(--mu);line-height:1.5;padding:10px 0}input[type=color]{width:44px;height:32px;border:0;background:none;padding:0}
#zmp{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 66px);width:min(94vw,460px);z-index:66;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;background:rgba(14,22,40,.95);backdrop-filter:blur(14px);border:1px solid var(--bd);box-shadow:0 10px 30px rgba(0,0,0,.6);overflow:hidden}
body.music #zmp{bottom:calc(env(safe-area-inset-bottom) + 126px)}body.zon:not(.song) #zmp{display:flex}
#zpb{position:absolute;left:0;top:0;height:3px;width:0;background:var(--gr)}#zmv{width:80px;height:45px;border-radius:8px;background:#000;flex:none}
.zmq{flex:1;min-width:0;cursor:pointer}.zmq b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zmq span{font-size:11px;color:var(--mu)}
#zmp button{width:42px;height:42px;border-radius:50%;border:0;background:var(--gl);font-size:16px;flex:none;color:inherit}
#zs{display:none;position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);align-items:flex-end;justify-content:center}#zs.o{display:flex}
.zsh2{width:min(100%,520px);max-height:70vh;overflow:auto;background:#0e1628;border-radius:22px 22px 0 0;border:1px solid var(--bd);padding:14px 14px calc(env(safe-area-inset-bottom) + 14px);animation:rise .25s both}
.zsh2>b{display:block;margin:4px 0 10px;font-size:15px}.zsh2>button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:13px 12px;margin-bottom:6px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-size:14px;color:inherit;text-align:left}.zsh2 small{color:var(--mu)}.zsh2>button.on{border-color:var(--ac2)}
#zt{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 190px);transform:translateX(-50%) translateY(10px);z-index:100;padding:10px 16px;border-radius:99px;background:rgba(20,30,52,.97);border:1px solid var(--bd);font-size:13px;opacity:0;pointer-events:none;transition:.25s;max-width:90vw}#zt.o{opacity:1;transform:translateX(-50%)}
#zv{display:none;background:#000}#zv iframe{width:100%;height:100%;border:0}

:root{--bz:calc(env(safe-area-inset-bottom) + 64px)}
#zdock{position:fixed;left:50%;transform:translateX(-50%);bottom:var(--bz);width:min(94vw,460px);z-index:60;display:flex;flex-direction:column;gap:8px;pointer-events:none}#zdock>*{pointer-events:auto}
#zn{position:static;left:auto;bottom:auto;transform:none;width:100%}#zmp{position:static;left:auto;bottom:auto;transform:none;width:100%}body.music #zmp{bottom:auto}
#zu{padding-bottom:calc(var(--bz) + 150px)}#zt{bottom:calc(var(--bz) + 150px)}
.zgr{font-size:22px;margin:14px 0 10px}.mc{width:auto;min-width:0}.mi{width:100%;height:auto;aspect-ratio:1}.mc b{font-size:11.5px}
.zg3,.zgrid2,.zgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.zg3 .zgt,.zgrid2 .zgt{width:auto;height:66px;padding:8px}.zg3 .zgt b,.zgrid2 .zgt b{font-size:13px}.zg3 .zgt span{font-size:28px}.zgrid .mc,.zgrid .mi{width:auto}.zgrid .mi{width:100%}
.zhd{display:flex;align-items:center;justify-content:space-between}.zmore{border:0;background:none;color:var(--ac2);font-weight:700;font-size:12px}.zro{flex-wrap:wrap}.zsg{flex-wrap:wrap}.zth{max-width:100%}
#znp{display:none;position:fixed;inset:0;z-index:80;height:100vh;height:100dvh;background:#050810;overflow:hidden;overscroll-behavior:none;touch-action:none;animation:fadeUp .3s both}#znp.o{display:flex;justify-content:center}
.znbw{position:absolute;inset:0;overflow:hidden}#znbg{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(46px) brightness(.4) saturate(1.5)}
.zdeck{position:relative;width:100%;max-width:440px;height:100%;display:flex;flex-direction:column;gap:clamp(6px,1.4dvh,12px);padding:calc(env(safe-area-inset-top) + 6px) 16px calc(env(safe-area-inset-bottom) + 10px);min-height:0}
.znh{display:flex;justify-content:space-between;align-items:center;flex:none}.znh button{width:40px;height:40px;border-radius:12px;border:1px solid #2b3858;background:linear-gradient(145deg,#222c46,#101626);font-size:18px;color:inherit}
.zbrand{display:flex;align-items:center;gap:8px;font-size:10px;letter-spacing:.3em;font-weight:800;color:#9fb2d6}.zled{width:8px;height:8px;border-radius:50%;background:#2a3350}.zled.on{background:var(--ac2);box-shadow:0 0 10px var(--ac2)}
.zlcd{flex:none;padding:10px 12px;border-radius:14px;background:linear-gradient(180deg,#06101a,#0a1a26);border:1px solid #1b3a4c;box-shadow:inset 0 0 20px rgba(53,232,212,.12),0 0 0 3px #0e1424;font-family:ui-monospace,Menlo,Consolas,monospace}
.zl1{display:flex;align-items:center;gap:8px}.zmqw{flex:1;min-width:0;overflow:hidden;white-space:nowrap}#znt{display:inline-block;font-size:17px;font-weight:700;color:var(--ac2);text-shadow:0 0 10px rgba(53,232,212,.55)}#znt.mq{animation:zmq 9s linear infinite alternate}
@keyframes zmq{0%,12%{transform:translateX(0)}88%,100%{transform:translateX(var(--d))}}
.zl1 button{width:38px;height:38px;border:0;background:none;font-size:22px;color:#9fb2d6;flex:none}.zl1 button.on{color:#ff5fa8;text-shadow:0 0 12px #ff5fa8}
.zl2{font-size:12px;color:#8fb6c9;margin:2px 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.zl3{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--ac2)}.zbar{position:relative;flex:1;height:10px;background:repeating-linear-gradient(90deg,rgba(53,232,212,.16) 0 4px,transparent 4px 6px)}
#zlev{display:block;height:100%;width:0;background:repeating-linear-gradient(90deg,var(--ac2) 0 4px,transparent 4px 6px);filter:drop-shadow(0 0 5px var(--ac2))}.zbar input{position:absolute;left:0;top:-10px;width:100%;height:30px;opacity:0;margin:0}
.zinds{display:flex;gap:6px;margin-top:8px}.zinds i{font-style:normal;font-size:9px;letter-spacing:.12em;font-weight:800;padding:2px 6px;border-radius:4px;color:#36506a;border:1px solid #1d3345}.zinds i.on{color:var(--ac2);border-color:var(--ac2);box-shadow:0 0 8px rgba(53,232,212,.4)}
.zcv{position:relative;flex:1;min-height:0;container-type:size;display:flex;align-items:center;justify-content:center}
.zrec{position:relative;width:min(72vw,280px);width:min(100cqw,100cqh,300px);aspect-ratio:1;border-radius:50%;background:conic-gradient(from 0deg,rgba(255,255,255,.14),transparent 22%,rgba(255,255,255,.1) 50%,transparent 72%,rgba(255,255,255,.14)),repeating-radial-gradient(circle at center,#090b11 0 2px,#161c28 2px 3px);box-shadow:0 0 0 5px #1b2233,0 0 0 7px #090c13,0 18px 46px rgba(0,0,0,.7);animation:zspin 9s linear infinite;animation-play-state:paused}.zrec.on{animation-play-state:running}
@keyframes zspin{to{transform:rotate(360deg)}}.zlab{position:absolute;inset:31%;border-radius:50%;overflow:hidden;box-shadow:0 0 0 3px #0a0d14}.zlab img{width:100%;height:100%;object-fit:cover}
.zhole{position:absolute;left:50%;top:50%;width:5%;height:5%;border-radius:50%;background:#050810;transform:translate(-50%,-50%);box-shadow:inset 0 0 0 1px #3a4358}
#znv{position:absolute;right:0;bottom:0;width:min(34%,140px);aspect-ratio:16/9;border-radius:8px;z-index:2}.zcv.vid .zrec{display:none}.zcv.vid #znv{right:auto;bottom:auto;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100%,calc(100cqh*1.7778));border-radius:12px}
.zct{flex:none;display:flex;justify-content:space-between;align-items:center}.zct button{width:50px;height:50px;border-radius:50%;border:1px solid #2c3858;background:linear-gradient(145deg,#2b3550,#121828);box-shadow:0 4px 10px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12);font-size:20px;color:inherit}
.zct button.on{color:var(--ac2);box-shadow:0 0 14px rgba(53,232,212,.4),inset 0 0 8px rgba(53,232,212,.2)}.zct .zbig{width:66px;height:66px;border:2px solid var(--ac2);background:radial-gradient(circle at 35% 30%,#3a4a6e,#0e1424);box-shadow:0 0 20px rgba(53,232,212,.45),inset 0 0 14px rgba(53,232,212,.25);font-size:26px}
.zc2{flex:none;display:flex;gap:6px}.zc2 button{flex:1;min-width:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:9px 2px 6px;border-radius:12px;border:1px solid #243050;background:linear-gradient(180deg,#171f35,#0d1322);font-size:17px;color:inherit}
.zc2 button i{position:absolute;top:4px;right:6px;width:5px;height:5px;border-radius:50%;background:#2a3350}.zc2 button.on i{background:var(--ac2);box-shadow:0 0 7px var(--ac2)}.zc2 small{font-size:9px;color:var(--mu)}#zspt{font-size:14px;font-weight:700;line-height:1.3}
.zvl{flex:none;display:flex;align-items:center;gap:10px}.zvl small{font-size:10px;letter-spacing:.2em;color:#8fa3c8;font-weight:800}.zvl input{flex:1;accent-color:var(--ac2);height:24px}
#zdk{display:none;position:fixed;inset:0;z-index:1200;background:#000;touch-action:none;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top) + 40px) 20px calc(env(safe-area-inset-bottom) + 76px);user-select:none;-webkit-user-select:none}#zdk.o{display:flex}
.zdc{text-align:center;color:#2b2b2b;font-size:13px;display:flex;flex-direction:column;gap:6px;max-width:90vw}.zdc b{font-weight:600}
.zsl{position:relative;width:min(80vw,320px);height:56px;border-radius:28px;background:#070707;border:1px solid #181818;display:flex;align-items:center;justify-content:center;color:#303030;font-size:12px;letter-spacing:.06em}
.zhd2{position:absolute;left:4px;top:4px;width:46px;height:46px;border-radius:50%;background:#151515;border:1px solid #262626;touch-action:none;display:flex;align-items:center;justify-content:center;color:#444}.zhd2::after{content:"▸▸"}
body.zdark{overflow:hidden}body.zdark::before{display:none}

#znp.o{display:block}#znp{touch-action:none}
#nimg{position:absolute;inset:0;overflow:hidden;background:#241b4a}#nbg{position:absolute;max-width:none;user-select:none}
.nfx{position:absolute;inset:0;pointer-events:none;overflow:hidden}.nfx>*{position:absolute}
.nmon{left:0;top:0;transform-origin:0 0;overflow:hidden;background:linear-gradient(180deg,#6d84c9 0%,#9788d0 55%,#e98bd0 100%)}.nmon i{position:absolute;inset:0;background:radial-gradient(60% 50% at 50% 55%,rgba(255,255,255,.2),transparent 70%)}
.nrec{width:calc(var(--s)*406px);height:calc(var(--s)*406px);left:calc(var(--ox) + var(--s)*419px);top:calc(var(--oy) + var(--s)*1412px);transform:rotateX(66.8deg);border-radius:50%;overflow:hidden}
.nsh{position:absolute;inset:0;border-radius:50%;mix-blend-mode:screen;background:conic-gradient(from 0deg,rgba(255,255,255,0) 0%,rgba(255,200,255,.55) 6%,rgba(255,255,255,0) 14%,rgba(255,255,255,0) 50%,rgba(150,210,255,.5) 56%,rgba(255,255,255,0) 64%);animation:nspin 3.2s linear infinite}
.nlab{position:absolute;left:35%;top:35%;width:30%;height:30%;border-radius:50%;background:radial-gradient(circle,#ff9bd0 0 55%,#d96aa8 100%);animation:nspin 3.2s linear infinite}.nlab b{position:absolute;left:62%;top:16%;width:13%;height:13%;border-radius:50%;background:#2a1535}
@keyframes nspin{to{transform:rotate(360deg)}}
.nlcd{left:0;top:0;transform-origin:0 0;overflow:hidden;background:linear-gradient(180deg,#0a1428,#101c34);box-shadow:inset 0 0 10px rgba(140,255,220,.3)}
#znt{position:absolute;top:50%;left:0;white-space:nowrap;font:700 28px ui-monospace,Menlo,Consolas,monospace;color:#b9ffd9;text-shadow:0 0 8px rgba(150,255,210,.85);transform:translate(300px,-50%);animation:nmq 13s linear infinite}
@keyframes nmq{to{transform:translate(-100%,-50%)}}
.neq{left:0;top:0;transform-origin:0 0;display:flex;align-items:flex-end;gap:3px;padding:0 2px;background:linear-gradient(#0c1330,#0a1028)}.neq i{flex:1;background:linear-gradient(#fff,#bfe3ff);height:14%;animation:neq calc(.45s + var(--r)*.7s) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.11s)}
@keyframes neq{to{height:96%}}
.nspk{width:calc(var(--s)*300px);height:calc(var(--s)*300px);left:calc(var(--ox) + var(--s)*1060px);top:calc(var(--oy) + var(--s)*1700px)}
.nspk i{position:absolute;left:50%;top:50%;width:48%;height:48%;margin:-24%;border-radius:50%;border:3px solid rgba(190,230,255,.65);opacity:0;animation:nrip 2s ease-out infinite}.nspk i:nth-child(2){animation-delay:.66s}.nspk i:nth-child(3){animation-delay:1.33s}
@keyframes nrip{0%{transform:scale(.6);opacity:.85}100%{transform:scale(2.1);opacity:0}}
.nco{position:absolute;left:50%;top:50%;width:46%;height:46%;margin:-23%;border-radius:50%;background:radial-gradient(circle,rgba(160,240,255,.55),rgba(160,240,255,0) 70%);animation:nbeat .45s ease-in-out infinite alternate}
.ntw{position:absolute;width:calc(var(--s)*46px);height:calc(var(--s)*46px);border-radius:50%;background:radial-gradient(circle,rgba(130,230,255,.65),transparent 70%);animation:nbeat .3s ease-in-out infinite alternate}.ntw1{left:calc(var(--s)*82px);top:calc(var(--s)*-13px)}.ntw2{left:calc(var(--s)*167px);top:calc(var(--s)*5px)}
@keyframes nbeat{from{transform:scale(.8);opacity:.45}to{transform:scale(1.2);opacity:1}}
.nnotes{left:calc(var(--ox) + var(--s)*1120px);top:calc(var(--oy) + var(--s)*1640px);width:calc(var(--s)*200px);height:0}.nnotes b{position:absolute;bottom:0;left:var(--x);font-size:calc(var(--s)*80px);opacity:0;text-shadow:0 0 10px currentColor;animation:nnote 4.2s ease-in infinite;animation-delay:var(--d)}
@keyframes nnote{0%{transform:translateY(0) rotate(0);opacity:0}15%{opacity:.95}100%{transform:translateY(calc(var(--s)*-460px)) rotate(20deg);opacity:0}}
.nstars i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:ntw 2.6s ease-in-out infinite}@keyframes ntw{50%{opacity:.15;transform:scale(.5)}}
#znp .nsh,#znp .nlab,#znp .neq i,#znp #znt,#znp .nco,#znp .ntw,#znp .nnotes b,#znp .nspk i{animation-play-state:paused}
#znp.pl .nsh,#znp.pl .nlab,#znp.pl .neq i,#znp.pl #znt,#znp.pl .nco,#znp.pl .ntw,#znp.pl .nnotes b,#znp.pl .nspk i{animation-play-state:running}
#znp:not(.pl) .nspk i,#znp:not(.pl) .nnotes b{opacity:0}
.ntop{position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 10px);display:flex;justify-content:space-between;align-items:center}
.nb{width:44px;height:44px;border-radius:14px;border:2px solid rgba(205,187,255,.7);background:rgba(52,48,92,.65);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:0;color:#fff;font-size:24px;box-shadow:0 0 14px rgba(190,160,255,.35)}.nb svg{width:26px;height:26px}.nb.on{color:#ff6d8d;text-shadow:0 0 10px #ff6d8d}
.npan{position:absolute;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom) + 66px);padding:8px 10px;background:rgba(52,48,92,.9);border:2px solid #cdbbff;border-radius:12px;box-shadow:0 0 0 2px #2a2554,0 8px 28px rgba(20,10,60,.6),0 0 22px rgba(190,160,255,.35)}
.npb{position:relative;height:6px;background:rgba(255,255,255,.16);border-radius:3px;margin:4px 4px 4px}.npb #zlev{display:block;height:100%;width:0;border-radius:3px;background:linear-gradient(90deg,#ff9fd8,#9ed4ff);box-shadow:0 0 10px rgba(255,160,220,.7)}.npb input{position:absolute;left:0;top:-12px;width:100%;height:30px;opacity:0;margin:0}
.npt{display:flex;justify-content:space-between;font:9px ui-monospace,monospace;color:#d9ccff;letter-spacing:.06em;margin:0 4px 4px}
.npc{display:flex;align-items:center;justify-content:space-between}.npc button{position:relative;width:40px;height:44px;border:0;background:none;padding:0;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#d9ccff;font-size:8px;gap:1px}
.npc button svg{width:26px;height:26px;filter:drop-shadow(0 0 6px rgba(190,170,255,.7))}.npc button.on{background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px #cdbbff}
.npc .npp{width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 2px #cdbbff,0 0 18px rgba(150,230,255,.5)}.npc .npp svg{width:30px;height:30px}.nsep{width:1px;height:30px;background:rgba(205,187,255,.5)}
#znr[data-r="1"]::after{content:"1";position:absolute;right:6px;top:8px;font-size:9px;font-weight:800;color:#fff}
.npc button:nth-last-child(1),.npc button:nth-last-child(3){width:48px}
.zsum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 0}.zsum div{text-align:center;min-width:0}.zsum b{display:block;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zsum span{font-size:10px;color:var(--mu)}
.zbl{display:flex;justify-content:space-between;font-size:13px;margin:10px 0 4px}.zbt{height:8px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.zbt i{display:block;height:100%;border-radius:4px}
#zdk .zdc,#zdk .zsl{opacity:0;transition:opacity .4s}#zdk.rv .zdc,#zdk.rv .zsl{opacity:1}.zdc{color:#262626}.zsl{background:#040404;border-color:#101010;color:#262626}.zhd2{background:#0b0b0b;border-color:#151515;color:#2a2a2a}
body.zdark *,body.zdark *::before,body.zdark *::after{animation-play-state:paused!important}body.zdark #znp{visibility:hidden}body.zdark{background:#000!important}body.zdark::after{display:none}
`;document.head.appendChild(zs);
/* ---- asas ---- */
function mzToast(m){const e=$("zt");e.textContent=m;e.classList.add("o");clearTimeout(mzToast.t);mzToast.t=setTimeout(()=>e.classList.remove("o"),2200)}
const mzReg=a=>{const k="L"+(++mz.lc);mz.L[k]=a;return k};
const mzCard=(t,k,i)=>{mz.T[t.id]=t;return`<div class="mc" onclick="mzPlayK('${k}',${i})"><div class="mi"><img loading="lazy" src="${esc(t.th)}" alt=""></div><b>${esc(t.title)}</b><span>${esc(t.ch)}</span></div>`};
const mzPlCard=p=>`<div class="mc" onclick="mzOpenPl('${p.id}')"><div class="mi">${p.tracks[0]?`<img loading="lazy" src="${esc(p.tracks[0].th)}" alt="">`:'<span class="zpe">♪</span>'}</div><b>${esc(p.name)}</b><span>${p.tracks.length} lagu</span></div>`;
const mzRow=(t,k,i,x="")=>{mz.T[t.id]=t;const on=mz.cur&&mz.cur.id==t.id;return`<div class="mr${on?" on":""}" onclick="mzPlayK('${k}',${i})"><img loading="lazy" src="${esc(t.th)}" alt=""><div class="mt2"><b>${esc(t.title)}</b><span>${esc(t.ch)}${t.dur?" · "+esc(t.dur):""}</span></div>${on&&mz.playing?'<span class="eqm"><i></i><i></i><i></i></span>':""}<button onclick="event.stopPropagation();mzAddPl('${t.id}')" aria-label="Tambah ke playlist">➕</button>${x}</div>`};
const mzPlayK=(k,i)=>mz.S[k]?mzSeed(mz.L[k][i]):mzPlay(mz.L[k],i);
async function mzData(){try{mz.data=await(await fetch("/api/music")).json()}catch{}}
async function mzPost(b){try{const r=await fetch("/api/music",{method:"POST",body:JSON.stringify(b)});mz.data=await r.json()}catch{mzToast("Gagal simpan")}return mz.data}
function mzSheet(o,h){if(h!=null){$("zs").innerHTML=`<div class="zsh2">${h}</div>`;$("zs").dataset.k=""}$("zs").classList.toggle("o",!!o)}
$("zs").addEventListener("click",e=>{if(e.target==$("zs"))mzSheet(0)});
/* ---- halaman ---- */
function mzOpen(){lock();role="music";document.body.classList.add("music");$("home").classList.add("hide");$("app").classList.add("hide");$("zu").classList.remove("hide");history.pushState(null,"");mzTab(mz.tab);mzData().then(()=>{if(role=="music"&&(mz.tab=="home"||mz.tab=="lib"||mz.tab=="stats"))mzTab(mz.tab)})}
{const g0=go;go=function(r){if(r=="music"){mzOpen();return}return g0(r)}}
function mzTab(t){if(role!="music")mzOpen();mz.tab=t;[...$("zn").children].forEach(b=>b.classList.toggle("on",b.dataset.t==t));({home:mzHome,search:mzSearchUI,lib:mzLib,stats:mzStats,set:mzSet})[t]();scrollTo(0,0)}
$("zn").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)mzTab(b.dataset.t)});
function mzHome(){mz.L={};const d=mz.data,hr=new Date().getHours(),g=hr<11?"Selamat pagi":hr<15?"Selamat tengah hari":hr<19?"Selamat petang":"Selamat malam";
 const rc=d.recent.slice(0,6),k=mzReg(rc),pls=d.playlists.slice(0,3),lk=d.liked.slice(0,3),k2=mzReg(lk),all=!!mz.gAll;
 const tile=(g,i)=>`<div class="zgt" style="--g:${g[2]}" onclick="mzRadio(${i})"><b>${g[0]}</b><span>${g[1]}</span></div>`;
 let h=`<h2 class="zgr">${g} 👋</h2>`;
 if(rc.length)h+=`<div class="zqp">${rc.map((t,i)=>{mz.T[t.id]=t;return`<div class="zq" onclick="mzPlayK('${k}',${i})"><img src="${esc(t.th)}" alt=""><b>${esc(t.title)}</b></div>`}).join("")}</div>`;
 if(pls.length)h+=`<section class="zsh"><div class="zhd"><h3>Playlist anda</h3><button class="zmore" onclick="mz.lib='pl';mzTab('lib')">Semua ›</button></div><div class="zg3">${pls.map(mzPlCard).join("")}</div></section>`;
 h+=`<section class="zsh"><div class="zhd"><h3>Mix &amp; Radio</h3><button class="zmore" onclick="mz.gAll=!mz.gAll;mzHome()">${all?"Kurang":"Semua"} ›</button></div><div class="zg3">${MZG.slice(0,all?14:6).map(tile).join("")}</div></section>`;
 if(lk.length)h+=`<section class="zsh"><div class="zhd"><h3>Lagu disukai</h3><button class="zmore" onclick="mz.lib='liked';mzTab('lib')">Semua ›</button></div><div class="zg3">${lk.map((t,i)=>mzCard(t,k2,i)).join("")}</div></section>`;
 if(!rc.length&&!pls.length)h+='<p class="mut zem">Belum ada lagu dimainkan. Cari lagu 🔍 atau pilih Mix &amp; Radio di atas untuk mula.</p>';
 $("zm").innerHTML=h}
function mzSearchUI(){$("zm").innerHTML=`<div class="zsb"><input id="zq" type="search" enterkeyhint="search" placeholder="Lagu, artis atau album…" autocomplete="off" value="${esc(mz.lastQ)}"><button class="zbtn" onclick="mzFind($('zq').value)">Cari</button></div><div id="zr"></div>`;
 $("zq").onkeydown=e=>{if(e.key=="Enter")mzFind(e.target.value)};mzRes()}
function mzRes(){mz.L={};const a=mz.lastR;$("zr").innerHTML=a.length?(k=>(mz.S[k]=1,a.map((t,i)=>mzRow(t,k,i)).join("")))(mzReg(a)):`<h3 class="zh3">Layari mengikut genre</h3><div class="zgrid2">${MZG.map((g,i)=>`<div class="zgt" style="--g:${g[2]}" onclick="mzRadio(${i})"><b>${g[0]}</b><span>${g[1]}</span></div>`).join("")}</div>`}
async function mzFind(q){q=q.trim();if(q.length<2)return;mz.lastQ=q;$("zr").innerHTML='<div class="zsp"></div>';
 try{const r=await fetch("/api/yt?n=20&q="+encodeURIComponent(q.toLowerCase()));if(!r.ok)throw 0;mz.lastR=(await r.json()).map(mzT).filter(Boolean)}catch{mz.lastR=[];$("zr").innerHTML='<p class="mut zem">Carian gagal. Cuba lagi sebentar lagi.</p>';return}mzRes()}
function mzLib(){mz.L={};const d=mz.data,seg=[["pl","Playlist"],["liked","Disukai"],["recent","Terkini"],["queue","Giliran"]];
 let h=`<div class="zseg">${seg.map(s=>`<button class="${mz.lib==s[0]?"on":""}" onclick="mz.lib='${s[0]}';mz.openPl=null;mzLib()">${s[1]}</button>`).join("")}</div>`;
 const list=(a,rm)=>{const k=mzReg(a);return a.length?a.map((t,i)=>mzRow(t,k,i,rm?`<button onclick="event.stopPropagation();${rm(t)}" aria-label="Buang">✕</button>`:"")).join(""):'<p class="mut zem">Kosong.</p>'};
 if(mz.lib=="pl"&&mz.openPl){const p=d.playlists.find(x=>x.id==mz.openPl);if(!p){mz.openPl=null;return mzLib()}const k=mzReg(p.tracks);
  h+=`<div class="zph"><button class="ib" onclick="mz.openPl=null;mzLib()">‹</button><h2>${esc(p.name)}</h2></div><div class="zac"><button class="zbtn" onclick="mzPlayK('${k}',0)">▶ Main</button><button class="zbtn" onclick="mzShufPlay('${k}')">🔀 Rawak</button><button class="zbtn" onclick="mzRenPl('${p.id}')">✏️</button><button class="zbtn" onclick="mzDelPl('${p.id}')">🗑</button></div>`+list(p.tracks,t=>`mzPost({op:'plRm',id:'${p.id}',tid:'${t.id}'}).then(mzLib)`)}
 else if(mz.lib=="pl")h+=`<button class="zbtn zw" onclick="mzNewPl()">➕ Playlist baharu</button><div class="zgrid">${d.playlists.map(mzPlCard).join("")||'<p class="mut zem">Belum ada playlist. Tekan ➕ pada mana-mana lagu untuk mula.</p>'}</div>`;
 else if(mz.lib=="liked")h+=list(d.liked);else if(mz.lib=="recent")h+=list(d.recent);else h+=list(mz.q.slice(Math.max(0,mz.i)));
 $("zm").innerHTML=h}
function mzSet(){const s=mz.set,th=Object.keys(THEMES),cur=L.th||"Neon Aurora",sw=(k,lab,on)=>`<div class="zro"><span>${lab}</span><button class="sw ${on?"on":""}" onclick="mzTog('${k}')"></button></div>`;
 $("zm").innerHTML=`<h2 class="zgr">Tetapan</h2>
 <section class="zbx"><h3>🎨 Tema &amp; paparan</h3><div class="zth">${th.map(n=>`<button class="${cur==n?"on":""}" style="--a:${THEMES[n][0]};--b:${THEMES[n][1]};--c:${THEMES[n][2]}" onclick="L.th='${n}';delete L.thc;thApply();mzSet()">${n}</button>`).join("")}</div>
 <div class="zro"><span>Warna aksen tersuai</span><input type="color" value="${L.thc||THEMES[cur][0]}" onchange="L.thc=this.value;thApply()"></div>
 ${sw("oled","Latar hitam penuh (OLED)",L.oled=="1")}
 <div class="zro"><span>Animasi</span><div class="zsg">${[["full","Penuh"],["low","Kurang"],["off","Mati"]].map(a=>`<button class="${(L.mo||"full")==a[0]?"on":""}" onclick="L.mo='${a[0]}';thApply();mzSet()">${a[1]}</button>`).join("")}</div></div></section>
 <section class="zbx"><h3>🎧 Main</h3>${sw("radio","Main seterusnya automatik",s.radio)}${sw("shuf","Rawak secara lalai",s.shuf)}</section>
 <section class="zbx"><h3>ℹ️ Main di latar belakang</h3><p class="zinf">Pemain YouTube dalam browser telefon biasanya berhenti bila skrin dikunci atau app ditutup. Itu had YouTube dan sistem telefon, bukan tetapan app. Kawalan media pada skrin kunci ditunjukkan hanya jika telefon membenarkannya. Untuk main di latar belakang, guna YouTube Premium dalam app YouTube.</p></section>
 ${ipSec()}${vnotes()}<section class="zbx"><h3>Tentang</h3><p class="zinf">MYOSIGHT ${APP_VER} · dikemaskini ${APP_DATE}<br>Dev by Shazuan Iman</p></section>`}
function mzTog(k){if(k=="oled"){L.oled=L.oled=="1"?"0":"1";thApply()}else{mz.set[k]=mz.set[k]?0:1;mzSave()}mzSet()}
/* ---- pemain ---- */
const mzSn=()=>"mediaSession"in navigator;
function mzMeta(){const t=mz.cur;if(!mzSn()||!t)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.ch,album:"MYOSIGHT Music",artwork:[{src:t.th,sizes:"320x180",type:"image/jpeg"},{src:`https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`,sizes:"480x360",type:"image/jpeg"}]})}catch{}}
if(mzSn()){const ms=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch{}};ms("play",()=>mz.p&&mz.p.playVideo());ms("pause",()=>mz.p&&mz.p.pauseVideo());ms("previoustrack",()=>mzPrev());ms("nexttrack",()=>mzNext());ms("seekto",e=>mz.p&&mz.p.seekTo(e.seekTime,true))}
async function mzInit(t){try{await ytApi()}catch{mzToast("Pemain YouTube gagal dimuatkan");return}
 mz.p=new YT.Player("zvp",{width:"100%",height:"100%",videoId:t.id,playerVars:{autoplay:1,playsinline:1,rel:0,controls:0,modestbranding:1,iv_load_policy:3,fs:0},
  events:{onReady:()=>{mz.p.setVolume(mz.set.vol);mz.p.setPlaybackRate(mz.set.speed)},onStateChange:e=>mzState(e.data),onError:()=>{mzToast("Video tak boleh dimainkan, langkau…");mzNext(true)}}})}
function mzState(s){{const v=$("zv");if(s==1)v.classList.remove("pz"),v.classList.add("on");else if(s==2)v.classList.add("on","pz");else if(s==0||s==-1||s==5)v.classList.remove("on","pz")}
 mz.playing=s==1||s==3;if(s==0)mzNext(true);if(s==1)try{mz.p.setPlaybackRate(mz.set.speed)}catch{}mzUI();if(mzSn())navigator.mediaSession.playbackState=mz.playing?"playing":"paused"}
function mzPlay(list,i){mz.q=list.slice();mz.i=i;mz.qv++;mz.shuf=!!mz.set.shuf;mzLoad()}
/* Lagu dipilih daripada hasil carian: giliran bermula dengan lagu itu sahaja, selebihnya dicadangkan ikut lagu yang sedang dimainkan */
function mzSeed(t){if(!t)return;mz.q=[t];mz.i=0;mz.qv++;mz.shuf=!!mz.set.shuf;mzLoad()}
/* ---- Giliran seterusnya: cadangan berkaitan ala YouTube, tanpa pendua ---- */
const MZK=new Map(),mzNorm=t=>{let s=(t.title||"").toLowerCase().replace(/\(.*?\)|\[.*?\]|\{.*?\}|【.*?】/g," ");const a=(t.ch||"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
 s=s.replace(/\b(official|video|audio|lyrics?|lirik|mv|hd|hq|4k|live|cover|remaster(ed)?|version|visuali[sz]er|karaoke|remix|slowed|reverb|sped|up|ft|feat|featuring|music|full|song|lagu)\b/g," ").replace(/[^a-z0-9\u00c0-\uffff]+/g," ");
 if(a.length>2)s=s.replace(a," ");s=s.replace(/\s+/g," ").trim();return s.length<3?a:s}; /* tajuk "Lagu - Remastered" kadang tersalah pecah: jika tajuk kosong guna medan artis */
const mzKey=t=>{let k=MZK.get(t.id);if(k==null){k=mzNorm(t);MZK.set(t.id,k)}return k},
 keySame=(x,y)=>!!x&&!!y&&(x==y||(Math.min(x.length,y.length)>=6&&(x.includes(y)||y.includes(x)))),
 mzSame=(a,b)=>a.id==b.id||keySame(mzKey(a),mzKey(b)),mzArt=t=>(t.ch||"").toLowerCase().replace(/[^a-z0-9]+/g,""),
 mzFresh=x=>!mz.q.some(q=>mzSame(q,x))&&!mz.hist.some(k=>keySame(k,mzKey(x))),
 mzDedupe=a=>{const o=[];for(const x of a)if(!o.some(y=>mzSame(y,x)))o.push(x);return o};
function mzQRef(){if(mz.qo&&$("zs").classList.contains("o")&&$("zs").dataset.k=="q")mzQueue()}
function mzFill(){if(mz.fp)return mz.fp;if(!mz.set.radio||!mz.cur||mz.q.length-1-mz.i>=4)return Promise.resolve();
 const v=mz.qv;mz.fill=1;mzQRef();
 return mz.fp=(async()=>{let m=[];try{m=await mzMore()}catch{}
  if(v==mz.qv)mz.q.push(...m.filter(mzFresh));mz.fill=0;mz.fp=null;mzQRef();if(v!=mz.qv)mzFill()})()}
function mzLoad(){const t=mz.q[mz.i];if(!t)return;const nw=!mz.cur||mz.cur.id!=t.id;mz.cur=t;mz.T[t.id]=t;
 {const k=mzKey(t);if(!mz.hist.some(h=>keySame(h,k)))mz.hist.push(k);if(mz.hist.length>300)mz.hist.shift()}
 if(nw)mzMood();mzFill();
 if(!mz.p)mzInit(t);else mz.p.loadVideoById(t.id);
 if(typeof ytp!="undefined"&&ytp&&ytp.pauseVideo)try{ytp.pauseVideo()}catch{}
 mzUI();mzMeta();const g0=t.g||mzGenre(t);
 if(g0!="Lain-lain")mzPost({op:"recent",track:t,genre:g0});else mzAiGenre(t).then(g=>mzPost({op:"recent",track:t,genre:g||g0}))}
function mzPP(){if(mz.p)mz.playing?mz.p.pauseVideo():mz.p.playVideo()}
function mzPrev(){if(!mz.p)return;if(mz.p.getCurrentTime()>3||mz.i<1){mz.p.seekTo(0,true);return}mz.i--;mzLoad()}
async function mzNext(auto){if(!mz.cur)return;if(mz.rep=="one"&&auto){mz.p.seekTo(0,true);mz.p.playVideo();return}
 let n=mz.i+1;if(mz.shuf&&mz.q.length>1){do{n=Math.floor(Math.random()*mz.q.length)}while(n==mz.i)}
 if(n>=mz.q.length){if(mz.rep=="all")n=0;else if(mz.set.radio){mzToast("📻 Mencari lagu berkaitan…");await mzFill();if(mz.i+1>=mz.q.length){mzToast("Tiada lagu berkaitan");return}n=mz.i+1}else{mzToast("Giliran tamat");return}}
 mz.i=n;mzLoad()}
async function mzMore(){const t=mz.cur;if(!t)return[];const jget=async u=>{try{const r=await fetch(u);return r.ok?await r.json():[]}catch{return[]}},
 clean=a=>(Array.isArray(a)?a:[]).map(mzT).filter(x=>x&&durOK(x.dur)&&mzFresh(x));
 let a=clean(await jget("/api/yt?related="+t.id));
 if(a.length<6){/* tak cukup: cari genre yang sama, dan lagu popular artis (bukan versi lain lagu yang sama) */
  const g=t.g||mzGenre(t),gg=MZG.find(x=>x[0]==g||mzGH(x[0])==g),qs=[gg?gg[3]:"",(t.ch||"")+" popular songs"].filter(q=>q.trim().length>3);
  for(const q of qs){if(a.length>=12)break;a=a.concat(clean(await jget("/api/yt?n=15&q="+encodeURIComponent(q.toLowerCase()))))}}
 a=mzDedupe(a).sort(()=>Math.random()-.5);
 const cnt={[mzArt(t)]:1},pick=[];/* variasi: paling banyak 2 lagu seartis, dan hanya 1 lagi daripada artis yang sedang dimainkan */
 for(const x of a){const k=mzArt(x);if((cnt[k]||0)>=2)continue;cnt[k]=(cnt[k]||0)+1;pick.push(x);if(pick.length>=8)break}
 return pick.map(x=>t.g?{...x,g:t.g}:x)}
async function mzRadio(i){const g=MZG[i];mzToast("📻 Memulakan radio "+g[0]+"…");
 try{const r=await fetch("/api/yt?n=20&q="+encodeURIComponent(g[3]));const a=(await r.json()).map(mzT).filter(x=>x&&durOK(x.dur));if(!a.length)throw 0;a.forEach(x=>x.g=mzGH(g[0]));a.sort(()=>Math.random()-.5);const a2=mzDedupe(a);a.length=0;a.push(...a2);mz.set.radio=1;mzSave();mzPlay(a,0);mzNP(1)}catch{mzToast("Radio tak dapat dimulakan")}}
function mzShufPlay(k){mzPlay(mz.L[k].slice().sort(()=>Math.random()-.5),0)}
function mzShuf(){mz.shuf=!mz.shuf;mzUI()}function mzRep(){mz.rep={off:"all",all:"one",one:"off"}[mz.rep];mzUI()}
function mzRadioT(){mz.set.radio=mz.set.radio?0:1;mzSave();mzUI();mzToast(mz.set.radio?"Radio hidup: lagu berkaitan akan dimainkan":"Radio mati")}
function mzVid(){mz.set.vid=mz.set.vid?0:1;mzSave();mzUI()}
function mzSetSpeed(x){mz.set.speed=x;mzSave();if(mz.p)mz.p.setPlaybackRate(x);mzUI();if(mz.tab=="set"&&role=="music")mzSet()}
function mzSpeed(){const a=[.75,1,1.25,1.5,2];mzSetSpeed(a[(a.indexOf(mz.set.speed)+1)%a.length])}
function mzVol(v){mz.set.vol=v;mzSave();if(mz.p)mz.p.setVolume(v);if($("zvo"))$("zvo").value=v}

function mzSleep(m){clearTimeout(mz.sl);mz.sleep=m;if(m){mz.sl=setTimeout(()=>{if(mz.p)mz.p.pauseVideo();mz.sleep=0;mzToast("🌙 Pemasa tidur: muzik dihentikan")},m*60000);mzToast("🌙 Muzik berhenti dalam "+m+" minit")}else mzToast("Pemasa tidur dimatikan")}
function mzSleepSheet(){mzSheet(1,"<b>🌙 Pemasa tidur</b>"+[15,30,45,60].map(m=>`<button onclick="mzSleep(${m});mzSheet(0)">${m} minit</button>`).join("")+'<button onclick="mzSleep(0);mzSheet(0)">Matikan</button>')}
function mzQueue(){mz.qo=1;const up=mz.q.slice(mz.i).map((t,j)=>({t,i:mz.i+j}));
 mzSheet(1,"<b>☰ Giliran seterusnya</b>"+(up.map(({t,i})=>`<button class="${i==mz.i?"on":""}" onclick="mz.i=${i};mzLoad();mzSheet(0)"><span>${esc(t.title)}<br><small>${esc(t.ch)}</small></span><small>${i==mz.i?"▶":""}</small></button>`).join("")||"<p class='mut'>Kosong</p>")+(mz.fill?"<p class='mut'>✨ Mencari lagu berkaitan…</p>":!mz.set.radio&&up.length<2?"<p class='mut'>Hidupkan radio dalam Tetapan untuk cadangan lagu berkaitan.</p>":""));$("zs").dataset.k="q"}
function mzLike(){const t=mz.cur;if(t)mzPost({op:"like",track:t}).then(mzUI)}
function mzAddPl(id){const t=mz.T[id];if(!t)return;mz.addT=id;
 mzSheet(1,"<b>Tambah ke playlist</b>"+mz.data.playlists.map(p=>`<button onclick="mzAdd('${p.id}')">${esc(p.name)}<small>${p.tracks.length} lagu</small></button>`).join("")+"<button onclick=\"mzNewPl(mz.addT)\">➕ Playlist baharu…</button><button onclick=\"mzSheet(0)\">Batal</button>")}
function mzAdd(pid){mzPost({op:"plAdd",id:pid,track:mz.T[mz.addT]}).then(()=>{mzSheet(0);mzToast("Ditambah ke playlist");if(mz.tab=="lib")mzLib()})}
function mzNewPl(tid){const n=prompt("Nama playlist baharu:");if(!n)return;mzPost({op:"plNew",name:n,track:tid?mz.T[tid]:null}).then(()=>{mzSheet(0);mzToast("Playlist dicipta");if(mz.tab=="lib")mzLib()})}
function mzOpenPl(id){mz.openPl=id;mz.lib="pl";mzTab("lib")}
function mzRenPl(id){const n=prompt("Nama baharu:");if(n)mzPost({op:"plRen",id,name:n}).then(mzLib)}
function mzDelPl(id){if(confirm("Padam playlist ini?"))mzPost({op:"plDel",id}).then(()=>{mz.openPl=null;mzLib()})}
function mzNP(o){mzPan(0,1);$("znp").classList.toggle("o",!!o);if(o){npLayout();mzUI()}mzPlace()}
setInterval(mzPlace,200);
{const k=$("zns");k.addEventListener("input",()=>{mz.drag=1;$("znc").textContent=fmt(+k.value);$("zlev").style.width=(+k.value/(+k.max||1)*100)+"%"});k.addEventListener("change",()=>{if(mz.p)mz.p.seekTo(+k.value,true);mz.drag=0})}
setInterval(()=>{const p=mz.p;if(!p||!p.getCurrentTime||!mz.cur)return;let c=0,d=0;try{c=p.getCurrentTime();d=p.getDuration()}catch{return}
 if(!d)return;$("nthin").style.width=$("zpb").style.width=$("zlev").style.width=(c/d*100)+"%";if(document.body.classList.contains("zdark"))$("zdr").textContent=fmt(c)+" / "+fmt(d);if(!mz.drag){$("zns").max=d;$("zns").value=c;$("znc").textContent=fmt(c)}$("znd").textContent=fmt(d);
 if(mzSn()&&navigator.mediaSession.setPositionState)try{navigator.mediaSession.setPositionState({duration:d,position:Math.min(c,d),playbackRate:mz.set.speed})}catch{}},500);

/* ---- kembali satu langkah dalam Music, dan skrin gelap (jimat bateri) ---- */
function mzBack(){if(mz.tab=="lib"&&mz.openPl){mz.openPl=null;mzLib();return true}if(mz.tab!="home"){mzTab("home");return true}return false}
{const sl=$("zsl"),hd=$("zhd");let x0=0,dr=0,mx=0,cx=0;
 hd.addEventListener("pointerdown",e=>{dr=1;x0=e.clientX;cx=0;mx=sl.clientWidth-hd.offsetWidth-8;hd.setPointerCapture(e.pointerId);hd.style.transition="none"});
 hd.addEventListener("pointermove",e=>{if(!dr)return;cx=Math.max(0,Math.min(mx,e.clientX-x0));hd.style.transform="translateX("+cx+"px)"});
 const end=()=>{if(!dr)return;dr=0;hd.style.transition="transform .25s";hd.style.transform="translateX(0)";if(cx>mx*.85)mzDark(0)};
 hd.addEventListener("pointerup",end);hd.addEventListener("pointercancel",end)}

/* ---- Pemain bilik lofi: gambar latar pengguna + animasi ---- */
const IW=1429,IH=2560,MQ=[[442,688],[1320,725],[1292,1368],[456,1246]],LQ=[[412,1820],[728,1905],[730,1950],[420,1865]],EQ=[[446,1708],[620,1752],[620,1842],[446,1802]];
//#hm-start
function hcoef(q){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,dt=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/dt,h=(dx1*sy-sx*dy1)/dt;return{a:x1-x0+g*x1,b:x3-x0+h*x3,c:x0,d:y1-y0+g*y1,e:y3-y0+h*y3,f:y0,g,h}}
const hm=(k,w,h)=>`matrix3d(${k.a/w},${k.d/w},0,${k.g/w},${k.b/h},${k.e/h},0,${k.h/h},0,0,1,0,${k.c},${k.f},0,1)`;
const hp=(k,u,v)=>{const d=k.g*u+k.h*v+1;return[(k.a*u+k.b*v+k.c)/d,(k.d*u+k.e*v+k.f)/d]};
//#hm-end
const npPt=(q,s,ox,oy)=>q.map(p=>[p[0]*s+ox,p[1]*s+oy]);
const IC={play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15L20 12z" fill="url(#gm)"/></svg>',pause:'<svg viewBox="0 0 24 24"><rect x="6" y="4.5" width="4.5" height="15" rx="1.5" fill="url(#gm)"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1.5" fill="url(#gm)"/></svg>'};
$("neq").innerHTML=Array.from({length:14},(_,i)=>`<i style="--i:${i};--r:${((i*7)%10)/10}"></i>`).join("");
$("nstars").innerHTML=Array.from({length:16},(_,i)=>{const x=200+((i*173)%1000),y=30+((i*97)%430),d=(i*.37%2.6).toFixed(2);return`<i style="left:calc(var(--ox) + var(--s)*${x}px);top:calc(var(--oy) + var(--s)*${y}px);animation-delay:-${d}s"></i>`}).join("");
function npLayout(){const np=$("znp"),W=np.clientWidth,H=np.clientHeight;if(!W||!H)return;const s=Math.max(W/IW,H/IH),ox=(W-IW*s)/2,oy=(H-IH*s)/2;
 mz.nq={s,ox,oy};np.style.setProperty("--s",s);np.style.setProperty("--ox",ox+"px");np.style.setProperty("--oy",oy+"px");
 const b=$("nbg").style;b.width=IW*s+"px";b.height=IH*s+"px";b.left=ox+"px";b.top=oy+"px";
 const put=(id,q,w,h)=>{const e=$(id);e.style.width=w+"px";e.style.height=h+"px";e.style.transform=hm(hcoef(npPt(q,s,ox,oy)),w,h)};
 put("nmon",MQ,100,100);put("nlcd",LQ,300,44);put("neq",EQ,180,96)}
addEventListener("resize",()=>{if($("znp").classList.contains("o"))npLayout()});
function mzUI(){const t=mz.cur;if(!t)return;document.body.classList.add("zon");
 $("zpt").textContent=t.title;$("zpa").textContent=t.ch;const s="▶ "+t.title+" · "+t.ch+"   ♪   ",tx=$("znt");if(tx.dataset.t!=s){tx.dataset.t=s;tx.textContent=s}
 const lk=mz.data.liked.some(x=>x.id==t.id);$("znl").textContent=lk?"♥":"♡";$("znl").classList.toggle("on",lk);
 $("zpp").textContent=mz.playing?"⏸":"▶";$("znp3").innerHTML=mz.playing?IC.pause:IC.play;
 $("znh").classList.toggle("on",mz.shuf);$("znr").classList.toggle("on",mz.rep!="off");$("znr").dataset.r=mz.rep=="one"?"1":"";
 $("znp").classList.toggle("pl",!!mz.playing);mzPlace()}
function mzPlace(){if(document.body.classList.contains("zdark"))return;const v=$("zv");if(!mz.cur){v.style.display="none";return}
 const set=c=>{if(v.dataset.c!=c){v.dataset.c=c;v.style.cssText=c}},np=$("znp").classList.contains("o"),mini=getComputedStyle($("zmp")).display!="none";
 v.classList.toggle("scr",!!(np&&mz.nq));
 if(np&&mz.nq){const{s,ox,oy}=mz.nq,c=hcoef(npPt(MQ,s,ox,oy)),k=hcoef([hp(c,.07,.12),hp(c,.93,.12),hp(c,.93,.88),hp(c,.07,.88)]);
  set(`display:block;position:fixed;left:0;top:0;width:640px;height:360px;transform-origin:0 0;transform:${hm(k,640,360)};z-index:86;overflow:hidden`);return}
 const t=mini?$("zmv"):null;if(!t){set("display:block;position:fixed;left:-9999px;top:0;width:200px;height:113px");return}
 const r=t.getBoundingClientRect();set(`display:block;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:67;border-radius:8px;overflow:hidden`)}
/* ---- Analisis genre ---- */
//#gen-start
const GENRES=[["Lo-fi / Chill",/lo-?fi|chill|study|relax|sleep|ambient/i],["Jazz",/jazz|bossa|saxophone|swing/i],["Klasik",/classical|symphony|orchestra|piano solo|beethoven|mozart|chopin/i],["Rock",/rock|metal|punk|grunge|kapak/i],["Hip-Hop",/hip.?hop|\brap\b|trap|drill/i],["R&B / Soul",/r&b|rnb|soul/i],["K-Pop",/k-?pop|bts|blackpink|twice|newjeans|stray kids/i],["Dangdut",/dangdut|koplo/i],["Nasyid / Religi",/nasyid|selawat|qasidah|islamic|zikir|raihan|maher zain|hijjaz|sami yusuf/i],["Akustik",/acoustic|akustik|unplugged/i],["Elektronik",/\bedm\b|techno|house music|remix|electro|\bdj\b/i],["Indie",/indie|alternative/i],["Pop",/\bpop\b/i],["Jiwang / Balada",/jiwang|balada|ballad|cinta|rindu|sayang|kasih|hati|kenangan|setia/i],["Folk / Country",/folk|country|bluegrass/i],["Reggae",/reggae|\bska\b/i]];
const GH={"Rock Kapak":"Rock","Lo-fi":"Lo-fi / Chill","Fokus":"Lo-fi / Chill","R&B":"R&B / Soul","Jiwang":"Jiwang / Balada","Nasyid":"Nasyid / Religi","Workout":"Elektronik"};
const mzGH=n=>GH[n]||n;
function mzGenre(t){const x=(t.title||"")+" "+(t.ch||"");for(const[n,r]of GENRES)if(r.test(x))return n;return"Lain-lain"}
//#gen-end
const GCOL=["#3d8bff","#35e8d4","#b061ff","#ff5fa8","#ffc22e","#2ee66b","#ff8a3d","#6ae0ff"];
/* ---- AI genre (pilihan): /api/genre perlu ANTHROPIC_API_KEY di Netlify; tanpa kunci app guna peraturan sahaja ---- */
const AIG=JSON.parse(L.gai||"{}");
async function mzAiGenre(t){const k=((t.title||"")+"|"+(t.ch||"")).toLowerCase().slice(0,120);if(AIG[k])return AIG[k];if(mz.aiOff)return null;
 try{const r=await fetch("/api/genre",{method:"POST",body:JSON.stringify({tracks:[{title:t.title,ch:t.ch}]})});
  if(r.status==501){mz.aiOff=1;return null}if(!r.ok)return null;const g=((await r.json()).genres||[])[0];
  if(g&&g!="Lain-lain"){AIG[k]=g;const ks=Object.keys(AIG);if(ks.length>300)delete AIG[ks[0]];L.gai=JSON.stringify(AIG)}return g||null}catch{return null}}
async function mzAiSum(){const b=$("zaib"),o=$("zai"),st=mz.data.stats||{};if(!b||!o)return;b.disabled=true;b.textContent="Menganalisis…";
 try{const r=await fetch("/api/genre",{method:"POST",body:JSON.stringify({summary:{plays:st.plays||0,genres:st.genres||{},artists:Object.fromEntries(Object.entries(st.artists||{}).sort((x,y)=>y[1]-x[1]).slice(0,8))}})});
  if(r.status==501)mz.aiTxt="AI belum diaktifkan. Pemilik app perlu letak ANTHROPIC_API_KEY di Netlify (Site settings → Environment variables).";
  else if(!r.ok)mz.aiTxt="Analisis AI gagal buat masa ini. Cuba lagi sebentar lagi.";
  else mz.aiTxt=(await r.json()).text||"Tiada analisis diterima."}catch{mz.aiTxt="Analisis AI gagal. Semak sambungan internet."}
 if(mz.tab=="stats"&&role=="music")mzStats()}
function mzStats(){const st=mz.data.stats||{plays:0,genres:{},artists:{}},g=Object.entries(st.genres||{}).sort((a,b)=>b[1]-a[1]),tot=g.reduce((a,b)=>a+b[1],0)||1,ar=Object.entries(st.artists||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 let h='<h2 class="zgr">Diagnostik Genre</h2>';
 if(!st.plays){$("zm").innerHTML=h+'<p class="mut zem">Belum ada data. Mainkan beberapa lagu dan genre yang kerap anda dengar akan dipaparkan di sini.</p>';return}
 h+=`<section class="zbx"><div class="zsum"><div><b>${st.plays}</b><span>Lagu dimainkan</span></div><div><b>${esc(g[0]?g[0][0]:"-")}</b><span>Genre teratas</span></div><div><b>${esc(ar[0]?ar[0][0]:"-")}</b><span>Artis teratas</span></div></div></section>`;
 h+=`<section class="zbx"><h3>🎼 Genre yang kerap didengar</h3>${g.slice(0,8).map((x,i)=>{const p=Math.round(x[1]/tot*100);return`<div class="zbl"><span>${esc(x[0])}</span><span>${p}%</span></div><div class="zbt"><i style="width:${p}%;background:${GCOL[i%8]}"></i></div>`}).join("")}<div style="height:8px"></div></section>`;
 if(ar.length)h+=`<section class="zbx"><h3>🎤 Artis teratas</h3>${ar.map((x,i)=>`<div class="zro"><span>${i+1}. ${esc(x[0])}</span><span class="mut">${x[1]}x</span></div>`).join("")}</section>`;
 const top=g[0]?g[0][0]:"",gi=MZG.findIndex(x=>mzGH(x[0])==top);
 h+=`<section class="zbx"><h3>💡 Cadangan</h3><p class="zinf">Anda paling kerap mendengar <b>${esc(top)}</b> (${Math.round((g[0]?g[0][1]:0)/tot*100)}%).${gi>=0?" Mahu terus dengan radio genre ini?":""}</p>${gi>=0?`<button class="zbtn zw" onclick="mzRadio(${gi})">📻 Mulakan radio ${esc(MZG[gi][0])}</button>`:""}</section>`;
 h+=`<section class="zbx"><h3>✨ Analisis AI</h3><p id="zai" class="zinf">${esc(mz.aiTxt||"Biar AI baca sejarah dengar anda dan terangkan citarasa muzik anda.")}</p><button class="zbtn zw" id="zaib" onclick="mzAiSum()">✨ Jana analisis AI</button></section>`;
 $("zm").innerHTML=h+'<p class="zinf">Genre dikesan daripada tajuk, artis dan radio yang dipilih. Lagu yang tak dikenali dikategorikan oleh AI jika ia diaktifkan; jika tidak, ia masuk "Lain-lain".</p>'}
function mzSetBtn(){if(mz.tab=="set")mzTab(mz.prev&&mz.prev!="set"?mz.prev:"home");else{mz.prev=mz.tab;mzTab("set")}}
const vnotes=()=>VNOTA.length?`<section class="zbx"><h3>📝 Nota versi</h3>${VNOTA.slice(0,6).map(n=>`<p class="zinf"><b>${esc(String(n.versi))}</b> · ${esc(n.tarikh||"")}<br>${(n.catatan||[]).map(c=>"• "+esc(c)).join("<br>")}</p>`).join("")}</section>`:"";
/* ---- skrin gelap: betul-betul hitam; slider hanya muncul bila disentuh ---- */
function mzDark(o){const d=$("zdk"),tc=document.querySelector('meta[name="theme-color"]');if(o){lock();if(tc)tc.content="#000";$("zdt").textContent=mz.cur?mz.cur.title+" · "+mz.cur.ch:"MYOSIGHT";$("zdr").textContent="";d.classList.remove("rv");d.classList.add("o");document.body.classList.add("zdark")}else{d.classList.remove("o","rv");document.body.classList.remove("zdark");thApply();mzPlace()}}
{const d=$("zdk");let tm=0;d.addEventListener("pointerdown",()=>{d.classList.add("rv");clearTimeout(tm);tm=setTimeout(()=>d.classList.remove("rv"),4000)})}

/* ---- suasana cuaca: dijana sekali, ditukar setiap kali lagu bertukar ---- */
const MOODS=["sunset","night","morning","rain","snow","rainbow"];
function mzMood(){const np=$("znp");if(!np)return;let m;do m=MOODS[Math.floor(Math.random()*MOODS.length)];while(m==mz.mood);mz.mood=m;MOODS.forEach(x=>np.classList.toggle("m-"+x,x==m))}
{const R=(a,b)=>a+Math.random()*(b-a),f=(n,g)=>Array.from({length:n},(_,i)=>g(i)).join("");
 $("nwx").innerHTML='<i class="wt"></i><i class="wsd"></i><i class="wsun"></i><i class="wmoon"></i><i class="wbow"></i>'
  +f(3,i=>`<b class="bd" style="--y:${5+i*5}%;--d:${-i*5}s;--t:${16+i*3}s"><i></i><i></i></b>`)
  +f(14,()=>`<u class="wl" style="left:${(13+R(0,16)).toFixed(1)}%;top:${(29+R(0,8)).toFixed(1)}%;--d:${-R(0,4).toFixed(1)}s"></u>`)
  +f(34,()=>`<s class="wr" style="left:${R(8,104).toFixed(1)}%;--d:${-R(0,1).toFixed(2)}s;--t:${R(.55,.95).toFixed(2)}s"></s>`)
  +f(30,()=>`<s class="wsn" style="left:${R(8,100).toFixed(1)}%;--z:${R(2.5,5).toFixed(1)}px;--d:${-R(0,8).toFixed(1)}s;--t:${R(5,9).toFixed(1)}s;--w:${R(-28,28).toFixed(0)}px"></s>`)
  +'<i class="wfl"></i>';mzMood()}
/* ---- papan kawalan: tersembunyi, muncul bila dibuka, tutup sendiri selepas 5 saat tanpa sentuhan ---- */
function mzPan(o,now){const p=$("npan");clearTimeout(mz.panT);if(o==null)o=!p.classList.contains("show");
 if(o){clearTimeout(mz.byeT);p.classList.remove("bye");p.classList.add("show");mzPanArm()}
 else{const was=p.classList.contains("show");p.classList.remove("show");if(was&&!now){p.classList.add("bye");clearTimeout(mz.byeT);mz.byeT=setTimeout(()=>p.classList.remove("bye"),900)}else p.classList.remove("bye")}
 $("nctl").classList.toggle("on",!!o)}
function mzPanArm(){clearTimeout(mz.panT);if($("npan").classList.contains("show"))mz.panT=setTimeout(()=>{if(mz.drag)mzPanArm();else mzPan(0)},5000)}
{const p=$("npan");["pointerdown","pointermove","input","change","click","touchstart"].forEach(t=>p.addEventListener(t,mzPanArm,{passive:true}));$("znp").addEventListener("pointerdown",mzPanArm,{capture:true,passive:true})}
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:`
/* ===== Monitor: skrin bersih, tak boleh disentuh, serasi dengan lukisan ===== */
#zv{pointer-events:none!important;overflow:hidden}
#zv iframe{position:absolute;left:0;top:-19.5%;width:100%;height:139%;border:0;pointer-events:none}/* lebihan atas/bawah dipotong: tajuk & logo YouTube tak kelihatan */
#zv.scr iframe{filter:contrast(.84) brightness(.9) saturate(.8) sepia(.12) hue-rotate(-14deg)}
#zv::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .6s}
#zv.scr::after{opacity:1;background:linear-gradient(118deg,rgba(255,255,255,.17) 0%,rgba(255,255,255,.05) 26%,transparent 38%),repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 1px,transparent 1px 4px),radial-gradient(125% 105% at 50% 50%,transparent 52%,rgba(14,6,48,.6) 100%),linear-gradient(180deg,rgba(125,110,255,.18),rgba(255,140,215,.16));box-shadow:inset 0 0 46px rgba(20,8,70,.75),inset 0 0 6px rgba(0,0,0,.9)}
.zvm{position:absolute;inset:0;z-index:2;background:#0a0618;opacity:1;transition:opacity .6s;pointer-events:none}#zv.on .zvm{opacity:0}#zv.on.pz .zvm{opacity:.5}
/* ===== Cuaca & suasana ===== */
.nroom{inset:0;transition:background-color 1.8s ease}
#znp.m-night .nroom{background:rgba(8,10,62,.34)}#znp.m-morning .nroom{background:rgba(255,226,170,.14)}#znp.m-rain .nroom{background:rgba(35,50,92,.26)}#znp.m-snow .nroom{background:rgba(205,225,255,.14)}#znp.m-rainbow .nroom{background:rgba(255,245,235,.07)}
.nwx{left:var(--ox);top:var(--oy);width:calc(var(--s)*1429px);height:calc(var(--s)*2560px);clip-path:url(#nwc);overflow:hidden}
.nwx>*{position:absolute;display:block;opacity:0;transition:opacity 1.8s ease,background-color 1.8s ease}
.nwx>.wt{inset:0;opacity:1;background-color:transparent}
#znp.m-night .wt{background-color:rgba(6,10,72,.62)}#znp.m-morning .wt{background-color:rgba(255,214,150,.3)}#znp.m-rain .wt{background-color:rgba(55,70,112,.58)}#znp.m-snow .wt{background-color:rgba(215,228,255,.42)}#znp.m-rainbow .wt{background-color:rgba(255,238,225,.18)}
.nstars{transition:opacity 1.8s}#znp.m-morning .nstars,#znp.m-rain .nstars,#znp.m-snow .nstars,#znp.m-rainbow .nstars{opacity:0}
.wsd{left:4%;top:22%;width:34%;height:19%;background:radial-gradient(ellipse at 50% 100%,rgba(255,165,110,.8),rgba(255,120,150,.3) 45%,transparent 72%);animation:wpulse 6s ease-in-out infinite}#znp.m-sunset .wsd{opacity:1}
.wsun{left:58%;top:-5%;width:34%;height:15%;background:radial-gradient(circle,#fff8c8 0 12%,rgba(255,226,130,.6) 30%,transparent 68%);animation:wpulse 4.5s ease-in-out infinite}#znp.m-morning .wsun{opacity:1}
.wmoon{left:66%;top:2.5%;width:8.5%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 36%,#fffbe8,#f2e9c4 55%,#cbbd92);box-shadow:0 0 34px 12px rgba(255,248,200,.42);animation:wbob 7s ease-in-out infinite}#znp.m-night .wmoon{opacity:1}
.wl{width:calc(var(--s)*10px);height:calc(var(--s)*10px);border-radius:2px;background:#ffe7a0;box-shadow:0 0 7px 2px rgba(255,220,140,.8);opacity:0;animation:wlt 3.4s ease-in-out var(--d) infinite}#znp{--wlo:0}#znp.m-night{--wlo:1}#znp.m-sunset{--wlo:.55}#znp.m-rain{--wlo:.45}#znp.m-snow{--wlo:.7}
.wbow{left:6%;top:1%;width:88%;height:36%;background:radial-gradient(circle at 50% 100%,transparent 0 56%,rgba(255,70,70,.6) 57%,rgba(255,160,50,.6) 60%,rgba(255,235,70,.55) 63%,rgba(90,220,110,.55) 66%,rgba(70,170,255,.55) 69%,rgba(130,90,255,.55) 72%,transparent 74%);filter:blur(1.5px) brightness(1);animation:wshim 5s ease-in-out infinite}#znp.m-rainbow .wbow{opacity:.9}
.bd{left:-8%;top:var(--y);width:calc(var(--s)*70px);height:calc(var(--s)*30px);animation:wbird var(--t) linear var(--d) infinite}#znp.m-morning .bd{opacity:1}
.bd i{position:absolute;top:0;width:52%;height:100%;border-top:2px solid #2d2152;border-radius:70% 30% 0 0/100% 100% 0 0;animation:wflap .42s ease-in-out infinite alternate}.bd i:first-child{left:0;transform-origin:100% 100%}.bd i:last-child{right:0;transform-origin:0 100%;animation-name:wflap2}
.wr{top:-4%;width:2px;height:calc(var(--s)*48px);background:linear-gradient(transparent,rgba(195,218,255,.9));transform:rotate(12deg);animation:wrain var(--t) linear var(--d) infinite}#znp.m-rain .wr{opacity:1}
.wsn{top:-3%;width:var(--z);height:var(--z);border-radius:50%;background:#fff;box-shadow:0 0 5px #fff;animation:wsnow var(--t) linear var(--d) infinite}#znp.m-snow .wsn{opacity:.9}
.wfl{inset:0;background:#fff;transition:none}#znp.m-rain .wfl{animation:wflash 9s linear infinite}
@keyframes wrain{to{transform:translate(calc(var(--s)*-230px),calc(var(--s)*1120px)) rotate(12deg)}}
@keyframes wsnow{0%{transform:translate(0,0)}50%{transform:translate(var(--w),calc(var(--s)*520px))}100%{transform:translate(0,calc(var(--s)*1120px))}}
@keyframes wbird{from{transform:translateX(0)}to{transform:translateX(calc(var(--s)*1800px))}}
@keyframes wflap{from{transform:rotate(-24deg)}to{transform:rotate(14deg)}}@keyframes wflap2{from{transform:rotate(24deg)}to{transform:rotate(-14deg)}}
@keyframes wflash{0%,91%,100%{opacity:0}92%{opacity:.55}93%{opacity:.05}94%{opacity:.42}96%{opacity:0}}
@keyframes wpulse{50%{transform:scale(1.12);filter:brightness(1.2)}}@keyframes wlt{0%,100%{opacity:calc(var(--wlo)*.25)}50%{opacity:var(--wlo)}}@keyframes wshim{50%{filter:blur(2px) brightness(1.25) saturate(1.2)}}@keyframes wbob{50%{transform:translateY(calc(var(--s)*14px))}}
#znp:not(.pl) .nwx *{animation-play-state:paused}
/* ===== Papan kawalan auto-sembunyi ===== */
.nmid{display:flex;gap:10px}#nctl{transition:box-shadow .3s,border-color .3s}#nctl.on{border-color:#b9ffd9;box-shadow:0 0 16px rgba(185,255,217,.65)}
.npan{clip-path:inset(-26px -26px calc(100% + 26px) -26px);opacity:0;visibility:hidden;pointer-events:none;transform:translateY(-8px) scale(.97);filter:blur(3px);transition:clip-path .75s cubic-bezier(.2,.9,.25,1),opacity .5s ease,transform .7s cubic-bezier(.2,.9,.25,1),filter .6s,visibility 0s .75s}
.npan.show{clip-path:inset(-26px);opacity:1;visibility:visible;pointer-events:auto;transform:none;filter:none;transition:clip-path .85s cubic-bezier(.2,.9,.25,1),opacity .35s ease,transform .8s cubic-bezier(.2,.9,.25,1),filter .6s,visibility 0s}
.nshn{position:absolute;inset:0;border-radius:12px;overflow:hidden;pointer-events:none}.nshn i{position:absolute;inset:0;background:linear-gradient(105deg,transparent 32%,rgba(255,255,255,.6) 50%,transparent 68%);transform:translateX(-130%);mix-blend-mode:overlay}
.npan.show .nshn i{animation:nsheen 1s .12s ease-out both}@keyframes nsheen{to{transform:translateX(130%)}}
.nsp{position:absolute;inset:-14px;pointer-events:none}.nsp b{position:absolute;left:var(--x);top:var(--y);font-size:var(--z);line-height:1;color:var(--c);text-shadow:0 0 9px currentColor;opacity:0}
.npan.show .nsp b{animation:nspd 1.15s ease-out var(--d) both}.npan.bye .nsp b{animation:nspu .75s ease-in var(--d) both}
@keyframes nspd{0%{opacity:0;transform:translateY(-22px) scale(.2) rotate(0)}35%{opacity:1;transform:translateY(2px) scale(1.25) rotate(90deg)}100%{opacity:0;transform:translateY(16px) scale(.4) rotate(200deg)}}
@keyframes nspu{0%{opacity:0;transform:translateY(8px) scale(.4)}40%{opacity:1;transform:translateY(-6px) scale(1.15) rotate(70deg)}100%{opacity:0;transform:translateY(-26px) scale(.2) rotate(180deg)}}
#nthin{position:absolute;left:0;bottom:0;height:calc(env(safe-area-inset-bottom) + 3px);width:0;background:linear-gradient(90deg,#ff9fd8,#9ed4ff);box-shadow:0 0 10px rgba(255,160,220,.7);opacity:.85;transition:opacity .4s;pointer-events:none}.npan.show~#nthin{opacity:0}
`}));
