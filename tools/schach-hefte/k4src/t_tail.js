/* Bildschirm: „Tippe … an“, Druck: „Kreuze … an“ */
document.head.insertAdjacentHTML('beforeend','<style>.prnt{display:none}@media print{.scrn{display:none}.prnt{display:inline}}</style>');
T.forEach(tp=>{const g=tp.g;tp.g=L=>{const d=g(L);(Array.isArray(d)?d:d.items).forEach(it=>{it.q=it.q.replace(/Tippe (.{1,90}?) an([.,])/g,(m,x,p)=>`<span class="scrn">Tippe ${x} an${p}</span><span class="prnt">Kreuze ${x} an${p}</span>`)});return d}});


/* ---------- Vorlesen ---------- */
const TTS='speechSynthesis' in window;
if(!TTS)document.body.classList.add('no-tts');
const SAY=`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>`;
const sayBtn=`<button class="say noprint" type="button" aria-label="Vorlesen" title="Vorlesen">${SAY}</button>`;
const EMO={'🐶':'Hund','🐱':'Katze','🐭':'Maus','🐰':'Hase','🦊':'Fuchs','🐻':'Bär','🐼':'Panda','🐸':'Frosch','🐵':'Affe','🐷':'Schwein','🐮':'Kuh','🦁':'Löwe','🍎':'Apfel','🍌':'Banane','🍓':'Erdbeere','🍐':'Birne','🍇':'Trauben','🍉':'Melone','⚽':'Fußball','🏀':'Basketball','🎾':'Tennis','🏊':'Schwimmen','🚲':'Fahrrad','🚗':'Auto','🚌':'Bus','🚶':'zu Fuß','👕':'T-Shirt','👖':'Hose','🧢':'Mütze','👟':'Schuhe'};
const SYM={'<':'kleiner','>':'größer','=':'gleich','+':'plus','−':'minus','·':'mal',':':'geteilt durch'};
const UN={km:'Kilometer',cm:'Zentimeter',mm:'Millimeter',m:'Meter',kg:'Kilogramm',g:'Gramm',t:'Tonnen',ml:'Milliliter',l:'Liter',min:'Minuten',h:'Stunden',s:'Sekunden',ct:'Cent'};
let voice=null;
function pickVoice(){if(!TTS)return;const v=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));voice=v.find(v=>/google|natural|online/i.test(v.name))||v[0]||null}
if(TTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function cleanSpeech(t){
 Object.keys(EMO).forEach(k=>{t=t.split(k).join(' '+EMO[k]+' ')});
 t=t.replace(/\p{Extended_Pictographic}|\uFE0F/gu,' ').replace(new RegExp(NB,'g'),'')
  .replace(/(\d{1,2}):(\d{2})\s*Uhr/g,(m,h,mm)=>`${h} Uhr ${+mm?+mm:''}`)
  .replace(/(\d+),(\d{2})\s*€/g,(m,e,c)=>+e?`${e} Euro ${+c?+c+' Cent':''}`:`${+c} Cent`)
  .replace(/Maßstab\s*(\d+)\s*:\s*([\d]+)/g,'Maßstab $1 zu $2')
  .replace(/(\d|Lücke)\s*(km|cm|mm|kg|ml|min|ct|m|g|t|l|h|s)(?![\wäöüß])/g,(m,a,u)=>a+' '+UN[u])
  .replace(/(\d)\s*\+\s*/g,'$1 plus ').replace(/\s\+\s/g,' plus ')
  .replace(/−/g,' minus ').replace(/·/g,' mal ').replace(/\s:\s/g,' geteilt durch ')
  .replace(/≈/g,' ungefähr ').replace(/=/g,' ist gleich ').replace(/€/g,' Euro ')
  .replace(/</g,' kleiner ').replace(/>/g,' größer ').replace(/\s+/g,' ').trim();
 return t}
function speechOf(el){
 if(el.classList.contains('intro'))return cleanSpeech(el.textContent);
 const opts=[...el.querySelectorAll('select.a')].map(s=>[...s.options].slice(1).map(o=>SYM[o.value]||EMO[o.value]||o.value));
 let txt;
 if(el.dataset.s)txt=el.dataset.s;
 else{const c=el.cloneNode(true);
  c.querySelectorAll('.sol,.po,.nr,.say,svg,.emo,.m,.wline,.sr,.mauer,table,.kar,.brd,.pcbig').forEach(x=>x.remove());
  c.querySelectorAll('input.a,select.a').forEach(x=>x.replaceWith(' Lücke '));
  c.querySelectorAll('br').forEach(x=>x.replaceWith('. '));
  txt=c.textContent}
 txt=cleanSpeech(txt);
 opts.forEach(o=>{const w=o.length>1?o.slice(0,-1).join(', ')+' oder '+o[o.length-1]:o[0];txt=txt.replace(/[\s.]+$/,'');txt+=(/[?!]$/.test(txt)?' ':'. ')+'Wähle: '+w+'.'});
 return txt}
function speak(text,el){if(!TTS||!text)return;speechSynthesis.cancel();
 document.querySelectorAll('.speaking').forEach(x=>x.classList.remove('speaking'));
 const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.88;if(voice)u.voice=voice;
 if(el){el.classList.add('speaking');u.onend=u.onerror=()=>el.classList.remove('speaking')}
 speechSynthesis.speak(u)}

/* ---------- Prüfen ---------- */
const norm=v=>String(v).replace(/[\s€]/g,'').toLowerCase();
const numv=v=>{v=norm(v);if(/^\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,'');v=v.replace(',','.');return /^-?\d+(\.\d+)?$/.test(v)?parseFloat(v):NaN};
function correctBW(x){const v=(x.dataset.v||'').split(' ').filter(Boolean),a=x.dataset.a;if(x.dataset.mode==='one')return v.length===1&&a.split('|').includes(v[0]);return v.slice().sort().join(' ')===a.split(' ').filter(Boolean).sort().join(' ')}
function correct(v,ans){const al=ans.split('|'),n=norm(v);if(al.some(a=>norm(a)===n))return true;const x=numv(v);return !isNaN(x)&&al.some(a=>{const y=numv(a);return !isNaN(y)&&Math.abs(x-y)<1e-9})}

/* ---------- Darstellung ---------- */
const $=s=>document.querySelector(s);
const LV={};T.forEach(t=>LV[t.id]=2);
let curId=T[0].id;
const intro=(tp,L)=>typeof tp.i==='function'?tp.i(L):tp.i;
function itemsHTML(items){return items.map((it,k)=>{let j=0;
 const q=it.q.replace(/[@§¤]/g,m=>{const o=it.o&&it.o[j],ans=String(it.a[j]),first=ans.split('|')[0],sol=esc(first);j++;
  if(m==='¤')return `data-a="${esc(ans)}" data-mode="${it.mode||'all'}" role="group" aria-label="Schachbrett"`;
  if(m==='§')return `<input class="a dg" type="text" inputmode="numeric" maxlength="1" autocomplete="off" aria-label="Ziffer" placeholder="${sol}" data-a="${esc(ans)}">`;
  if(o)return `<select class="a" data-a="${esc(ans)}" aria-label="Antwort"><option value="">?</option>${o.map(v=>`<option>${esc(v)}</option>`).join('')}</select><span class="po">${o.map(v=>'○ '+esc(v)).join('&nbsp;&nbsp;')}</span><span class="sol">${sol}</span>`;
  const w=Math.max(2.8,first.length*.72+1.4).toFixed(1);
  return `<input class="a" style="width:${w}em" type="text" inputmode="decimal" autocomplete="off" aria-label="Antwort" data-a="${esc(ans)}"><span class="sol">${sol}</span>`});
 return `<div class="item"${it.s?` data-s="${esc(it.s)}"`:''}><span class="nr">${k+1}</span>${sayBtn}${q}</div>`}).join('')}
function paperHTML(tp,L,live){const b=B[tp.b],nr=T.indexOf(tp)+1,d=tp.g(L),items=Array.isArray(d)?d:d.items,pre=Array.isArray(d)?'':d.pre;
 const prev=T[nr-2],next=T[nr],pc=typeof tp.pc==='function'?tp.pc(L):tp.pc,wide=typeof tp.wide==='function'?tp.wide(L):tp.wide;
 return `<div class="paper">
 <div class="shead"><div><span class="tag">${b.n}</span><h2><span class="bnr">${nr}</span>${tp.t}</h2></div>
  ${live?`<div class="seg noprint" role="group" aria-label="Stufe">${[1,2,3].map(l=>`<button type="button" class="${l===L?'on':''}" data-lv="${l}">${ST[l].s}<small>${ST[l].n}</small></button>`).join('')}</div>`:''}
  <div class="pstufe">${ST[L].s}<br><small>${ST[L].n}</small></div></div>
 <div class="namezeile"><span>Name:</span><span>Datum:</span></div>
 <div class="intro">${sayBtn}<div>${intro(tp,L)}</div></div>${pre?`<div class="pre">${pre}</div>`:''}
 <div class="items${wide?' wide':''}${pc===3?' pc3':''}">${itemsHTML(items)}</div>
 <div class="pfoot">Schach Klasse 2 · Blatt ${nr} · ${b.n} · Stufe ${ST[L].s} ${ST[L].n} · © Dr. Edmund Bruns</div>
 ${live?`<div class="foot noprint"><button class="btn" data-act="check">✅ Prüfen</button><button class="btn ghost" data-act="new">Neue Aufgaben</button><button class="btn ghost" data-act="print">Blatt drucken</button><button class="btn ghost" data-act="print3">In 3 Stufen drucken</button><span class="fb" aria-live="polite"></span></div>
 <div class="pn noprint"><span>${prev?`<button data-go="${prev.id}">← ${prev.t}</button>`:''}</span><span>${next?`<button data-go="${next.id}">${next.t} →</button>`:''}</span></div>`:''}
 </div>`}
function markSol(root){root.querySelectorAll('.bw').forEach(b=>b.dataset.a.split(/[ |]/).forEach(s=>{const q=b.querySelector(`[data-s="${s}"]`);if(q)q.classList.add('so')}))}
const DONE=new Set();
function renderSheet(tp){const el=$('#s-'+tp.id);el.innerHTML=paperHTML(tp,LV[tp.id],true);markSol(el);DONE.add(tp.id)}
const ensure=id=>{if(!DONE.has(id))renderSheet(T.find(t=>t.id===id))};
const renderAll=()=>T.forEach(t=>ensure(t.id));
function check(el){const as=el.querySelectorAll('.a');let ok=0,leer=0;
 as.forEach(x=>{const isB=x.classList.contains('bw'),v=isB?(x.dataset.v||''):x.value.trim();x.classList.remove('ok','bad');if(!v){leer++;return}
  if(isB?correctBW(x):correct(v,x.dataset.a)){x.classList.add('ok');ok++}else x.classList.add('bad');
  if(isB){const al=x.dataset.a.split(/[ |]/);x.querySelectorAll('.sq.sel').forEach(q=>{const r=al.includes(q.dataset.s);q.classList.toggle('ri',r);q.classList.toggle('fa',!r)})}});
 const fb=el.querySelector('.fb'),tot=as.length;let say;
 if(leer===tot){fb.textContent='Trage zuerst etwas ein. 🤔';fb.className='fb try';say='Trage zuerst etwas ein.'}
 else if(ok===tot){fb.textContent='Super gemacht! Alles richtig! 🎉🌟';fb.className='fb good';say='Super gemacht! Alles richtig!'}
 else{say=`Du hast ${ok} von ${tot} richtig. `+(leer?`${leer} fehlen noch. `:'')+'Schau dir die roten Felder noch einmal an.';fb.textContent=say+' 💪';fb.className='fb try'}
 speak(say)}
function buildNav(){const cb=T.find(t=>t.id===curId).b;
 $('#btabs').innerHTML=Object.keys(B).map(k=>`<button type="button" class="btab${k===cb?' on':''}" data-b="${k}" style="--c:${B[k].c}"><span class="bdot"></span>${B[k].n}<span class="cnt">${T.filter(t=>t.b===k).length}</span></button>`).join('');
 $('#tiles').style.setProperty('--c',B[cb].c);
 $('#tiles').innerHTML=T.filter(t=>t.b===cb).map(t=>`<button type="button" class="tile${t.id===curId?' on':''}" data-id="${t.id}"><span class="tnr">${T.indexOf(t)+1}</span>${t.t}</button>`).join('');
 const all=T.every(t=>LV[t.id]===LV[T[0].id])?LV[T[0].id]:0;
 $('#allLv').innerHTML=[1,2,3].map(l=>`<button type="button" class="${l===all?'on':''}" data-all="${l}">${ST[l].s}<small>${ST[l].n}</small></button>`).join('')}
function show(id,scroll){curId=id;ensure(id);T.forEach(t=>$('#s-'+t.id).classList.toggle('active',t.id===id));buildNav();
 try{history.replaceState(null,'','#'+id)}catch(e){}
 if(scroll)$('#s-'+id).scrollIntoView({behavior:'smooth',block:'start'})}
function doPrint(cls){if(TTS)speechSynthesis.cancel();if(cls)document.body.classList.add(cls);window.print()}

$('#main').innerHTML=T.map(t=>`<section class="sheet" id="s-${t.id}" style="--c:${B[t.b].c}"></section>`).join('');
$('#btabs').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b)show(T.find(t=>t.b===b.dataset.b).id,false)});
$('#tiles').addEventListener('click',e=>{const t=e.target.closest('[data-id]');if(t)show(t.dataset.id,true)});
$('#allLv').addEventListener('click',e=>{const b=e.target.closest('[data-all]');if(!b)return;T.forEach(t=>{LV[t.id]=+b.dataset.all});DONE.clear();renderSheet(T.find(t=>t.id===curId));buildNav()});
$('#main').addEventListener('click',e=>{const sh=e.target.closest('.sheet');if(!sh)return;const tp=T.find(t=>'s-'+t.id===sh.id);
 const lv=e.target.closest('[data-lv]');if(lv){LV[tp.id]=+lv.dataset.lv;renderSheet(tp);buildNav();return}
 const go=e.target.closest('[data-go]');if(go){show(go.dataset.go,true);return}
 const act=e.target.closest('[data-act]');
 if(act){const a=act.dataset.act;
  if(a==='check')check(sh);else if(a==='new')renderSheet(tp);else if(a==='print')doPrint();
  else{$('#printbox').innerHTML=[1,2,3].map(l=>`<section class="sheet" style="--c:${B[tp.b].c}">${paperHTML(tp,l,false)}</section>`).join('');markSol($('#printbox'));doPrint('p3')}
  return}
 const sqEl=e.target.closest('.bw .sq');if(sqEl){const b=sqEl.closest('.bw'),s=sqEl.dataset.s;let v=(b.dataset.v||'').split(' ').filter(Boolean);if(b.dataset.mode==='one')v=v.includes(s)?[]:[s];else v=v.includes(s)?v.filter(x=>x!==s):v.concat(s);b.dataset.v=v.join(' ');b.querySelectorAll('.sq').forEach(q=>{q.classList.toggle('sel',v.includes(q.dataset.s));q.classList.remove('ri','fa')});b.classList.remove('ok','bad');return}
 if(e.target.closest('input,select,option'))return;
 const t=e.target.closest('.item,.intro');if(t)speak(speechOf(t),t)});
$('#main').addEventListener('input',e=>{const x=e.target;if(!x.classList.contains('a'))return;x.classList.remove('ok','bad');
 if(x.classList.contains('dg')&&x.value.length===1){const all=[...x.closest('.item').querySelectorAll('input.dg')],i=all.indexOf(x);if(i>0)all[i-1].focus()}});
$('#main').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('a'))check(e.target.closest('.sheet'))});
$('#printAll').onclick=()=>{renderAll();doPrint('printall')};
window.addEventListener('afterprint',()=>{document.body.classList.remove('printall','p3');$('#printbox').innerHTML=''});
$('#solBtn').onclick=()=>{const on=document.body.classList.toggle('show-sol');$('#solBtn').textContent=on?'Lösungen verstecken':'Lösungen zeigen'};
$('#allNew').onclick=()=>{DONE.clear();renderSheet(T.find(t=>t.id===curId))};
const start=location.hash.slice(1);show(T.some(t=>t.id===start)?start:T[0].id,false);
</script>
</body>
</html>
