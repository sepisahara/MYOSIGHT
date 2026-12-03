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
 e.innerHTML=LIST.length?LIST.map((f,i)=>`<button class="cip" onclick="ownOpen(${i})"><span>🎼</span><div><b>${esc2(pretty(f.name))}</b><small>${esc2(f.name)} · ${Math.max(1,Math.round(f.size/1024))} KB</small></div></button>`).join(""):
 `<div class="cipm">Belum ada fail <code>.txt</code> dalam folder <code>${esc2(CF.folder)}</code>. Upload fail ke folder itu di GitHub dan ia akan muncul di sini dalam masa kira-kira seminit, tanpa deploy semula.</div>`}
async function cipLoad(manual){if(busy)return;await cfg();
 if(!CF.owner||!CF.repo){draw("Repo GitHub belum ditetapkan. Isi <code>owner</code> dan <code>repo</code> dalam <code>public/config.json</code>, atau biarkan Netlify mengisinya semasa deploy.");stat("");return}
 busy=1;const b=document.querySelector(".exr");if(b)b.classList.add("spin");stat("Menyemak GitHub…");
 try{const r=await fetch(gh(),{headers:{Accept:"application/vnd.github+json"}});
  if(r.status==404)throw new Error(`Folder <code>${esc2(CF.folder)}</code> tak dijumpai di <code>${esc2(CF.owner)}/${esc2(CF.repo)}</code>. Pastikan repo awam (public) dan folder itu wujud.`);
  if(r.status==403||r.status==429)throw new Error("Had permintaan GitHub dicapai buat sementara. Cuba lagi beberapa minit lagi.");
  if(!r.ok)throw new Error("GitHub membalas ralat "+r.status);
  const a=await r.json();LIST=(Array.isArray(a)?a:[]).filter(f=>f.type=="file"&&/\.txt$/i.test(f.name)&&!/^[._]/.test(f.name)).sort((x,y)=>x.name.localeCompare(y.name,"ms",{numeric:true,sensitivity:"base"}));
  try{L.cip=JSON.stringify({t:Date.now(),l:LIST})}catch{}draw();stat(LIST.length+" lagu · dikemas kini "+new Date().toLocaleTimeString("ms-MY",{hour:"2-digit",minute:"2-digit"}))}
 catch(e){let c=null;try{c=JSON.parse(L.cip||"null")}catch{}
  const m=e instanceof TypeError?"Tiada sambungan ke GitHub.":e.message;
  if(c&&c.l&&c.l.length){LIST=c.l;draw();stat("Guna senarai tersimpan · "+m.replace(/<[^>]+>/g,""))}else{draw(m);stat("")}}
 finally{busy=0;if(b)b.classList.remove("spin")}}
/* ---- buka satu fail ---- */
async function ownOpen(i){const f=LIST[i];if(!f)return;stat("Memuatkan "+f.name+"…");
 try{const r=await fetch(f.download_url+"?v="+encodeURIComponent(f.sha));if(!r.ok)throw new Error("HTTP "+r.status);
  const d=ownParse(f.name,await r.text());if(!d.text.trim())throw new Error("fail kosong");
  st={title:d.title,url:f.html_url||("https://github.com/"+CF.owner+"/"+CF.repo),text:d.text,tr:0,own:1,meta:d.meta};stat("");nav("song");render();scrollTo(0,0)}
 catch(e){stat("⚠️ Gagal membuka: "+e.message)}}
/* ---- tab Link / Ciptaan Sendiri + segar semula automatik ---- */
function exTab(t){const c=t=="c";$("exL").classList.toggle("hide",c);$("exC").classList.toggle("hide",!c);$("exTL").classList.toggle("on",!c);$("exTC").classList.toggle("on",c);clearInterval(timer);
 if(c){cipLoad();timer=setInterval(()=>{if(!document.hidden&&typeof vw!="undefined"&&vw=="ex"&&!$("exC").classList.contains("hide"))cipLoad()},60000)}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&typeof vw!="undefined"&&vw=="ex"&&$("exC")&&!$("exC").classList.contains("hide"))cipLoad()});
Object.assign(window,{exTab,cipLoad,ownOpen,ownParse});
})();
