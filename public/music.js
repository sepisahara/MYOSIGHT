/* MYOSIGHT MUSIC: streaming YouTube (carian, playlist, terkini, radio, main seterusnya automatik) */
const MZG=[["Pop","🎤","#ff5fa8,#b061ff","pop hits mix"],["Rock","🎸","#ff6a3d,#b0123a","rock classics mix"],["Hip-Hop","🎧","#ffc22e,#ff6a1a","hip hop hits mix"],["R&B","💜","#7a5cff,#3d8bff","r&b soul mix"],["Indie","🌿","#35e8d4,#1fa36b","indie songs mix"],["Akustik","🪕","#ffb86b,#c06a2b","acoustic songs mix"],["Jiwang","💔","#ff5fa8,#7a1d5c","lagu jiwang malaysia"],["Rock Kapak","🔥","#ff3d3d,#5c0f0f","rock kapak malaysia 90an"],["Nasyid","🕌","#35e8d4,#1f6fb0","nasyid terbaik"],["Dangdut","🥁","#ffc22e,#c0392b","dangdut hits"],["K-Pop","✨","#b061ff,#3d8bff","kpop hits mix"],["Lo-fi","☕","#6a8bff,#2b2f66","lofi chill beats"],["Workout","💪","#2ee66b,#0f5c3a","workout music mix"],["Fokus","🧠","#3d8bff,#0f2a5c","focus study music"]];
let mz={p:null,q:[],i:-1,cur:null,shuf:false,rep:"off",playing:false,tab:"home",lib:"pl",openPl:null,lastQ:"",lastR:[],data:{recent:[],liked:[],playlists:[]},T:{},L:{},lc:0,drag:0,sleep:0,
 set:Object.assign({radio:1,shuf:0,speed:1,vol:100,vid:0},JSON.parse(L.mzs||"{}"))};
const mzSave=()=>{L.mzs=JSON.stringify(mz.set)};
//#pure-start
const durOK=d=>{if(!d)return true;const p=String(d).split(":").map(Number);const s=p.length==3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];return s>=60&&s<=720};
function mzT(x){if(!x||!x.id)return null;let ti=x.title||"",ar=(x.ch||"").replace(/\s*-\s*Topic$/i,"").replace(/VEVO$/i,"").trim();
 ti=ti.replace(/\s*[\(\[][^\)\]]*(official|video|audio|lyric|lirik|mv|hd|4k|visualizer|live)[^\)\]]*[\)\]]/ig,"").trim();
 const m=ti.match(/^(.{2,40}?)\s[-–—]\s(.+)$/);if(m){ar=m[1];ti=m[2]}
 return{id:x.id,title:ti||x.title,ch:ar,th:`https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`,dur:x.dur||""}}
//#pure-end
document.body.insertAdjacentHTML("beforeend",`
<div id="zu" class="hide"><header class="mh"><button class="ib" onclick="goHome()" aria-label="Menu utama">‹</button><div class="logo"><img src="/logo-m.png" alt=""><b>MUSIC</b></div><span class="sp"></span><button class="ib" onclick="mzTab('set')" aria-label="Tetapan">⚙</button></header><main id="zm"></main></div>
<nav id="zn"><button data-t="home">🏠<small>Utama</small></button><button data-t="search">🔍<small>Cari</small></button><button data-t="lib">📚<small>Pustaka</small></button><button data-t="set">⚙️<small>Tetapan</small></button></nav>
<div id="zmp"><i id="zpb"></i><div id="zmv"></div><div class="zmq" onclick="mzNP(1)"><b id="zpt"></b><span id="zpa"></span></div><button id="zpp" onclick="mzPP()" aria-label="Main">▶</button><button onclick="mzNext()" aria-label="Seterusnya">⏭</button></div>
<div id="znp"><div id="znbg"></div><div class="znh"><button onclick="mzNP(0)" aria-label="Kecilkan">⌄</button><span>SEDANG DIMAINKAN</span><button onclick="mzQueue()" aria-label="Giliran">☰</button></div>
<div class="zcv" id="zcv"><img id="zni" alt=""><div id="znv"></div></div>
<div class="znt"><div class="zti"><b id="znt"></b><span id="zna"></span></div><button id="znl" onclick="mzLike()" aria-label="Suka">♡</button></div>
<div class="zsk"><input id="zns" type="range" min="0" max="100" value="0" step="1"><div><span id="znc">0:00</span><span id="znd">0:00</span></div></div>
<div class="zct"><button id="znh" onclick="mzShuf()">🔀</button><button onclick="mzPrev()">⏮</button><button id="znp3" class="zbig" onclick="mzPP()">▶</button><button onclick="mzNext()">⏭</button><button id="znr" onclick="mzRep()">🔁</button></div>
<div class="zc2"><button onclick="mzAddPl(mz.cur&&mz.cur.id)">➕<small>Playlist</small></button><button id="zno" onclick="mzRadioT()">📻<small>Radio</small></button><button onclick="mzSleepSheet()">🌙<small>Tidur</small></button><button onclick="mzVid()">🎞<small>Video</small></button><button id="zsp" onclick="mzSpeed()">1x<small>Laju</small></button></div>
<div class="zvl">🔈<input id="zvo" type="range" min="0" max="100" value="100">🔊</div></div>
<div id="zs"></div><div id="zt"></div><div id="zv"><div id="zvp"></div></div>`);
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
#znp{display:none;position:fixed;inset:0;z-index:80;flex-direction:column;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top) + 8px) 20px calc(env(safe-area-inset-bottom) + 16px);overflow:auto;background:#060a14;animation:fadeUp .3s both}#znp.o{display:flex}
#znbg{position:absolute;inset:-30px;z-index:-1;background-size:cover;background-position:center;filter:blur(44px) brightness(.5) saturate(1.5)}
.znh{width:100%;max-width:420px;display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:.2em;font-weight:800}.znh button{width:42px;height:42px;border-radius:50%;border:0;background:var(--gl);font-size:20px;color:inherit}
.zcv{position:relative;width:min(76vw,300px);aspect-ratio:1;border-radius:20px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.6);flex:none;background:#000}.zcv img{width:100%;height:100%;object-fit:cover}
#znv{position:absolute;right:8px;bottom:8px;width:46%;aspect-ratio:16/9;border-radius:10px}.zcv.vid #znv{inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:0}.zcv.vid img{opacity:0}
.znt{width:100%;max-width:420px;display:flex;align-items:center;gap:10px}.zti{flex:1;min-width:0}.zti b{display:block;font-size:19px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.zti span{font-size:14px;color:var(--mu)}
.znt button{width:46px;height:46px;border-radius:50%;border:0;background:none;font-size:24px;color:inherit}.znt button.on{color:#ff5fa8}
.zsk{width:100%;max-width:420px}.zsk input{width:100%;accent-color:var(--ac2);height:26px}.zsk div{display:flex;justify-content:space-between;font-size:11px;color:var(--mu)}
.zct{width:100%;max-width:420px;display:flex;justify-content:space-between;align-items:center}.zct button{width:52px;height:52px;border-radius:50%;border:0;background:none;font-size:24px;color:inherit}.zct button.on{color:var(--ac2)}
.zct .zbig{width:70px;height:70px;background:var(--gr);font-size:28px;box-shadow:0 8px 28px rgba(61,139,255,.5)}
.zc2{width:100%;max-width:420px;display:flex;justify-content:space-between}.zc2 button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border:0;background:none;font-size:20px;color:inherit}.zc2 small{font-size:10px;color:var(--mu)}.zc2 button.on small{color:var(--ac2)}
.zvl{width:100%;max-width:420px;display:flex;align-items:center;gap:8px;font-size:14px}.zvl input{flex:1;accent-color:var(--ac2)}
#zs{display:none;position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);align-items:flex-end;justify-content:center}#zs.o{display:flex}
.zsh2{width:min(100%,520px);max-height:70vh;overflow:auto;background:#0e1628;border-radius:22px 22px 0 0;border:1px solid var(--bd);padding:14px 14px calc(env(safe-area-inset-bottom) + 14px);animation:rise .25s both}
.zsh2>b{display:block;margin:4px 0 10px;font-size:15px}.zsh2>button{display:flex;justify-content:space-between;align-items:center;width:100%;padding:13px 12px;margin-bottom:6px;border-radius:12px;border:1px solid var(--bd);background:var(--gl);font-size:14px;color:inherit;text-align:left}.zsh2 small{color:var(--mu)}.zsh2>button.on{border-color:var(--ac2)}
#zt{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 190px);transform:translateX(-50%) translateY(10px);z-index:100;padding:10px 16px;border-radius:99px;background:rgba(20,30,52,.97);border:1px solid var(--bd);font-size:13px;opacity:0;pointer-events:none;transition:.25s;max-width:90vw}#zt.o{opacity:1;transform:translateX(-50%)}
#zv{display:none;background:#000}#zv iframe{width:100%;height:100%;border:0}
`;document.head.appendChild(zs);
/* ---- asas ---- */
function mzToast(m){const e=$("zt");e.textContent=m;e.classList.add("o");clearTimeout(mzToast.t);mzToast.t=setTimeout(()=>e.classList.remove("o"),2200)}
const mzReg=a=>{const k="L"+(++mz.lc);mz.L[k]=a;return k};
const mzCard=(t,k,i)=>{mz.T[t.id]=t;return`<div class="mc" onclick="mzPlayK('${k}',${i})"><div class="mi"><img loading="lazy" src="${esc(t.th)}" alt=""></div><b>${esc(t.title)}</b><span>${esc(t.ch)}</span></div>`};
const mzPlCard=p=>`<div class="mc" onclick="mzOpenPl('${p.id}')"><div class="mi">${p.tracks[0]?`<img loading="lazy" src="${esc(p.tracks[0].th)}" alt="">`:'<span class="zpe">♪</span>'}</div><b>${esc(p.name)}</b><span>${p.tracks.length} lagu</span></div>`;
const mzRow=(t,k,i,x="")=>{mz.T[t.id]=t;const on=mz.cur&&mz.cur.id==t.id;return`<div class="mr${on?" on":""}" onclick="mzPlayK('${k}',${i})"><img loading="lazy" src="${esc(t.th)}" alt=""><div class="mt2"><b>${esc(t.title)}</b><span>${esc(t.ch)}${t.dur?" · "+esc(t.dur):""}</span></div>${on&&mz.playing?'<span class="eqm"><i></i><i></i><i></i></span>':""}<button onclick="event.stopPropagation();mzAddPl('${t.id}')" aria-label="Tambah ke playlist">➕</button>${x}</div>`};
const mzPlayK=(k,i)=>mzPlay(mz.L[k],i);
async function mzData(){try{mz.data=await(await fetch("/api/music")).json()}catch{}}
async function mzPost(b){try{const r=await fetch("/api/music",{method:"POST",body:JSON.stringify(b)});mz.data=await r.json()}catch{mzToast("Gagal simpan")}return mz.data}
function mzSheet(o,h){if(h!=null)$("zs").innerHTML=`<div class="zsh2">${h}</div>`;$("zs").classList.toggle("o",!!o)}
$("zs").addEventListener("click",e=>{if(e.target==$("zs"))mzSheet(0)});
/* ---- halaman ---- */
function mzOpen(){role="music";document.body.classList.add("music");$("home").classList.add("hide");$("app").classList.add("hide");$("zu").classList.remove("hide");history.pushState(null,"");mzTab(mz.tab);mzData().then(()=>{if(role=="music"&&(mz.tab=="home"||mz.tab=="lib"))mzTab(mz.tab)})}
{const g0=go;go=function(r){if(r=="music"){mzOpen();return}return g0(r)}}
function mzTab(t){if(role!="music")mzOpen();mz.tab=t;[...$("zn").children].forEach(b=>b.classList.toggle("on",b.dataset.t==t));({home:mzHome,search:mzSearchUI,lib:mzLib,set:mzSet})[t]();scrollTo(0,0)}
$("zn").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(b)mzTab(b.dataset.t)});
function mzHome(){mz.L={};const d=mz.data,hr=new Date().getHours(),g=hr<11?"Selamat pagi":hr<15?"Selamat tengah hari":hr<19?"Selamat petang":"Selamat malam";
 const shelf=(ti,a,fn)=>a.length?`<section class="zsh"><h3>${ti}</h3><div class="zhs">${fn(a)}</div></section>`:"";
 const rc=d.recent.slice(0,12),k=mzReg(rc),lk=d.liked.slice(0,20),k2=mzReg(lk);let h=`<h2 class="zgr">${g} 👋</h2>`;
 if(rc.length)h+=`<div class="zqp">${rc.slice(0,6).map((t,i)=>`<div class="zq" onclick="mzPlayK('${k}',${i})"><img src="${esc(t.th)}" alt=""><b>${esc(t.title)}</b></div>`).join("")}</div>`;
 h+=shelf("Dimainkan baru-baru ini",rc,a=>a.map((t,i)=>mzCard(t,k,i)).join(""));
 h+=shelf("Playlist anda",d.playlists,a=>a.map(mzPlCard).join(""));
 h+=`<section class="zsh"><h3>Mix &amp; Radio</h3><div class="zhs">${MZG.map((g,i)=>`<div class="zgt" style="--g:${g[2]}" onclick="mzRadio(${i})"><b>${g[0]}</b><span>${g[1]}</span></div>`).join("")}</div></section>`;
 h+=shelf("Lagu disukai",lk,a=>a.map((t,i)=>mzCard(t,k2,i)).join(""));
 if(!rc.length&&!d.playlists.length)h+='<p class="mut zem">Belum ada lagu dimainkan. Cari lagu 🔍 atau pilih Mix &amp; Radio di atas untuk mula.</p>';
 $("zm").innerHTML=h}
function mzSearchUI(){$("zm").innerHTML=`<div class="zsb"><input id="zq" type="search" enterkeyhint="search" placeholder="Lagu, artis atau album…" autocomplete="off" value="${esc(mz.lastQ)}"><button class="zbtn" onclick="mzFind($('zq').value)">Cari</button></div><div id="zr"></div>`;
 $("zq").onkeydown=e=>{if(e.key=="Enter")mzFind(e.target.value)};mzRes()}
function mzRes(){mz.L={};const a=mz.lastR;$("zr").innerHTML=a.length?(k=>a.map((t,i)=>mzRow(t,k,i)).join(""))(mzReg(a)):`<h3 class="zh3">Layari mengikut genre</h3><div class="zgrid2">${MZG.map((g,i)=>`<div class="zgt" style="--g:${g[2]}" onclick="mzRadio(${i})"><b>${g[0]}</b><span>${g[1]}</span></div>`).join("")}</div>`}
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
 <section class="zbx"><h3>🎧 Main</h3>${sw("radio","Main seterusnya automatik (radio)",s.radio)}${sw("shuf","Rawak secara lalai",s.shuf)}${sw("vid","Tunjuk video pada kulit album",s.vid)}
 <div class="zro"><span>Kelajuan</span><div class="zsg">${[.75,1,1.25,1.5,2].map(x=>`<button class="${s.speed==x?"on":""}" onclick="mzSetSpeed(${x})">${x}x</button>`).join("")}</div></div>
 <div class="zro"><span>Kelantangan</span><input type="range" min="0" max="100" value="${s.vol}" style="width:150px;accent-color:var(--ac2)" oninput="mzVol(+this.value)"></div>
 <div class="zro"><span>Pemasa tidur</span><div class="zsg">${[0,15,30,45,60].map(m=>`<button class="${mz.sleep==m?"on":""}" onclick="mzSleep(${m});mzSet()">${m?m+"m":"Mati"}</button>`).join("")}</div></div></section>
 <section class="zbx"><h3>ℹ️ Main di latar belakang</h3><p class="zinf">Pemain YouTube dalam browser telefon biasanya berhenti bila skrin dikunci atau app ditutup. Itu had YouTube dan sistem telefon, bukan tetapan app. Kawalan media pada skrin kunci ditunjukkan hanya jika telefon membenarkannya. Untuk main di latar belakang, guna YouTube Premium dalam app YouTube.</p></section>
 <section class="zbx"><h3>Tentang</h3><p class="zinf">MYOSIGHT ${APP_VER} · dikemaskini ${APP_DATE}<br>Dev by Shazuan Iman</p></section>`}
function mzTog(k){if(k=="oled"){L.oled=L.oled=="1"?"0":"1";thApply()}else{mz.set[k]=mz.set[k]?0:1;mzSave()}mzSet()}
/* ---- pemain ---- */
const mzSn=()=>"mediaSession"in navigator;
function mzMeta(){const t=mz.cur;if(!mzSn()||!t)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.ch,album:"MYOSIGHT Music",artwork:[{src:t.th,sizes:"320x180",type:"image/jpeg"},{src:`https://i.ytimg.com/vi/${t.id}/hqdefault.jpg`,sizes:"480x360",type:"image/jpeg"}]})}catch{}}
if(mzSn()){const ms=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch{}};ms("play",()=>mz.p&&mz.p.playVideo());ms("pause",()=>mz.p&&mz.p.pauseVideo());ms("previoustrack",()=>mzPrev());ms("nexttrack",()=>mzNext());ms("seekto",e=>mz.p&&mz.p.seekTo(e.seekTime,true))}
async function mzInit(t){try{await ytApi()}catch{mzToast("Pemain YouTube gagal dimuatkan");return}
 mz.p=new YT.Player("zvp",{width:"100%",height:"100%",videoId:t.id,playerVars:{autoplay:1,playsinline:1,rel:0,controls:0,modestbranding:1,iv_load_policy:3,fs:0},
  events:{onReady:()=>{mz.p.setVolume(mz.set.vol);mz.p.setPlaybackRate(mz.set.speed)},onStateChange:e=>mzState(e.data),onError:()=>{mzToast("Video tak boleh dimainkan, langkau…");mzNext(true)}}})}
function mzState(s){mz.playing=s==1||s==3;if(s==0)mzNext(true);if(s==1)try{mz.p.setPlaybackRate(mz.set.speed)}catch{}mzUI();if(mzSn())navigator.mediaSession.playbackState=mz.playing?"playing":"paused"}
function mzPlay(list,i){mz.q=list.slice();mz.i=i;mz.shuf=!!mz.set.shuf;mzLoad()}
function mzLoad(){const t=mz.q[mz.i];if(!t)return;mz.cur=t;mz.T[t.id]=t;
 if(!mz.p)mzInit(t);else mz.p.loadVideoById(t.id);
 if(typeof ytp!="undefined"&&ytp&&ytp.pauseVideo)try{ytp.pauseVideo()}catch{}
 mzUI();mzMeta();mzPost({op:"recent",track:t})}
function mzPP(){if(mz.p)mz.playing?mz.p.pauseVideo():mz.p.playVideo()}
function mzPrev(){if(!mz.p)return;if(mz.p.getCurrentTime()>3||mz.i<1){mz.p.seekTo(0,true);return}mz.i--;mzLoad()}
async function mzNext(auto){if(!mz.cur)return;if(mz.rep=="one"&&auto){mz.p.seekTo(0,true);mz.p.playVideo();return}
 let n=mz.i+1;if(mz.shuf&&mz.q.length>1){do{n=Math.floor(Math.random()*mz.q.length)}while(n==mz.i)}
 if(n>=mz.q.length){if(mz.rep=="all")n=0;else if(mz.set.radio){mzToast("📻 Mencari lagu berkaitan…");const more=await mzMore();if(!more.length){mzToast("Tiada lagu berkaitan");return}mz.q.push(...more);n=mz.i+1}else{mzToast("Giliran tamat");return}}
 mz.i=n;mzLoad()}
async function mzMore(){const t=mz.cur;let a=[];
 try{const r=await fetch("/api/yt?related="+t.id);if(r.ok)a=await r.json()}catch{}
 if(!a.length)try{const r=await fetch("/api/yt?n=15&q="+encodeURIComponent((t.ch+" "+t.title).toLowerCase()));if(r.ok)a=await r.json()}catch{}
 const seen=new Set(mz.q.slice(-40).map(x=>x.id));
 return a.map(mzT).filter(x=>x&&!seen.has(x.id)&&durOK(x.dur)).sort(()=>Math.random()-.5).slice(0,8)}
async function mzRadio(i){const g=MZG[i];mzToast("📻 Memulakan radio "+g[0]+"…");
 try{const r=await fetch("/api/yt?n=20&q="+encodeURIComponent(g[3]));const a=(await r.json()).map(mzT).filter(x=>x&&durOK(x.dur));if(!a.length)throw 0;a.sort(()=>Math.random()-.5);mz.set.radio=1;mzSave();mzPlay(a,0);mzNP(1)}catch{mzToast("Radio tak dapat dimulakan")}}
function mzShufPlay(k){mzPlay(mz.L[k].slice().sort(()=>Math.random()-.5),0)}
function mzShuf(){mz.shuf=!mz.shuf;mzUI()}function mzRep(){mz.rep={off:"all",all:"one",one:"off"}[mz.rep];mzUI()}
function mzRadioT(){mz.set.radio=mz.set.radio?0:1;mzSave();mzUI();mzToast(mz.set.radio?"Radio hidup: lagu berkaitan akan dimainkan":"Radio mati")}
function mzVid(){mz.set.vid=mz.set.vid?0:1;mzSave();mzUI()}
function mzSetSpeed(x){mz.set.speed=x;mzSave();if(mz.p)mz.p.setPlaybackRate(x);mzUI();if(mz.tab=="set"&&role=="music")mzSet()}
function mzSpeed(){const a=[.75,1,1.25,1.5,2];mzSetSpeed(a[(a.indexOf(mz.set.speed)+1)%a.length])}
function mzVol(v){mz.set.vol=v;mzSave();if(mz.p)mz.p.setVolume(v);$("zvo").value=v}
$("zvo").oninput=e=>mzVol(+e.target.value);
function mzSleep(m){clearTimeout(mz.sl);mz.sleep=m;if(m){mz.sl=setTimeout(()=>{if(mz.p)mz.p.pauseVideo();mz.sleep=0;mzToast("🌙 Pemasa tidur: muzik dihentikan")},m*60000);mzToast("🌙 Muzik berhenti dalam "+m+" minit")}else mzToast("Pemasa tidur dimatikan")}
function mzSleepSheet(){mzSheet(1,"<b>🌙 Pemasa tidur</b>"+[15,30,45,60].map(m=>`<button onclick="mzSleep(${m});mzSheet(0)">${m} minit</button>`).join("")+'<button onclick="mzSleep(0);mzSheet(0)">Matikan</button>')}
function mzQueue(){mzSheet(1,"<b>☰ Giliran seterusnya</b>"+(mz.q.map((t,i)=>`<button class="${i==mz.i?"on":""}" onclick="mz.i=${i};mzLoad();mzSheet(0)"><span>${esc(t.title)}<br><small>${esc(t.ch)}</small></span><small>${i==mz.i?"▶":""}</small></button>`).join("")||"<p class='mut'>Kosong</p>"))}
function mzLike(){const t=mz.cur;if(t)mzPost({op:"like",track:t}).then(mzUI)}
function mzAddPl(id){const t=mz.T[id];if(!t)return;mz.addT=id;
 mzSheet(1,"<b>Tambah ke playlist</b>"+mz.data.playlists.map(p=>`<button onclick="mzAdd('${p.id}')">${esc(p.name)}<small>${p.tracks.length} lagu</small></button>`).join("")+"<button onclick=\"mzNewPl(mz.addT)\">➕ Playlist baharu…</button><button onclick=\"mzSheet(0)\">Batal</button>")}
function mzAdd(pid){mzPost({op:"plAdd",id:pid,track:mz.T[mz.addT]}).then(()=>{mzSheet(0);mzToast("Ditambah ke playlist");if(mz.tab=="lib")mzLib()})}
function mzNewPl(tid){const n=prompt("Nama playlist baharu:");if(!n)return;mzPost({op:"plNew",name:n,track:tid?mz.T[tid]:null}).then(()=>{mzSheet(0);mzToast("Playlist dicipta");if(mz.tab=="lib")mzLib()})}
function mzOpenPl(id){mz.openPl=id;mz.lib="pl";mzTab("lib")}
function mzRenPl(id){const n=prompt("Nama baharu:");if(n)mzPost({op:"plRen",id,name:n}).then(mzLib)}
function mzDelPl(id){if(confirm("Padam playlist ini?"))mzPost({op:"plDel",id}).then(()=>{mz.openPl=null;mzLib()})}
function mzNP(o){$("znp").classList.toggle("o",!!o);if(o)mzUI();mzPlace()}
function mzUI(){const t=mz.cur;if(!t)return;document.body.classList.add("zon");
 $("zpt").textContent=$("znt").textContent=t.title;$("zpa").textContent=$("zna").textContent=t.ch;
 const im=$("zni");if(im.dataset.id!=t.id){im.dataset.id=t.id;im.src=`https://i.ytimg.com/vi/${t.id}/maxresdefault.jpg`;im.onerror=()=>{im.onerror=null;im.src=t.th};$("znbg").style.backgroundImage=`url(${t.th})`}
 const lk=mz.data.liked.some(x=>x.id==t.id),pl=mz.playing?"⏸":"▶";$("znl").textContent=lk?"♥":"♡";$("znl").classList.toggle("on",lk);$("zpp").textContent=$("znp3").textContent=pl;
 $("znh").classList.toggle("on",mz.shuf);$("znr").textContent=mz.rep=="one"?"🔂":"🔁";$("znr").classList.toggle("on",mz.rep!="off");$("zno").classList.toggle("on",!!mz.set.radio);
 $("zcv").classList.toggle("vid",!!mz.set.vid);$("zsp").firstChild.textContent=mz.set.speed+"x";$("zvo").value=mz.set.vol;mzPlace()}
function mzPlace(){const v=$("zv");if(!mz.cur){v.style.display="none";return}
 const np=$("znp").classList.contains("o"),mini=getComputedStyle($("zmp")).display!="none",t=np?$("znv"):mini?$("zmv"):null;
 if(!t){v.style.cssText="display:block;position:fixed;left:-9999px;top:0;width:200px;height:113px";return}
 const r=t.getBoundingClientRect();v.style.cssText=`display:block;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:${np?86:67};border-radius:${np?10:8}px;overflow:hidden`}
setInterval(mzPlace,200);
{const k=$("zns");k.addEventListener("input",()=>{mz.drag=1;$("znc").textContent=fmt(+k.value)});k.addEventListener("change",()=>{if(mz.p)mz.p.seekTo(+k.value,true);mz.drag=0})}
setInterval(()=>{const p=mz.p;if(!p||!p.getCurrentTime||!mz.cur)return;let c=0,d=0;try{c=p.getCurrentTime();d=p.getDuration()}catch{return}
 if(!d)return;$("zpb").style.width=(c/d*100)+"%";if(!mz.drag){$("zns").max=d;$("zns").value=c;$("znc").textContent=fmt(c)}$("znd").textContent=fmt(d);
 if(mzSn()&&navigator.mediaSession.setPositionState)try{navigator.mediaSession.setPositionState({duration:d,position:Math.min(c,d),playbackRate:mz.set.speed})}catch{}},500);
