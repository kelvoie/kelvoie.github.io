// Kelvoie : code de la page (accueil, questionnaire, résultats, Erasmus, comptes).
{
/* © Kelvoie, tous droits réservés (voir LICENSE). Le site ne fonctionne que sur son adresse officielle. */
const CHEZMOI='https://kelvoie.github.io/';
if(!['kelvoie.github.io','kelvoie-github-io.translate.goog','localhost','127.0.0.1'].includes(location.hostname)||self!==top){
  document.body.innerHTML=`<main class="wrap"><section class="maint"><div class="card"><h1>Ceci est une copie</h1><p class="lead">Le vrai Kelvoie est gratuit et se trouve ici :</p><p><a class="cta" style="text-decoration:none" href="${CHEZMOI}" target="_top">Ouvrir le site officiel</a></p></div></section></main>`;
  throw new Error('copie non autorisée');
}
/* ---------- icônes ---------- */
const ic=(d,c='i')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I={
  right:ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),left:ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  pin:ic('<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  bag:ic('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7M3 13h18"/>'),
  cap:ic('<path d="M2 9.5 12 4.5l10 5-10 5z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5M22 9.5V15"/>'),
  search:ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  chart:ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  book:ic('<path d="M4 4.5h5.5A2.5 2.5 0 0 1 12 7v13a2 2 0 0 0-2-2H4z"/><path d="M20 4.5h-5.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h6z"/>'),
  check:ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),down:ic('<path d="M6 9l6 6 6-6"/>'),
  share:ic('<path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'),
  redo:ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  lock:ic('<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  free:ic('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'),
  globe:ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  clock:ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  gear:ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  sun:ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon:ic('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>')
};

/* ---------- données ---------- */
/* formations.json : CAP, bac pro, masters (Onisep, InserJeunes) — parcoursup.json : toute l'offre Parcoursup 2026 */
let F=null,PS=null,CM=null,LR=null,PR=null,ready=null,fReady=null,pReady=null;
const nrm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const souffle=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
/* communes.txt est déjà trié par population ; on le lit par petits morceaux pour ne jamais bloquer les appuis */
function load(){ready=fetch('communes.txt').then(r=>r.text()).then(async c=>{const L=c.split('\n'),out=[];let t=performance.now();for(const x of L){if(!x)continue;const p=x.split('|');out.push({n:p[0],d:p[1],k:nrm(p[0]),cps:p[2].split(' '),la:+p[3],lo:+p[4],pop:+p[5]||0});if(performance.now()-t>8){await souffle();t=performance.now()}}CM=out.sort((a,b)=>b.pop-a.pop)}).catch(()=>{})}
function loadF(){return fReady||(fReady=fetch('formations.json').then(r=>r.json()).then(f=>{F=f;LR=f.L.map(()=>[]);for(const t of f.R.split(' ')){const p=t.split('.');LR[+p[0]].push([+p[1],+p[2]])}}).catch(()=>{fReady=null}))}
function loadPS(){return pReady||(pReady=fetch('parcoursup.json').then(r=>r.json()).then(p=>{PR=p.R.split(' ').map(t=>t.split('.').map(Number));for(const k in p.P){let s=0;p.P[k]=p.P[k].map(d=>s+=d)}PS=p}).catch(()=>{pReady=null}))}
const dataFor=m=>m==='pb'||m==='ge'?loadPS():loadF();
const hasData=()=>MODE==='pb'||MODE==='ge'?!!PS:!!F;
function geo(q){if(!CM)return null;q=String(q||'').trim();if(!q)return null;const dm=q.match(/\((\w{2,3})\)\s*$/),dep=dm&&dm[1];q=q.replace(/\([^)]*\)\s*$/,'').trim();const d=q.replace(/\s/g,'');if(/^\d{5}$/.test(d))return CM.find(c=>c.cps.includes(d))||null;const k=nrm(q).replace(/^(paris|lyon|marseille) \d+.*$/,'$1');const ok=c=>!dep||c.d===dep;return CM.find(c=>c.k===k&&ok(c))||(k.length>2&&CM.find(c=>c.k.startsWith(k)&&ok(c)))||null}
function sugg(q){if(!CM)return[];const k=nrm(q),t=q.trim();if(k.length<2)return[];const out=[];for(const c of CM){if(c.k.startsWith(k)||(/^\d{2,5}$/.test(t)&&c.cps.some(p=>p.startsWith(t)))){out.push(c);if(out.length>=7)break}}return out}
const nice=t=>t===t.toUpperCase()?t.toLowerCase().replace(/(^|[\s'-])(\p{L})/gu,(m,p,c)=>p+c.toUpperCase()).replace(/\b(D|De|Des|Du|La|Le|Les|Et|En|Au|Aux)\b/g,w=>w.toLowerCase()).replace(/^./,c=>c.toUpperCase()):t;
const km=(a,b,c,d)=>{const R=6371,r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const far=(e,la,lo)=>Math.abs(e[2]-la)>.5||Math.abs(e[3]-lo)>.8;
function near(name,la,lo,max=50){const out={A:[],S:[],P:[]},seen=new Set();
  if(MODE==='pb'){if(!PS)return out;for(const ri of (PS.P[name]||[])){const [ei,li,app,ti,gta]=PR[ri],e=PS.E[ei];if(max===50&&far(e,la,lo))continue;const dist=km(la,lo,e[2],e[3]);if(dist>max)continue;const id=ei+'|'+li+'|'+app;if(seen.has(id))continue;seen.add(id);const ty=PS.T[ti];out[app?'A':ty==='Prépa'?'P':'S'].push({e,lab:PS.L[li],ty,gta,dist})}}
  else{if(!F)return out;for(const li of ((MODE==='m'?F.Mm:F.P)[name]||[])){const lab=F.L[li];for(const [ei,m] of LR[li]){const e=F.E[ei];if(max===50&&far(e,la,lo))continue;const dist=km(la,lo,e[2],e[3]);if(dist>max)continue;const id=ei+'|'+m;if(seen.has(id))continue;seen.add(id);out[m?'A':'S'].push({e,lab,dist})}}}
  for(const k in out)out[k].sort((a,b)=>a.dist-b.dist);return out}
const T=[["M","Manuel"],["A","Analytique"],["O","Organisateur"],["R","Relationnel"],["C","Créatif"]];
const IA={f:["Résiste bien à l'IA","ia-f"],m:["Moyennement exposé à l'IA","ia-m"],e:["Très exposé à l'IA","ia-e"]};
const LV={1:"Formation courte",2:"Bac+2/3",3:"Bac+5"};
const MODES={st:["Stage","Collège ou lycée : trouver où faire mon stage ou une journée découverte.",I.bag,"Collège · lycée"],pb:["Cursus classique","BTS, BUT, licence, prépa, santé, écoles d'ingénieurs : trouve ta voie après le bac.",I.cap,"Post-bac"],ge:["Programme Grande École","Écoles de commerce, finance, conseil : métiers, salaires et écoles pour y arriver.",I.chart,"Post-bac"],m:["Master","Je finis ma licence et je choisis mon master.",I.book,"Bac+3"],er:["Erasmus","Tu es en BTS, licence, master ou en CFA : trouve une école à l'étranger liée à ton diplôme et à ton établissement.",I.globe,"Partir étudier à l'étranger"]};
const LIST=()=>MODE==='m'?JM:MODE==='st'?J:J.filter(j=>PS.P[j[0]]);

/* ---------- état (sauvegardé sur l'appareil uniquement) ---------- */
/* Tirage des questions : dans chaque partie, on alterne une question de la série A et une de la série B, tirées au hasard.
   Le nombre par partie vient de QUOTA (questions3.js), sinon de la série A. Les questions FIXES sont toujours posées. */
const FIXES=[/^Les matières que tu aimes vraiment/,/^Ta filière ou tes spécialités/,/^Pour te former/,/^Une classe prépa/,/^Te former en alternance/,/^Ta licence ou ton domaine/,/^Juste après le master/,/^Faire ton master en alternance/,/^Les matières que tu préfères/,/^Tu es en/,/^Deux ans de prépa ECG/,/^Le salaire, pour toi/,/^Étudier en alternance/,/^Ton niveau en maths/];
const mix=a=>{a=[...a];for(let k=a.length-1;k>0;k--){const r=Math.floor(Math.random()*(k+1));[a[k],a[r]]=[a[r],a[k]]}return a};
/* questions du dernier test de chaque parcours : si on refait le test, les autres questions passent en premier */
const vues=()=>{try{return JSON.parse(localStorage.getItem('bm-vues')||'{}')||{}}catch(e){return{}}};
function noteVues(){try{const v=vues();v[MODE]=Q.map(q=>q.q);localStorage.setItem('bm-vues',JSON.stringify(v))}catch(e){}}
function drawQ(m){const vu=new Set(vues()[m]||[]),all=byMode(m),parts=[...new Set(all.map(q=>q.s))],out=[];
  for(const p of parts){const pool=all.filter(q=>q.s===p),n=QUOTA[m]?QUOTA[m][p]||0:pool.filter(q=>!q.b).length,sel=pool.filter(q=>FIXES.some(r=>r.test(q.q)));
    const L=[0,1].map(b=>mix(pool.filter(q=>!sel.includes(q)&&!!q.b===!!b)).sort((x,y)=>vu.has(x.q)-vu.has(y.q)));
    while(sel.length<n&&L[0].length+L[1].length){let c=sel.filter(q=>q.b).length*2<sel.length?1:0;
      if(!L[c].length||(vu.has(L[c][0].q)&&L[1-c].length&&!vu.has(L[1-c][0].q)))c=1-c;sel.push(L[c].shift())}
    let A=mix(sel.filter(q=>!q.b)),B=mix(sel.filter(q=>q.b));if(B.length>A.length)[A,B]=[B,A];
    while(A.length||B.length){if(A.length)out.push(A.shift());if(B.length)out.push(B.shift())}}
  return out}
let MODE='pb',Q=drawQ('pb'),i=0,ans=Array(Q.length).fill(null),zone='',screen='intro';
const blank=()=>Array(Q.length).fill(null);
const save=()=>{if(MODE==='er')return;try{localStorage.setItem('bm-state3',JSON.stringify({MODE,zone,ans,i,ids:Q.map(q=>QB.indexOf(q))}))}catch(e){}};
try{const s=JSON.parse(localStorage.getItem('bm-state3')||'null');if(s&&MODES[s.MODE]&&s.MODE!=='er'){MODE=s.MODE;const back=Array.isArray(s.ids)?s.ids.map(k=>QB[k]):[];
  if(back.length&&back.every(q=>q&&(q.modes||'st pb m').split(' ').includes(MODE))){Q=back;ans=Array.isArray(s.ans)&&s.ans.length===Q.length?s.ans:blank()}else{Q=drawQ(MODE);ans=blank()}
  zone=s.zone||'';i=Math.min(s.i|0,Q.length-1)}}catch(e){}

const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const calm=matchMedia('(prefers-reduced-motion: reduce)'),tactile=matchMedia('(hover:none),(max-width:760px)');
let first=true;
function render(html,after){const instant=first;first=false;const run=()=>{app.innerHTML=html;after&&after();if(scrollY)scrollTo({top:0,behavior:'instant'})};if(!instant&&screen!=='ask'&&screen!=='erq'&&document.startViewTransition&&!calm.matches&&!tactile.matches){const t=document.startViewTransition(run);for(const p of [t.ready,t.finished,t.updateCallbackDone])p.catch(()=>{})}else run()}
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2400)}

/* ---------- thème ---------- */
const tb=document.getElementById('theme');
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const paintTheme=()=>{tb.innerHTML=isDark()?I.sun:I.moon};
tb.onclick=()=>{const n=isDark()?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('bm-theme',n)}catch(e){}paintTheme()};
paintTheme();
document.getElementById('home').onclick=()=>intro();

/* ---------- accueil ---------- */
const DIAL=`<svg class="dial" viewBox="0 0 1000 1000" aria-hidden="true"><g>${Array.from({length:120},(_,k)=>`<line x1="500" y1="${k%10?24:14}" x2="500" y2="${k%10?40:58}" transform="rotate(${k*3} 500 500)"/>`).join('')}</g><circle cx="500" cy="500" r="360"/><circle cx="500" cy="500" r="250"/></svg>`;
/* vignettes des parcours : [titre, phrase, illustration] */
const TILES={
 pb:["Après le bac","BTS, BUT, licence, prépa, santé, ingénieur : trouve ta voie.",`<div class="ar-pb"><svg viewBox="0 0 200 200"><polygon points="100,20 176,75 147,165 53,165 24,75"/><polygon points="100,52 146,85 128,139 72,139 54,85"/><polygon class="me" points="100,30 150,84 120,128 60,155 44,82"/></svg><span>BUT</span><span>Licence</span><span>Prépa</span><span>BTS</span></div>`],
 ge:["Grande école","Commerce, finance, conseil : métiers, salaires et classements.",`<div class="ar-ge"><i style="--v:24%"><b>Stage</b></i><i style="--v:46%"><b>1er emploi</b></i><i style="--v:68%"><b>5 ans</b></i><i style="--v:94%"><b>Senior</b></i></div>`],
 er:["Erasmus","20 questions pour trouver ton pays, et les écoles liées à la tienne.",`<div class="ar-er"><svg viewBox="0 0 300 160"><path d="M60 118Q120 10 226 46"/><path d="M60 118Q150 60 262 104"/><path d="M60 118Q84 50 128 34"/><circle cx="60" cy="118" r="9" class="o"/><circle cx="226" cy="46" r="6"/><circle cx="262" cy="104" r="6"/><circle cx="128" cy="34" r="6"/></svg></div>`],
 m:["Master","Tu finis ta licence : 20 questions pour choisir le bon master.",`<div class="ar-m"><span>Master</span><span>Licence</span><span>Bac</span></div>`],
 st:["Stage","Collège ou lycée : où faire ton stage d'observation.",`<div class="ar-st"><b>Juin</b><div>${Array.from({length:15},(_,k)=>`<i${k>4&&k<15&&k%5<5&&k>=5?' class="on"':''}></i>`).join('')}</div></div>`]
};
let pickM=null;
const started=()=>ans.some(a=>a!==null),finished=()=>ans.every(a=>a!==null);
function startTest(m,z){BMStat.debut(m);MODE=m;Q=drawQ(m);noteVues();ans=blank();zone=z;i=0;save();dataFor(m);ask()}
function openMode(m){if(m==='er'){prevMode=MODE;erasmus()}else cityStep(m)}
/* champ ville avec suggestions : onPick est appelé quand une ville est choisie, onEnter sur Entrée */
function cityBox(z,sg,onChange,onEnter){
  let list=[],act=-1;
  const draw=()=>{sg.innerHTML=list.map((c,k)=>`<li role="option" id="s${k}" aria-selected="${k===act}" data-k="${k}"><span>${esc(c.n)}</span><small>${esc(c.d)} · ${esc(c.cps[0])}</small></li>`).join('');z.setAttribute('aria-expanded',list.length>0);z.setAttribute('aria-activedescendant',act>=0?'s'+act:'')};
  const pick=c=>{z.value=`${c.n} (${c.d})`;list=[];act=-1;draw();zone=z.value;save();onChange&&onChange()};
  z.oninput=()=>{zone=z.value.trim();list=CM?sugg(z.value):[];act=-1;draw();save();onChange&&onChange()};
  z.onkeydown=e=>{if(e.key==='ArrowDown'&&list.length){e.preventDefault();act=(act+1)%list.length;draw()}else if(e.key==='ArrowUp'&&list.length){e.preventDefault();act=(act-1+list.length)%list.length;draw()}else if(e.key==='Enter'){e.preventDefault();if(act>=0&&list[act])pick(list[act]);else onEnter()}else if(e.key==='Escape'){list=[];draw()}};
  sg.onpointerdown=e=>{const li=e.target.closest('li');if(li){e.preventDefault();pick(list[+li.dataset.k])}};
  z.onblur=()=>setTimeout(()=>{list=[];draw()},120);
}
function intro(){
  screen='intro';const going=started(),done=finished();pickM=pickM||MODE;
  const njobs=k=>new Set([...J,...JM].filter(j=>j[1]===k).map(j=>j[0])).size;
  render(`<section class="stage hx"><div class="stage-bg">${DIAL}</div>
    <button class="mot${motLu()?' lu':''}" id="mot" aria-haspopup="dialog"><img src="favicon.svg" alt=""><span><b>Le fondateur de Kelvoie</b><small>J’ai un mot pour toi 👋</small></span><i aria-hidden="true">1</i></button>
    <h1>Trouve le métier<br><span class="grad">qui te ressemble.</span></h1>
    <p class="lead">Réponds à quelques questions. La boussole te montre tes métiers et les écoles dans la ville de ton choix.</p>
    <div class="box"><div class="city"><label class="bfield">${I.pin}<input id="zone" type="text" role="combobox" aria-label="Ville où tu veux étudier" aria-expanded="false" aria-controls="sug" aria-autocomplete="list" autocomplete="off" placeholder="Dans quelle ville veux-tu étudier ?" value="${esc(zone)}"></label><ul class="sug" id="sug" role="listbox"></ul><p class="bfield ber">${I.globe}Trouve ton école partout dans le monde</p></div>
      <p class="bville">Envie d'étudier ailleurs ? Écris une grande ville, par exemple Paris : tu auras plus de choix.</p>
      <div class="brow"><div class="bchips" role="radiogroup" aria-label="Ton parcours">${Object.keys(TILES).map(k=>`<button role="radio" data-m="${k}" aria-checked="${k===pickM}">${TILES[k][0]}</button>`).join('')}</div><button class="bgo" id="go" aria-label="Commencer">${I.right}</button></div></div>
    <p class="hx-t"><span>${I.free}100 % gratuit</span><span>${I.lock}Sans inscription</span><span>${I.clock}5 à 10 minutes</span></p>
  </section>
  ${going?`<section class="card again"><div class="ring" style="--p:${done?100:Math.round(i/Q.length*100)}"><span>${done?I.check:i+1}</span></div><div><b>${done?'Ton résultat est prêt':'Tu as un test en cours'}</b><small>${TILES[MODE][0]}${done?'':` · question ${i+1} sur ${Q.length}`}</small></div><button class="btn go" id="resume">${done?'Revoir':'Reprendre'} ${I.right}</button></section>`:''}
  <div class="sect-t"><h3>Par où tu commences ?</h3></div>
  <section class="tiles">${Object.entries(TILES).map(([k,t],n)=>`<button class="tile t-${k}" data-m="${k}" style="--k:${n}"><span class="art" aria-hidden="true">${t[2]}</span><span class="tx"><strong>${t[0]}</strong><small>${t[1]}</small></span><span class="ert-go">${I.right}</span></button>`).join('')}</section>
  <div class="sect-t"><h3>Explore les métiers</h3><span>${J.length+JM.length} métiers, du CAP au master</span></div>
  <section class="secs">${Object.keys(S).map(k=>`<button class="erd" data-sec="${k}"><span class="erd-e">${SECI[k]}</span><b>${esc(S[k])}</b><small>${njobs(k)} métiers</small></button>`).join('')}</section>`,()=>{
    const z=document.getElementById('zone'),box=app.querySelector('.box');
    const mark=()=>{box.classList.toggle('er',pickM==='er');app.querySelectorAll('.bchips button').forEach(b=>b.setAttribute('aria-checked',b.dataset.m===pickM))};mark();
    app.querySelectorAll('.bchips button').forEach(b=>b.onclick=()=>{pickM=b.dataset.m;mark()});
    const go=()=>{if(pickM==='er')return openMode('er');if(started()||!geo(z.value))return cityStep(pickM);startTest(pickM,z.value.trim())};
    cityBox(z,document.getElementById('sug'),null,go);document.getElementById('go').onclick=go;
    document.getElementById('mot').onclick=motOpen;
    app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{pickM=b.dataset.m;openMode(pickM)});
    app.querySelectorAll('[data-sec]').forEach(b=>b.onclick=()=>secSheet(b.dataset.sec));
    const r=document.getElementById('resume');if(r)r.onclick=()=>{dataFor(MODE);finished()?result():ask()};
  });
}
/* fiche d'un secteur : tous ses métiers */
function secSheet(k){
  const seen=new Set(),L=[...J,...JM].filter(j=>j[1]===k&&!seen.has(j[0])&&seen.add(j[0])).sort((a,b)=>a[3]-b[3]);
  sheet('sec',`<div class="sh-e">${SECI[k]}</div><h2>${esc(S[k])}</h2><p class="fs">${esc(SD[k])}</p>
    <ul class="jl">${L.map(j=>`<li><details><summary><b>${esc(j[0])}</b><em>${LV[j[3]]}</em></summary><p>${esc(j[5])}</p>${j[6].map(d=>`<div class="dip"><span>${esc(d[0])}</span><span>${esc(d[1])}</span></div>`).join('')}</details></li>`).join('')}</ul>
    <div class="fl2"><button class="cta" id="sectest">Faire le test ${I.right}</button></div>`,d=>{d.querySelector('#sectest').onclick=()=>{d.close();cityStep(pickM&&pickM!=='er'?pickM:'pb')}});
}
/* choix de la ville */
const VILLES=['Paris','Lyon','Marseille','Toulouse','Bordeaux','Lille','Nantes','Strasbourg','Montpellier','Rennes','Nice','Grenoble'];
function cityStep(m){
  screen='city';const going=started(),same=going&&MODE===m&&!finished();
  render(`<section class="erw"><div class="erw-top"><button class="iconbtn" id="prev" aria-label="Retour">${I.left}</button><div class="erdots"></div><span class="erw-k">${MODES[m][2]} ${TILES[m][0]}</span></div>
    <h2 class="erw-q">Dans quelle ville veux-tu étudier ?</h2><p class="erw-h">On cherche à 50 km autour. Envie d'étudier ailleurs ? Choisis une grande ville, par exemple Paris : tu auras plus de choix.</p>
    <div class="city"><label class="field erfield">${I.pin}<input id="zone" type="text" role="combobox" aria-label="Ville" aria-expanded="false" aria-controls="sug" aria-autocomplete="list" autocomplete="off" placeholder="Ville ou code postal" value="${esc(zone)}"></label><ul class="sug" id="sug" role="listbox"></ul></div>
    <p class="hint" id="zh"></p>
    <div class="vils">${VILLES.map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div>
    <div class="ctarow">${same?`<button class="cta" id="cont">Reprendre à la question ${i+1} ${I.right}</button><button class="btn" id="go">Recommencer à zéro</button>`:`<button class="cta" id="go">Commencer le test ${I.right}</button>`}</div>
    ${going&&!same?`<p class="hint">Commencer un nouveau test effacera tes réponses précédentes (${TILES[MODE][0]}).</p>`:''}</section>`,()=>{
    const z=document.getElementById('zone'),zh=document.getElementById('zh');
    const status=()=>{const v=z.value.trim();if(!CM){zh.className='hint';zh.textContent='Chargement des communes…';ready.then(()=>zh.isConnected&&CM&&status());return}
      const c=geo(v);zh.className='hint'+(v?(c?' ok':' bad'):'');zh.innerHTML=v?(c?`${I.check}${esc(c.n)} (${esc(c.d)})`:'Commune introuvable : vérifie l\'orthographe ou tape le code postal.'):'Tu ne sais pas encore ? Commence sans ville, on te montrera Paris.';
      app.querySelectorAll('.vils button').forEach(b=>b.classList.toggle('on',!!c&&c.n===b.dataset.v))};
    const go=()=>{const v=z.value.trim();if(v&&CM&&!geo(v)){z.focus();toast('Choisis une ville dans la liste');return}startTest(m,v)};
    const keep=()=>{zone=z.value.trim();save();dataFor(MODE);ask()};
    cityBox(z,document.getElementById('sug'),status,same?keep:go);
    app.querySelectorAll('.vils button').forEach(b=>b.onclick=()=>{const c=CM&&geo(b.dataset.v);z.value=c?`${c.n} (${c.d})`:b.dataset.v;zone=z.value;save();status()});
    document.getElementById('go').onclick=go;const c=document.getElementById('cont');if(c)c.onclick=keep;
    document.getElementById('prev').onclick=intro;status();
  });
}

/* ---------- Erasmus : écoles à l'étranger où partent les élèves de ton établissement ---------- */
let prevMode=MODE,EE=[],ER=null,ERM=null,CARTE=null,erP=null;
function loadER(){return erP||(erP=Promise.all([fetch('erasmus.json').then(r=>r.json()),fetch('carte.json').then(r=>r.json()).catch(()=>null),fetch('etablissements.json').then(r=>r.json()).catch(()=>null)]).then(([d,c,et])=>{ER=d;CARTE=c;ERM=d.M.split(' ').map(t=>t.split('.').map(Number));ER.tot=new Map();for(const t of ERM)ER.tot.set(t[0],(ER.tot.get(t[0])||0)+t[4]);ER.key=new Map(d.R.map((x,k)=>[x[0]+'|'+x[2],k]));EE=(et||d.S.map((x,k)=>[x[0],x[1],x[3],x[4],[k],0,'','']).filter(x=>x[0]&&x[2])).map(x=>({x,h:nz(x[0]+' '+x[1]),n:x[4].reduce((s,k)=>s+(ER.tot.get(k)||0),0)}))}).catch(()=>{erP=null}))}
const ERLV=[[3,"Lycée pro ou CFA","CAP, bac pro, apprentissage","CAP"],[5,"BTS","Deux ans après le bac","Bac+2"],[6,"Licence, BUT, bachelor","Trois ans après le bac","Bac+3"],[7,"Master ou grande école","Écoles d'ingé, de commerce, masters","Bac+5"],[8,"Doctorat","Thèse et recherche","Bac+8"]];
const ERDI=['💼','⚖️','📊','🎙️','🗣️','📚','🎨','✏️','🧬','🌿','⚗️','📐','💻','⚙️','🏭','🏗️','🌾','🩺','🤝','🏨'];
let ERS={lv:0,dm:-1,sel:null,fav:[]},erC='',erN=12,erTab='a',erV='eu';
try{Object.assign(ERS,JSON.parse(localStorage.getItem('bm-er')||'{}'));if(!Array.isArray(ERS.fav))ERS.fav=[]}catch(e){}
const erSave=()=>{try{localStorage.setItem('bm-er',JSON.stringify(ERS))}catch(e){}};
const nz=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const RN=(()=>{try{return new Intl.DisplayNames(['fr'],{type:'region'})}catch(e){return null}})();
const pays=cc=>{try{const r=RN&&RN.of({EL:'GR',UK:'GB'}[cc]||cc);if(r&&r!==cc)return r}catch(e){}return ER.P[cc]||cc};
const hue=cc=>[...cc].reduce((a,c)=>a*31+c.charCodeAt(0),7)%360;
/* ERS.sel : établissement {k:'e',s:[numéros dans ER.S],l,d,la,lo,ch,w,p} ou commune {k:'v',l,d,la,lo} ; 's' et 'c' = anciens choix enregistrés */
const erCom=sel=>ER.S.reduce((o,x,k)=>{if(nz(x[1])===nz(sel.d)||(x.length>4&&km(sel.la,sel.lo,x[3],x[4])<6))o.push(k);return o},[]);
const erIds=sel=>{if(!sel)return new Set();if(sel.k==='e')return new Set((sel.s||[]).filter(k=>ER.S[k]));if(sel.k==='v')return new Set(erCom(sel));if(sel.k==='s')return new Set([sel.i]);const o=new Set();ER.S.forEach((x,k)=>{if(nz(x[1])===sel.c)o.add(k)});return o};
/* écoles où partent les élèves des établissements voisins : 60 km, puis plus loin s'il y a trop peu de départs */
function erVoisins(sel,f){if(!sel||sel.la==null)return{L:[],r:0};let L=[],r=0;for(r of [60,100,150,250]){const ids=new Set();ER.S.forEach((x,k)=>{if(x.length>4&&km(sel.la,sel.lo,x[3],x[4])<=r)ids.add(k)});L=erAgg(t=>ids.has(t[0])&&f(t));if(L.length>=8)break}return{L,r}}
const deV=v=>/^[aeiouyéèêîôœ]/i.test(v)?"d'"+v:'de '+v;
function erSugg(q){const t=nz(q).split(' ').filter(Boolean);if(!t.length||nz(q).length<2)return [];const q1=nz(q);
  const V=sugg(q.trim()).slice(0,q1.length>3?2:1).map(c=>({k:'v',l:'Autour '+deV(c.n),d:c.n,la:c.la,lo:c.lo,i:'toute la ville ('+c.d+')'}));
  const E=EE.filter(e=>t.every(w=>e.h.includes(w))).map(e=>({e,s:(t.every(w=>(' '+e.h).includes(' '+w))?4:0)+(e.h.startsWith(q1)?2:0)+(nz(e.x[0])===q1?5:0)+(e.n?1.5:0)+(e.x[5]?1:0)})).sort((a,b)=>b.s-a.s||b.e.n-a.e.n).slice(0,9)
    .map(({e:{x,n}})=>({k:'e',s:x[4],l:nice(x[0]),d:x[1],la:x[2],lo:x[3],ch:x[5],w:x[6],p:x[7],i:x[1]+(n?` · ${n} départ${n>1?'s':''}`:'')+(x[5]?' · charte Erasmus':'')}));
  return [...V,...E]}
function erasmus(){screen='er';if(!ER){render(`<div class="loading"><div class="spin"></div><p>Chargement des échanges Erasmus…</p></div>`);loadER().then(()=>ER?erStep(0):(toast('Chargement impossible, réessaie.'),intro()));return}erStep(0)}

/* Parcours en 3 écrans : diplôme, domaine, établissement */
function erStep(n){
  screen='er';const lvT=ERLV.find(x=>x[0]===ERS.lv);
  const chips=[lvT&&n>0?`<button class="erchip" data-s="0">${esc(lvT[1])}</button>`:'',n>1&&ERS.lv!==3?`<button class="erchip" data-s="1">${ERS.dm<0?'Tous les domaines':ERDI[ERS.dm]+' '+esc(ER.D[ERS.dm])}</button>`:''].join('');
  const Qs=["Tu es en quoi en ce moment ?","Tu étudies quoi ?","Tu es dans quel établissement ?"];
  const Hs=["On va chercher les écoles à l'étranger qui accueillent des élèves comme toi.","Pour te montrer des écoles qui enseignent la même chose que toi.","On regarde où sont déjà partis les élèves de ton école : ce sont tes meilleures chances."];
  let body='';
  if(n===0)body=`<div class="ertiles">${ERLV.map(([v,a,b,c])=>`<button class="ert${ERS.lv===v?' sel':''}" data-v="${v}"><span class="ert-b">${c}</span><strong>${a}</strong><small>${b}</small><span class="ert-go">${I.right}</span></button>`).join('')}</div>`;
  if(n===1)body=`<div class="erdoms"><button class="erd all${ERS.dm<0?' sel':''}" data-v="-1"><span class="erd-e">🌍</span><b>Je ne sais pas encore, montre-moi tout</b></button>${ER.D.map((d,k)=>`<button class="erd${ERS.dm===k?' sel':''}" data-v="${k}"><span class="erd-e">${ERDI[k]}</span><b>${esc(d)}</b></button>`).join('')}</div>`;
  if(n===2){const p=ERS.sel;body=`<div class="ersearch">
    ${p?`<div class="erpick"><span class="erpick-i">${I.check}</span><div><b>${esc(p.l)}</b><small>${esc(p.d)}</small></div><button class="btn" id="erch">Changer</button></div>`:`<div class="city"><label class="field erfield">${I.search}<input id="erq" type="text" role="combobox" aria-expanded="false" aria-controls="ersug" aria-autocomplete="list" autocomplete="off" placeholder="Ex. Université de Lille, IUT de Lyon, lycée…"></label><ul class="sug" id="ersug" role="listbox"></ul></div>
    <p class="hint">Tape le nom de ton lycée, CFA, IUT, université ou école, ou simplement ta ville, même petite.</p><p class="note" id="erno" hidden>On ne trouve pas ce nom. Tape seulement ta ville : on cherchera autour.</p>`}
    <div class="ctarow"><button class="cta" id="ergo">${erFini()?'Voir mes destinations':p?'Continuer':'Continuer sans établissement'} ${I.right}</button></div></div>`}
  render(`<section class="erw">
    <div class="erw-top"><button class="iconbtn" id="erback" aria-label="Retour">${I.left}</button>${erBar(ERS.lv===3&&n===2?2:n+1)}</div>
    <h2 class="erw-q">${Qs[n]}</h2><p class="erw-h">${Hs[n]}</p>${chips?`<div class="erchips">${chips}</div>`:''}
    ${body}</section>`,()=>{
    document.getElementById('erback').onclick=()=>n===0?(MODE=prevMode,intro()):erStep(n===2&&ERS.lv===3?0:n-1);
    app.querySelectorAll('.erchip').forEach(b=>b.onclick=()=>erStep(+b.dataset.s));
    app.querySelectorAll('.ert').forEach(b=>b.onclick=()=>{ERS.lv=+b.dataset.v;if(ERS.lv===3)ERS.dm=-1;erSave();erStep(ERS.lv===3?2:1)});
    app.querySelectorAll('.erd').forEach(b=>b.onclick=()=>{ERS.dm=+b.dataset.v;erSave();erStep(2)});
    const go=document.getElementById('ergo');if(go)go.onclick=()=>{erC='';erN=12;erTab=ERS.sel?'a':'b';erV='eu';if(erFini())return erResult();if(!erQz()){erTire();BMStat.debut('er')}erAsk(erQz().a.findIndex(x=>!x))};
    const ch=document.getElementById('erch');if(ch)ch.onclick=()=>{ERS.sel=null;erSave();erStep(2);setTimeout(()=>{const q=document.getElementById('erq');q&&q.focus()},60)};
    const z=document.getElementById('erq');if(!z)return;const sg=document.getElementById('ersug');let list=[],act=-1;
    const draw=()=>{sg.innerHTML=list.map((c,k)=>`<li role="option" id="e${k}" aria-selected="${k===act}" data-k="${k}"><span>${esc(c.l)}</span><small>${esc(c.i)}</small></li>`).join('');z.setAttribute('aria-expanded',list.length>0);z.setAttribute('aria-activedescendant',act>=0?'e'+act:'')};
    const choose=c=>{const {i,...s}=c;ERS.sel=s;erSave();erStep(2)};
    z.oninput=()=>{list=erSugg(z.value);act=-1;draw();const v=nz(z.value).length>2&&!list.length;document.getElementById('erno').hidden=!v};
    z.onkeydown=e=>{if(e.key==='ArrowDown'&&list.length){e.preventDefault();act=(act+1)%list.length;draw()}else if(e.key==='ArrowUp'&&list.length){e.preventDefault();act=(act-1+list.length)%list.length;draw()}else if(e.key==='Enter'&&list.length){e.preventDefault();choose(list[Math.max(act,0)])}else if(e.key==='Escape'){list=[];draw()}};
    sg.onpointerdown=e=>{const li=e.target.closest('li');if(li){e.preventDefault();choose(list[+li.dataset.k])}};
    z.onblur=()=>setTimeout(()=>{list=[];draw()},120);
  });
}

/* Questions sur les pays : 20 questions en tout avec le diplôme, le domaine et l'établissement.
   ERS.qz = {q:[numéros dans ERQ], a:[réponses]}, gardé sur l'appareil. */
const ERTOT=20,erProfil=()=>ERS.lv===3?2:3;
const erBar=k=>`<div class="erdots erfil" role="progressbar" aria-valuemin="0" aria-valuemax="${ERTOT}" aria-valuenow="${k}" aria-label="Avancement"><i><u style="width:${k/ERTOT*100}%"></u></i></div><span class="erw-k">${k} / ${ERTOT}</span>`;
const erQz=()=>{const z=ERS.qz;return z&&Array.isArray(z.q)&&Array.isArray(z.a)&&z.q.length===ERTOT-erProfil()&&z.a.length===z.q.length&&z.q.every((k,n)=>ERQ[k]&&(!z.a[n]||z.a[n].every(x=>ERQ[k].o[x])))?z:null};
const erFini=()=>{const z=erQz();return !!z&&z.a.every(x=>x&&x.length)};
function erTire(){const av=new Set(ERS.qz&&Array.isArray(ERS.qz.q)?ERS.qz.q:[]),N=ERTOT-erProfil();
  const reste=mix([...ERQ.keys()].slice(ERFIXE)).sort((a,b)=>av.has(a)-av.has(b)).slice(0,N-ERFIXE);
  const q=mix([...Array(ERFIXE).keys(),...reste]);ERS.qz={q,a:Array(q.length).fill(null)};erSave()}
function erAsk(n){
  screen='erq';const z=erQz();if(!z)return erStep(0);const q=ERQ[z.q[n]],sel=z.a[n]||[],last=n===z.q.length-1;let pris=false;const vu=performance.now();
  const suite=()=>last?(screen='er',BMStat.fin('er'),erResult()):erAsk(n+1);
  render(`<section class="erw ask"><div class="erw-top"><button class="iconbtn" id="prev" aria-label="Question précédente">${I.left}</button>${erBar(erProfil()+n+1)}</div>
  <p class="eyebrow">${I.globe} Erasmus · ton pays</p><h2 class="erw-q">${esc(q.q)}</h2><p class="qh">${q.multi?`<span class="multi">${I.check}Plusieurs réponses possibles</span>`:''}</p>
  <div class="opts pic" role="${q.multi?'group':'radiogroup'}" aria-label="${esc(q.q)}">${q.o.map((o,k)=>`<button class="opt${sel.includes(k)?' sel':''}" role="${q.multi?'checkbox':'radio'}" aria-checked="${sel.includes(k)}" data-k="${k}" style="--k:${k}"><b class="em" aria-hidden="true">${q.e[k]}</b><span>${esc(o[0])}</span><i class="tick">${I.check}</i></button>`).join('')}</div></section>
  <div class="qnav"><span><span class="qn">${nSel(sel)}</span></span><button class="btn go" id="next"${sel.length?'':' disabled'}>${last?'Voir mes pays':'Suivant'} ${I.right}</button></div>`,()=>{
    const peint=()=>{const s=z.a[n]||[];app.querySelectorAll('.opt').forEach(b=>{const on=s.includes(+b.dataset.k);b.classList.toggle('sel',on);b.setAttribute('aria-checked',on)});document.getElementById('next').disabled=!s.length;app.querySelector('.qn').textContent=nSel(s)};
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(pris||performance.now()-vu<150)return;
      if(!q.multi){pris=true;z.a[n]=[k];erSave();peint();setTimeout(suite,90);return}
      const s=z.a[n]||[],m=s.includes(k)?s.filter(x=>x!==k):[...s,k];z.a[n]=m.length?m:null;erSave();peint()});
    document.getElementById('prev').onclick=()=>n?erAsk(n-1):erStep(2);
    document.getElementById('next').onclick=()=>{if((z.a[n]||[]).length)suite()};
  })}
const erEnvies=()=>{const z=erQz();return erSomme(z.q.map((k,n)=>[ERQ[k],z.a[n]]))};
/* les pays proposés : seulement ceux où partent des élèves du même niveau (nat) ou de l'établissement (mine) */
function erPays(mine,nat){const cpt=L=>{const m=new Map();for(const [r] of L)m.set(ER.R[r][2],(m.get(ER.R[r][2])||0)+1);return m},M=cpt(mine),N=cpt(nat);
  return erAffin(erEnvies()).filter(x=>M.has(x.c)||N.has(x.c)).filter((x,k)=>k<3||x.s>0).slice(0,6).map(x=>({...x,p:Math.max(5,Math.min(98,Math.round(45+60*x.s))),m:M.get(x.c)||0,n:N.get(x.c)||0}))}

/* Carte : projection de Mercator, identique à outils/build_carte.py */
const PRJ=(lon,lat)=>{lat=Math.max(-60,Math.min(80,lat));return [lon*10,-Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))*1800/Math.PI]};
const EUBOX=[PRJ(-11,0)[0],PRJ(0,68)[1],PRJ(36,0)[0],PRJ(0,34.5)[1]],WBOX=[PRJ(-125,0)[0],PRJ(0,66)[1],PRJ(150,0)[0],PRJ(0,-42)[1]];
const inEU=(lon,lat)=>lon>-25&&lon<45&&lat>34&&lat<72;
function erMap(L,pin,view,W,H){
  let [x0,y0,x1,y1]=view==='w'?WBOX:EUBOX;const bw=x1-x0,bh=y1-y0,asp=W/H;
  if(bw/bh<asp){const nw=bh*asp;x0-=(nw-bw)/2;x1=x0+nw}else{const nh=bw/asp;y0-=(nh-bh)/2;y1=y0+nh}
  const u=(x1-x0)/W;
  const cnt=new Map(),cities=new Map();let max=1;
  for(const [r,n] of L){const R=ER.R[r];cnt.set(R[2],(cnt.get(R[2])||0)+n);if(R.length<6)continue;const k=R[4]+','+R[5];const c=cities.get(k)||{lat:R[4],lon:R[5],n:0,rs:[],cc:R[2],city:R[1]};c.n+=n;c.rs.push([r,n]);cities.set(k,c)}
  for(const v of cnt.values())max=Math.max(max,v);
  const cs=[...cities.values()].sort((a,b)=>b.n-a.n),cmax=cs.length?cs[0].n:1;
  const land=CARTE?CARTE.C.map(([cc,d])=>{const v=cnt.get(cc);return `<path d="${d}" class="${v?'on':''}${cc==='FR'?' fr':''}${erC===cc?' sel':''}"${v?` data-cc="${cc}" style="--t:${Math.round(22+58*Math.sqrt(v/max))}%"`:''}><title>${esc(pays(cc))}</title></path>`}).join(''):'';
  const [px,py]=PRJ(pin[1],pin[0]);
  const arcs=cs.slice(0,12).map((c,k)=>{const [x,y]=PRJ(c.lon,c.lat),dx=x-px,dy=y-py,d=Math.hypot(dx,dy)||1;let nx=-dy/d,ny=dx/d;if(ny>0){nx=-nx;ny=-ny}const mx=(px+x)/2+nx*d*.2,my=(py+y)/2+ny*d*.2;return `<path class="erarc" pathLength="1" style="--k:${k}" d="M${px.toFixed(1)},${py.toFixed(1)}Q${mx.toFixed(1)},${my.toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}"/>`}).join('');
  const dots=cs.map((c,k)=>{const [x,y]=PRJ(c.lon,c.lat),r=u*(3.2+11*Math.sqrt(c.n/cmax));return `${k<3?`<circle class="erpulse" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="--k:${k}"/>`:''}<circle class="erb${erC&&c.cc!==erC?' dim':''}" data-k="${k}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="--k:${Math.min(k,30)}"><title>${esc(c.city)} · ${c.n}</title></circle>`}).reverse().join('');
  const out=cs.filter(c=>!inEU(c.lon,c.lat)).length;
  return {cs,out,svg:`<svg class="ermap-svg" viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1-x0).toFixed(0)} ${(y1-y0).toFixed(0)}" role="img" aria-label="Carte des destinations"><g class="land">${land}</g><g class="arcs">${arcs}</g><g>${dots}</g><g class="pin"><circle class="pin-h" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(u*14).toFixed(1)}"/><circle class="pin-c" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(u*5.5).toFixed(1)}"/><text x="${(px+u*10).toFixed(1)}" y="${(py-u*10).toFixed(1)}" font-size="${(u*13).toFixed(1)}">${pin[2]}</text></g></svg>`}
}
function erAgg(f){const m=new Map();for(const t of ERM)if(f(t))m.set(t[1],(m.get(t[1])||0)+t[4]);return [...m].sort((a,b)=>b[1]-a[1])}
function erResult(keep){
  screen='er';const lv=ERS.lv||6,dm=lv===3?-1:ERS.dm,ids=erIds(ERS.sel),lvT=ERLV.find(x=>x[0]===lv),dmName=dm>=0?ER.D[dm]:'';
  const okL=l=>l===lv||(lv===7&&l===8),okD=d=>dm<0||d===dm,NB={3:[3],5:[5,6],6:[5,6,7],7:[6,7,8],8:[7,8]}[lv],okN=l=>NB.includes(l);
  let mine=[],relax='';
  if(ids.size){for(const [fL,b,lab] of [[okL,1,''],[okL,0,'tous domaines confondus'],[okN,1,'diplômes proches inclus'],[okN,0,'diplômes proches, tous domaines']]){mine=erAgg(t=>ids.has(t[0])&&fL(t[3])&&(!b||okD(t[2])));relax=lab;if(mine.length>=3)break}
    if(!mine.length){mine=erAgg(t=>ids.has(t[0]));relax=mine.length?'autres filières de ton établissement':''}}
  let nat=erAgg(t=>okL(t[3])&&okD(t[2]));if(nat.length<5)nat=erAgg(t=>okN(t[3])&&okD(t[2]));
  const SL=ERS.sel;let VO={L:[],r:0};if(SL&&!mine.length){VO=erVoisins(SL,t=>okL(t[3])&&okD(t[2]));if(VO.L.length<3)VO=erVoisins(SL,t=>okN(t[3]))}
  const reg=VO.L,regR=VO.r;
  const mineM=new Map(mine),natM=new Map(nat);
  const favL=FAV.filter(k=>k.startsWith('er:')).map(k=>ER.key.get(k.slice(3))).filter(r=>r!==undefined).map(r=>[r,mineM.get(r)||natM.get(r)||0]);
  if(erTab==='a'&&!mine.length)erTab=reg.length?'r':'b';if(erTab==='r'&&!reg.length)erTab=mine.length?'a':'b';if(erTab==='f'&&!favL.length)erTab=mine.length?'a':reg.length?'r':'b';
  const L=erTab==='a'?mine:erTab==='r'?reg:erTab==='b'?nat:favL;
  const ctry=new Map();for(const [r,n] of L){const c=ER.R[r][2],o=ctry.get(c)||{n:0,s:0,top:ER.R[r][1]};o.n+=n;o.s++;ctry.set(c,o)}
  if(erC&&!ctry.has(erC))erC='';
  const C=[...ctry].sort((a,b)=>b[1].n-a[1].n),cmax=C.length?C[0][1].n:1;
  const V=erC?L.filter(([r])=>ER.R[r][2]===erC):L,vmax=V.length?Math.max(1,...V.map(x=>x[1])):1;
  let pin=[46.6,2.4,'France'];const S0=ERS.sel&&[...ids].map(k=>ER.S[k]).find(x=>x.length>4);if(S0)pin=[S0[3],S0[4],'Ton école'];if(SL&&SL.la!=null)pin=[SL.la,SL.lo,SL.k==='v'?SL.d:'Ton école'];
  const W=Math.min(app.clientWidth||880,1100),H=W<600?Math.round(W*.95):Math.round(W*.56);
  let M=erMap(L,pin,erV,W,H);if(erV==='w'&&!M.out){erV='eu';M=erMap(L,pin,erV,W,H)}
  const nS=L.length,nC=ctry.size,nE=L.reduce((a,x)=>a+x[1],0);
  const who=ERS.sel?ERS.sel.l:'',lab=erTab==='a'?(n=>`élève${n>1?'s':''} de ${SL&&SL.k==='v'?'ta ville':'ton établissement'}`):erTab==='r'?(n=>`étudiant${n>1?'s':''} de ta région`):erTab==='b'?(n=>`étudiant${n>1?'s':''} français`):(n=>n?`départ${n>1?'s':''} 2022-2024`:'');
  const tabs=[mine.length?['a',SL.k==='v'?'Partenaires des écoles de ta ville':'Partenaires de ton école',mine.length]:null,reg.length?['r','Autour de chez toi',reg.length]:null,['b','Populaires en France',nat.length],favL.length?['f','♥ Ma liste',favL.length]:null].filter(Boolean);
  const head=erTab==='a'?`<h2><span class="grad">${nS} école${nS>1?'s':''}</span> dans ${nC} pays</h2><p>où sont partis des élèves ${SL&&SL.k==='v'?`des établissements de <b>${esc(SL.d)}</b>`:`de <b>${esc(who)}</b>`}${relax?` <em class="erx">(${esc(relax)})</em>`:''}</p>`:erTab==='r'?`<h2><span class="grad">${nS} école${nS>1?'s':''}</span> où l'on part près de chez toi</h2><p>Départs des établissements à moins de ${regR} km ${/^[aeiouyéèêîôœ]/i.test(SL.d)?"d'":'de '}<b>${esc(SL.d)}</b></p>`:erTab==='b'?`<h2>Les <span class="grad">${Math.min(nS,999)} écoles</span> préférées des Français</h2><p>${esc(lvT[1])}${dmName?' · '+esc(dmName):''}${ids.size&&!mine.length?' · aucun séjour enregistré pour ton établissement':''}</p>`:`<h2><span class="grad">Ta sélection</span> · ${nS} école${nS>1?'s':''}</h2><p>Garde-la pour en parler au service des relations internationales.</p>`;
  const card=([r,n],k)=>{const [nm,city,cc,web]=ER.R[r],key='er:'+nm+'|'+cc,url=web||'https://www.google.com/search?q='+encodeURIComponent(nm+' '+city+' Erasmus');
    return `<article class="ers" style="--h:${hue(cc)};--k:${Math.min(k,12)}" data-r="${r}"><div class="ers-top"><span class="ers-cc">${esc(cc==='EL'?'GR':cc==='UK'?'GB':cc)}</span><span class="ers-city">${esc(city)} · ${esc(pays(cc))}</span>${heart(key,'ers-fav')}</div>
    <h4><button class="ers-name" data-fiche="${esc(key)}">${esc(nm)}</button></h4>${erTab!=='a'&&mineM.has(r)&&SL&&SL.k!=='v'?'<span class="ers-tag">Partenaire de ton école</span>':''}
    ${n?`<div class="ers-n"><b>${n}</b> ${lab(n)}</div><div class="ers-bar"><i style="width:${Math.max(4,Math.round(n/vmax*100))}%"></i></div>`:''}
    <div class="ers-ft"><button class="ers-map">${I.pin} Sur la carte</button><a href="${esc(url)}" target="_blank" rel="noopener">${web?'Site officiel':'Rechercher'} ↗</a></div></article>`};
  const PY=erFini()?erPays(mine,nat):[];
  const paysHTML=PY.length?`<div class="sect-t"><h3>Les pays qui te ressemblent</h3><span>touche un pays pour voir ses écoles</span></div><div class="erpays">${PY.map((x,k)=>`<button class="erpy${k?'':' un'}" data-pays="${x.c}" style="--h:${hue(x.c)}"><span class="erpy-p">${x.p} %</span><b>${esc(pays(x.c))}</b><small>${x.why.length?'Pour toi : '+x.why.map(t=>ERENV[t]).join(', ')+'.':''}</small><em>${x.m?`${x.m} école${x.m>1?'s':''} partenaire${x.m>1?'s':''} de ${ERS.sel&&ERS.sel.k==='v'?'ta ville':'ton école'}`:`${x.n} école${x.n>1?'s':''} où partent des élèves comme toi`}</em></button>`).join('')}</div><div class="ctarow"><button class="btn" id="erredo">Refaire les questions sur les pays</button></div><p class="hint">Le pourcentage compare tes réponses aux points forts de chaque pays. C'est une idée pour t'aider à choisir : vérifie les cours et le budget avant de te décider.</p>`:'';
  /* ce que l'on sait de l'établissement : charte officielle, départs enregistrés, pays déjà visités */
  const PV=SL&&SL.p?String(SL.p).split(' ').map(t=>[t.slice(0,2),+t.slice(2)]).filter(t=>/^[A-Z]{2}$/.test(t[0])&&t[1]>0):[];
  const etabHTML=SL&&SL.k==='e'?`<section class="eret"><h3>${esc(SL.l)} <small>${esc(SL.d)}</small></h3>
    <p>${SL.ch?`<b class="ok">${I.check} Charte Erasmus</b> ${lv===3?"Ton établissement a la charte officielle pour ses formations après le bac. En CAP ou bac pro, demande au ou à la référente Erasmus si tu peux partir aussi.":"Ton établissement a la charte officielle : il peut organiser des départs après le bac."}`:"On ne trouve pas la charte Erasmus à son nom. Elle peut être au nom d'une université ou d'un réseau : demande à ton établissement."}</p>
    ${mine.length?'':`<p>Aucun séjour d'études enregistré à son nom entre 2022 et 2024. ${reg.length?'On te montre donc les écoles où partent les élèves des établissements voisins.':''} Demande la liste de ses écoles partenaires : elle seule compte pour partir.</p>`}
    ${PV.length?`<p>Ses élèves sont déjà allés dans ces pays (stages et voyages de classe compris) : ${PV.map(([c,n])=>`<b>${esc(pays(c))}</b> (${n})`).join(', ')}.</p>`:''}
    ${SL.w&&/^[\w.-]+\.[a-z]{2,}(\/[\w.\/-]*)?$/.test(SL.w)?`<p><a href="https://${esc(SL.w)}" target="_blank" rel="noopener">Voir son site ↗</a></p>`:''}</section>`:'';
  const html=`${etabHTML}${paysHTML}<section class="ermap"><div class="ermap-head"><p class="eyebrow">${I.globe} Erasmus · ${esc(lvT[1])}${dmName?' · '+esc(dmName):''}</p>${head}</div>
    <div class="ermap-wrap" style="height:${H}px">${M.svg}${M.out||erV==='w'?`<div class="ermap-ctl seg"><button data-v="eu" class="${erV==='eu'?'on':''}">Europe</button><button data-v="w" class="${erV==='w'?'on':''}">Monde <small>+${M.out}</small></button></div>`:''}<div class="ertip" id="ertip" hidden></div></div>
    <div class="erstats"><div><b>${nS}</b><span>école${nS>1?'s':''}</span></div><div><b>${nC}</b><span>pays</span></div><div><b>${nE.toLocaleString('fr-FR')}</b><span>${erTab==='a'?(SL&&SL.k==='v'?'départs de ta ville':'départs de ton école'):'départs'}</span></div></div></section>
  ${tabs.length>1?`<div class="ertabs seg" role="tablist">${tabs.map(([k,t,c])=>`<button role="tab" data-t="${k}" class="${erTab===k?'on':''}" aria-selected="${erTab===k}">${t} <small>${c}</small></button>`).join('')}</div>`:''}
  ${erTab==='a'&&relax?`<p class="hint">Peu de départs pour ton diplôme exact : on élargit (${esc(relax)}).${/autres filières/.test(relax)?' Ces écoles accueillent les élèves d\'autres formations de ton établissement : demande si l\'accord peut s\'étendre à la tienne.':''}</p>`:''}
  ${C.length>1?`<div class="ercs" role="list"><button class="erc${erC?'':' on'}" data-c=""><b>Tous les pays</b><small>${nC} pays</small></button>${C.slice(0,24).map(([c,o])=>`<button class="erc${erC===c?' on':''}" data-c="${c}" style="--h:${hue(c)}"><b>${esc(pays(c))}</b><small>${o.s} école${o.s>1?'s':''} · ${esc(o.top)}</small><i style="width:${Math.max(6,Math.round(o.n/cmax*100))}%"></i></button>`).join('')}</div>`:''}
  <div class="ergrid">${V.slice(0,erN).map(card).join('')}</div>
  ${V.length>erN?`<div class="ctarow" style="justify-content:center"><button class="btn" id="ermore">Voir ${Math.min(24,V.length-erN)} écoles de plus</button></div>`:''}
  <div class="sect-t"><h3>Comment partir</h3><span>les étapes, dans l'ordre</span></div>
  <ol class="ertl"><li><b>Va voir le service des relations internationales</b><span>Au lycée ou en CFA : le ou la référente Erasmus. Ils ont la liste à jour des accords.</span></li><li><b>Candidate tôt</b><span>Souvent un an avant le départ : dossier, notes, parfois un test de langue.</span></li><li><b>Choisis une école partenaire</b><span>Tu pars seulement dans une école liée à la tienne. Les « Partenaires de ton école » sont les plus sûres.</span></li><li><b>Signe ton contrat d'études</b><span>Les cours suivis là-bas comptent dans ton diplôme.</span></li></ol>
  <p class="src">Sources : Commission européenne, données de mobilité Erasmus+ 2022, 2023 et 2024 (action clé 1, CC BY 4.0) ; liste des établissements de la charte Erasmus (novembre 2026) ; établissements : Parcoursup 2026 et Onisep ; coordonnées GeoNames (CC BY 4.0) ; fond de carte Natural Earth. Ce sont les échanges réellement réalisés, pas la liste officielle des accords : vérifie toujours auprès de ton établissement.</p>
  <div class="actions"><button class="cta" id="eredit">${I.left} Modifier ma recherche</button><button class="btn" id="erhome">Accueil</button></div>`;
  const bind=()=>{
    app.querySelectorAll('[data-pays]').forEach(b=>b.onclick=()=>{const c=b.dataset.pays;erTab=mine.some(([r])=>ER.R[r][2]===c)?'a':reg.some(([r])=>ER.R[r][2]===c)?'r':'b';erC=c;erN=12;const R=(erTab==='a'?mine:erTab==='r'?reg:nat).map(([r])=>ER.R[r]).find(x=>x[2]===c&&x.length>5);erV=R&&!inEU(R[5],R[4])?'w':'eu';erResult(1);const g=app.querySelector('.ercs')||app.querySelector('.ergrid');g.scrollIntoView({behavior:'smooth',block:'start'})});
    const rq=document.getElementById('erredo');if(rq)rq.onclick=()=>{erTire();erAsk(0)};
    const tip=document.getElementById('ertip'),wrap=app.querySelector('.ermap-wrap');
    const showTip=(k,el)=>{const c=M.cs[k];if(!c)return;const a=el.getBoundingClientRect(),b=wrap.getBoundingClientRect();
      tip.innerHTML=`<button class="ertip-x" aria-label="Fermer">×</button><b>${esc(c.city)}</b><small>${esc(pays(c.cc))} · ${c.n} ${lab(c.n)||'départs'}</small><ul>${c.rs.slice(0,4).map(([r,n])=>`<li>${esc(ER.R[r][0])}${n?` <em>${n}</em>`:''}</li>`).join('')}</ul>`;
      tip.hidden=false;const x=Math.min(Math.max(8,a.left-b.left+a.width/2-120),b.width-248),y=a.top-b.top+a.height+8;tip.style.left=x+'px';tip.style.top=(y+150>b.height?Math.max(8,a.top-b.top-tip.offsetHeight-8):y)+'px';
      app.querySelectorAll('.erb.hl').forEach(e=>e.classList.remove('hl'));el.classList.add('hl');tip.querySelector('.ertip-x').onclick=()=>{tip.hidden=true;el.classList.remove('hl')}};
    app.querySelectorAll('.erb').forEach(el=>el.onclick=e=>{e.stopPropagation();showTip(+el.dataset.k,el)});
    app.querySelectorAll('.land path[data-cc]').forEach(p=>p.onclick=()=>{erC=erC===p.dataset.cc?'':p.dataset.cc;erN=12;erResult(1)});
    app.querySelectorAll('.ermap-ctl button').forEach(b=>b.onclick=()=>{erV=b.dataset.v;erResult(1)});
    app.querySelectorAll('.ertabs button').forEach(b=>b.onclick=()=>{erTab=b.dataset.t;erC='';erN=12;erResult(1)});
    app.querySelectorAll('.erc').forEach(b=>b.onclick=()=>{erC=b.dataset.c;erN=12;erResult(1)});
    app.querySelectorAll('.ers-map').forEach(b=>b.onclick=()=>{const r=+b.closest('.ers').dataset.r,k=M.cs.findIndex(c=>c.rs.some(x=>x[0]===r));const el=app.querySelector(`.erb[data-k="${k}"]`);if(!el){toast('Pas de position connue pour cette école');return}
      const R=ER.R[r];if(erV==='eu'&&!inEU(R[5],R[4])){erV='w';erResult(1);const e2=app.querySelector(`.erb[data-k="${k}"]`);app.querySelector('.ermap-wrap').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>e2&&e2.dispatchEvent(new MouseEvent('click',{bubbles:true})),400);return}
      app.querySelector('.ermap-wrap').scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>showTip(k,el),400)});
    const more=document.getElementById('ermore');if(more)more.onclick=()=>{erN+=24;erResult(1)};
    document.getElementById('eredit').onclick=()=>erStep(0);
    document.getElementById('erhome').onclick=()=>{MODE=prevMode;intro()};
  };
  if(keep){const y=scrollY;app.innerHTML=html;bind();scrollTo({top:y,behavior:'instant'})}else render(html,bind);
}

/* ---------- Favoris, compte et fiches écoles ---------- */
/* Clés : « er:<nom>|<pays> » pour une école Erasmus, « ge:<nom> » pour une grande école (ecoles.js). */
let FAV=[];try{FAV=JSON.parse(localStorage.getItem('bm-fav')||'[]');if(!Array.isArray(FAV))FAV=[]}catch(e){}
if(ERS.fav&&ERS.fav.length){for(const k of ERS.fav)if(!FAV.includes('er:'+k))FAV.push('er:'+k);ERS.fav=[];erSave();try{localStorage.setItem('bm-fav',JSON.stringify(FAV))}catch(e){}}
const isFav=k=>FAV.includes(k);
function favBadge(){const b=document.getElementById('acct');if(b)b.querySelector('em').textContent=FAV.length||''}
/* résultats enregistrés : {d:date, m:parcours, z:ville, q:numéros des questions, a:réponses, t:titre} */
let RES=[],CURT='',PEND=null,LOADED='';
const okRes=r=>r&&typeof r==='object'&&Number.isFinite(r.d)&&typeof r.t==='string'&&r.t.length<120&&MODES[r.m]&&r.m!=='er'&&Array.isArray(r.q)&&Array.isArray(r.a)&&r.q.length===r.a.length&&r.q.length<120;
try{const r=JSON.parse(localStorage.getItem('bm-res')||'[]');if(Array.isArray(r))RES=r.filter(okRes).slice(0,10)}catch(e){}
/* on n'écrit en ligne qu'après avoir lu le compte, pour ne jamais écraser ce qui y est déjà */
function sync(){if(BMAuth.user()&&BMAuth.verified()&&LOADED===BMAuth.user().uid)BMAuth.save(FAV,RES).catch(e=>toast(BMAuth.msg(e)))}
function resStore(){try{localStorage.setItem('bm-res',JSON.stringify(RES))}catch(e){}}
function favStore(){try{localStorage.setItem('bm-fav',JSON.stringify(FAV))}catch(e){}favBadge()}
function favSave(){favStore();sync()}
const resNow=()=>({d:Date.now(),m:MODE,z:zone,q:Q.map(q=>QB.indexOf(q)),a:ans,t:CURT});
const resSame=r=>r.m===MODE&&r.z===zone&&JSON.stringify(r.a)===JSON.stringify(ans)&&r.q.every((k,n)=>QB[k]===Q[n]);
const later=()=>BMAuth.user()&&!BMAuth.verified()?' · valide ton e-mail pour le retrouver partout':'';
function addRes(r){if(!RES.some(x=>x.m===r.m&&x.z===r.z&&JSON.stringify(x.a)===JSON.stringify(r.a))){RES=[r,...RES].slice(0,10);BMStat.garde()}resStore();sync();toast('Résultat enregistré ✓'+later())}
/* sans compte, on garde l'action en attente et on ouvre l'inscription */
function needAcct(p){PEND=p;BMAuth.warm();acctMode='up';acctOpen()}
function runPend(){const p=PEND;PEND=null;if(!p)return;if(p.fav){if(!isFav(p.fav))FAV.unshift(p.fav);favSave();markFav(p.fav,true);toast('Ajoutée à tes favoris ♥'+later())}else{addRes(p.res);paintKeep()}}
const keepHTML=()=>!BMAuth.enabled()?'':RES.some(resSame)&&BMAuth.known()?`<div><b>Résultat enregistré ✓</b><small>Tu le retrouves dans ton espace.</small></div><button class="btn" data-keep="open">Mon espace</button>`:`<div><b>Garde ton résultat</b><small>${BMAuth.known()?'Enregistre-le dans ton espace.':'Crée ton compte gratuit pour le retrouver partout, avec tes écoles favorites.'}</small></div><button class="btn go" data-keep="save">Enregistrer</button>`;
function paintKeep(){const k=document.getElementById('keep');if(k)k.innerHTML=keepHTML()}
function openRes(r){const qs=r.q.map(k=>QB[k]);if(!qs.length||qs.some((q,n)=>!q||(r.a[n]!==null&&(!Array.isArray(r.a[n])||r.a[n].some(x=>!q.o[x]))))){toast('Les questions ont changé depuis : refais le test');return}
  if(started()&&!finished()&&!confirm('Tu as un test en cours. Le remplacer par ce résultat ?'))return;
  MODE=r.m;Q=qs;ans=r.a;zone=typeof r.z==='string'?r.z:'';i=Q.length-1;save();dlg.close();dataFor(MODE);result()}
function markFav(k,on){document.querySelectorAll(`[data-fav="${CSS.escape(k)}"]`).forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡'})}
function toggleFav(k){const i=FAV.indexOf(k);if(i<0){FAV.unshift(k);toast('Ajoutée à tes favoris ♥'+later())}else{FAV.splice(i,1);toast('Retirée de tes favoris')}favSave();return i<0}
const heart=(k,cls='fv')=>`<button class="${cls}${isFav(k)?' on':''}" data-fav="${esc(k)}" aria-pressed="${isFav(k)}" aria-label="${isFav(k)?'Retirer des':'Ajouter aux'} favoris">${isFav(k)?'♥':'♡'}</button>`;
/* un clic sur un cœur ou sur un nom d'école, n'importe où dans la page */
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-fav]');if(f){e.preventDefault();e.stopPropagation();const fk=f.dataset.fav;
    if(BMAuth.enabled()&&!BMAuth.known()&&!isFav(fk)){needAcct({fav:fk});return}
    markFav(fk,toggleFav(fk));
    if(dlg.open&&dlg.dataset.v==='acct')acctOpen();if(screen==='er'&&ER&&document.querySelector('.ermap')){const t=document.querySelector('.ertabs button[data-t=f] small'),n=FAV.filter(x=>x.startsWith('er:')).length;if(erTab==='f'||!t||!n)erResult(1);else t.textContent=n}return}
  const kp=e.target.closest('[data-keep]');if(kp){if(kp.dataset.keep==='open'){BMAuth.warm();acctOpen()}else if(BMAuth.known()){addRes(resNow());paintKeep()}else needAcct({res:resNow()});return}
  if(e.target.closest('[data-priv]')){privacy();return}
  const o=e.target.closest('[data-fiche]');if(o){e.preventDefault();fiche(o.dataset.fiche)}
},true);

/* fenêtre (feuille sur mobile) */
const dlg=document.createElement('dialog');dlg.className='sheet';document.body.append(dlg);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{if(!dlg.open)PEND=null});
function sheet(v,html,bind){dlg.dataset.v=v;dlg.innerHTML=`<div class="sheet-h"><button class="sheet-x" aria-label="Fermer">×</button></div>${html}`;dlg.querySelector('.sheet-x').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;bind&&bind(dlg)}

/* fiches écoles */
function geRow(nm){return ECO.find(e=>e[0]===nm)}
function favLabel(k){if(k.startsWith('ge:')){const e=geRow(k.slice(3));return e?{n:e[0],d:[e[1]?'SIGEM '+ord(e[1]):'',e[5].map(c=>c[0]).join(', ')].filter(Boolean).join(' · '),t:'Grande école'}:null}
  const [n,cc]=k.slice(3).split('|');return {n,d:ER?pays(cc):cc,t:'Erasmus'}}
function erRanks(r){
  if(!ER.rt){ER.rt=new Map();ER.dt=ER.D.map(()=>new Map());for(const [s,x,d,l,n] of ERM){ER.rt.set(x,(ER.rt.get(x)||0)+n);if(d>=0)ER.dt[d].set(x,(ER.dt[d].get(x)||0)+n)}}
  const n=ER.rt.get(r)||0,rk=m=>{const v=m.get(r)||0;let k=1;for(const w of m.values())if(w>v)k++;return [k,m.size,v]};
  const cc=ER.R[r][2],inC=new Map([...ER.rt].filter(([x])=>ER.R[x][2]===cc));
  const doms=ER.dt.map((m,d)=>[d,...rk(m)]).filter(x=>x[3]>0).sort((a,b)=>a[1]-b[1]).slice(0,4);
  const snd=new Map(),lv=new Map();for(const [s,x,d,l,m] of ERM)if(x===r){snd.set(s,(snd.get(s)||0)+m);lv.set(l,(lv.get(l)||0)+m)}
  return {n,all:rk(ER.rt),ctry:rk(inC),doms,snd:[...snd].sort((a,b)=>b[1]-a[1]).filter(([s])=>ER.S[s][0]).slice(0,6),lv:[...lv].sort((a,b)=>b[1]-a[1])}}
function fiche(k){
  if(k.startsWith('er:')&&!ER){loadER().then(()=>ER&&fiche(k));return}
  const g=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
  if(k.startsWith('ge:')){const e=geRow(k.slice(3));if(!e)return;
    sheet('fiche',`<p class="eyebrow">Grande école · commerce et management</p><div class="fh"><h2>${esc(e[0])}</h2>${heart(k,'fv big')}</div><p class="fs">${e[5].map(c=>esc(c[0])).join(' · ')}</p>
    <div class="fk">${[[e[1],'SIGEM 2026','en France, d\'après les choix des élèves de prépa'],[e[2],'Financial Times Finance 2026','dans le monde, masters en finance'],[e[3],'Financial Times Management 2026','dans le monde, programmes grande école']].map(([v,t,s])=>`<div class="${v?'':'na'}"><b>${v?ord(v):'—'}</b><span>${t}</span><small>${v?s:'non classée'}</small></div>`).join('')}</div>
    <h3 class="fh3">Comment y entrer</h3><p class="fs">${esc(e[4])}</p>
    <div class="fl2"><a class="btn" href="${g(e[0]+' programme grande école site officiel')}" target="_blank" rel="noopener">Site de l'école ↗</a><a class="btn" href="${g(e[0]+' admission parallèle concours')}" target="_blank" rel="noopener">Concours et admissions ↗</a></div>
    <p class="src">Sources : ${esc(ECO_SRC.sigem)}, ${esc(ECO_SRC.mif)}, ${esc(ECO_SRC.mim)}.</p>`);return}
  const r=ER.key.get(k.slice(3));if(r===undefined){toast('École introuvable dans les données');return}
  const [nm,city,cc,web]=ER.R[r],R=erRanks(r),LVN={3:'Lycée pro, CFA',5:'BTS',6:'Licence, BUT, bachelor',7:'Master, grande école',8:'Doctorat',0:'Autre'};
  sheet('fiche',`<p class="eyebrow">Erasmus · ${esc(pays(cc))}</p><div class="fh"><h2>${esc(nm)}</h2>${heart(k,'fv big')}</div><p class="fs">${esc(city)} · ${esc(pays(cc))}</p>
    <div class="fk"><div><b>${ord(R.all[0])}</b><span>destination des Français</span><small>sur ${R.all[1].toLocaleString('fr-FR')} écoles dans le monde</small></div><div><b>${ord(R.ctry[0])}</b><span>en ${esc(pays(cc))}</span><small>sur ${R.ctry[1]} écoles du pays</small></div><div><b>${R.n.toLocaleString('fr-FR')}</b><span>étudiants français</span><small>partis en 2022-2024</small></div></div>
    ${R.doms.length?`<h3 class="fh3">Son classement par domaine</h3><ul class="fr">${R.doms.map(([d,k2,t,v])=>`<li><span>${ERDI[d]} ${esc(ER.D[d])}</span><b>${ord(k2)}</b><small>sur ${t} · ${v} étudiant${v>1?'s':''}</small></li>`).join('')}</ul>`:''}
    ${R.lv.length?`<h3 class="fh3">Qui y part</h3><div class="flv">${R.lv.filter(([l,v])=>v/R.n>=.03).map(([l,v])=>`<span style="flex:${v}" title="${esc(LVN[l]||'')}">${esc(LVN[l]||'')} <b>${Math.round(v/R.n*100)} %</b></span>`).join('')}</div>`:''}
    ${R.snd.length?`<h3 class="fh3">Les établissements français qui y envoient le plus</h3><ol class="fsnd">${R.snd.map(([s,v])=>`<li><span>${esc(ER.S[s][0])}<small> · ${esc(ER.S[s][1])}</small></span><b>${v}</b></li>`).join('')}</ol>`:''}
    <h3 class="fh3">Les classements mondiaux</h3><div class="fl2"><a class="btn" href="${g(nm+' QS World University Rankings')}" target="_blank" rel="noopener">QS ↗</a><a class="btn" href="${g(nm+' Times Higher Education World University Rankings')}" target="_blank" rel="noopener">Times Higher Education ↗</a><a class="btn" href="${g(nm+' ShanghaiRanking ARWU')}" target="_blank" rel="noopener">Shanghai ↗</a></div>
    <div class="fl2">${web?`<a class="cta" href="${esc(web)}" target="_blank" rel="noopener">Site officiel ↗</a>`:`<a class="cta" href="${g(nm+' '+city)}" target="_blank" rel="noopener">Trouver le site ↗</a>`}</div>
    <p class="src">Classement Erasmus calculé à partir des données officielles Erasmus+ 2022-2024 (Commission européenne, CC BY 4.0) : nombre d'étudiants partis de France pour leurs études. Les classements mondiaux s'ouvrent sur leurs sites.</p>`)}

/* compte */
let acctMode='in';
function privacy(){const from=dlg.open&&dlg.dataset.v==='acct';sheet('priv',`<p class="eyebrow">Confidentialité</p><h2>Tes données, en clair</h2>
  <h3 class="fh3">Sans compte</h3><p class="fs">Tes réponses, tes résultats et tes réglages restent sur ton appareil. Pas de publicité, pas de cookie de suivi. Comme pour tout site, l'hébergeur (GitHub) voit l'adresse IP des visiteurs pour faire fonctionner et protéger le service.</p>
  <h3 class="fh3">Les statistiques du site</h3><p class="fs">On compte les visites, les tests commencés et terminés, les partages et les résultats gardés, pour savoir si le site est utile. On note aussi si la visite vient d'un téléphone, et si elle arrive d'un moteur de recherche, d'un réseau social ou d'un lien direct. Ce sont de simples totaux par jour, enregistrés chez Google Firebase : ni ton nom, ni tes réponses, ni ta ville, ni numéro d'identification. Google voit l'adresse IP le temps de l'envoi, mais elle n'est pas gardée dans nos totaux. Ton appareil retient seulement la date de ton dernier passage et le test en cours, 13 mois au maximum, pour ne pas te compter deux fois.</p>
  <label class="chk"><input type="checkbox" id="statnon"${BMStat.refus()?' checked':''}> <span>Ne pas me compter dans les statistiques</span></label>
  <h3 class="fh3">Avec un compte</h3><p class="fs">Nous enregistrons ton adresse e-mail, tes écoles favorites et les résultats que tu choisis de garder (avec tes réponses au test). Ça sert uniquement à faire marcher le compte que tu as demandé : c'est la base légale « contrat » du RGPD. L'e-mail et le mot de passe sont obligatoires pour avoir un compte, mais le compte, lui, est facultatif.</p>
  <h3 class="fh3">Si tu es mineur</h3><p class="fs">Le compte est réservé aux 15 ans et plus. Avant 15 ans, fais le test sans compte, ou demande à un parent de créer le compte avec son adresse. Un parent peut demander à tout moment la suppression du compte de son enfant, en écrivant à <a href="mailto:kelvoie75@outlook.fr">kelvoie75@outlook.fr</a>.</p>
  <h3 class="fh3">Qui peut les voir</h3><p class="fs">Toi et le créateur du site, qui est prévenu par e-mail de chaque inscription et reçoit ton adresse. Google Firebase les stocke pour nous. Elles ne sont ni vendues, ni publiées, ni utilisées pour de la publicité ou pour prendre une décision sur toi. Personne ne peut lire ton mot de passe, pas même le créateur du site.</p>
  <h3 class="fh3">Où et combien de temps</h3><p class="fs">Chez Google, qui peut les traiter aux États-Unis (Google adhère au cadre de protection des données entre l'Union européenne et les États-Unis). Nous les gardons tant que ton compte existe. Un compte sans connexion pendant 2 ans est supprimé.</p>
  <h3 class="fh3">Tes droits</h3><p class="fs">Tu peux voir, corriger, récupérer ou faire effacer tes données, et t'opposer à leur utilisation. Dans « Mon espace », tu peux supprimer ton compte toi-même, tout de suite. Pour le reste, par exemple effacer le message d'alerte, écris à <a href="mailto:kelvoie75@outlook.fr">kelvoie75@outlook.fr</a> : réponse sous un mois maximum. Tu peux aussi porter plainte auprès de la <a href="https://www.cnil.fr/fr/plaintes" target="_blank" rel="noopener">CNIL</a>.</p>
  <h3 class="fh3">Mentions légales</h3><p class="fs">Kelvoie est un site personnel, gratuit et non professionnel, édité par Kelvoie (contact : <a href="mailto:kelvoie75@outlook.fr">kelvoie75@outlook.fr</a>). Son créateur a choisi de rester anonyme, comme la loi le permet à un particulier. Hébergeur : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, <a href="https://support.github.com" target="_blank" rel="noopener">support.github.com</a>. Les résultats du test sont des idées pour t'aider à réfléchir, pas un avis officiel d'orientation.</p>${from?`<div class="fl2"><button class="btn" id="pback">${I.left} Retour</button></div>`:''}`,d=>{const b=d.querySelector('#pback');if(b)b.onclick=acctOpen;d.querySelector('#statnon').onchange=e=>BMStat.refuser(e.target.checked)})}
function acctOpen(){
  if(!ER&&FAV.some(k=>k.startsWith('er:')))loadER().then(()=>{if(ER&&dlg.open&&dlg.dataset.v==='acct')acctOpen()});
  const u=BMAuth.user(),on=BMAuth.enabled();
  const favs=FAV.map(k=>[k,favLabel(k)]).filter(x=>x[1]);
  const list=favs.length?`<ul class="favl">${favs.map(([k,l])=>`<li><button class="favi" data-fiche="${esc(k)}"><em>${l.t}</em><b>${esc(l.n)}</b><small>${esc(l.d)}</small></button>${heart(k)}</li>`).join('')}</ul>`:`<p class="empty">Aucune école pour l'instant. Touche le ♡ sur une école (onglet Erasmus ou Programme Grande École) pour la garder ici.</p>`;
  const form=!on?`<div class="note" style="margin-top:0">Les comptes arrivent bientôt. En attendant, tes favoris sont gardés sur cet appareil.</div>`:u?`<div class="who"><span class="av">${esc((u.email||'?')[0].toUpperCase())}</span><div><b>${esc(u.email||'')}</b><small>${u.emailVerified?'Adresse vérifiée · tout est synchronisé':'Adresse pas encore vérifiée'}</small></div></div>
    ${u.emailVerified?'':`<div class="note">Clique sur le lien reçu par e-mail (regarde aussi les spams). C'est obligatoire pour retrouver tes favoris et tes résultats partout : ça empêche les faux comptes.<div class="fl2"><button class="cta" id="aok">J'ai validé mon adresse</button><button class="btn" id="arsd">Renvoyer l'e-mail</button></div></div>`}
    <div class="fl2"><button class="btn" id="aout">Se déconnecter</button><button class="btn danger" id="adel">Supprimer mon compte</button></div>`
    :`<div class="seg aseg"><button data-m="in" class="${acctMode==='in'?'on':''}">Se connecter</button><button data-m="up" class="${acctMode==='up'?'on':''}">Créer un compte</button></div>
    <form id="aform" class="aform" novalidate>
      <label>E-mail<input name="em" type="email" autocomplete="email" required></label>
      <label>Mot de passe<span class="pw"><input name="pw" type="password" autocomplete="${acctMode==='up'?'new-password':'current-password'}" minlength="${acctMode==='up'?10:1}" maxlength="128" required><button type="button" class="eye" aria-label="Afficher le mot de passe">👁</button></span></label>
      ${acctMode==='up'?`<label>Confirme le mot de passe<input name="pw2" type="password" autocomplete="new-password" required></label><label class="chk"><input name="ok" type="checkbox" required> <span>J'ai 15 ans ou plus, et j'ai compris que mon e-mail, mes favoris et mes résultats sont enregistrés pour mon compte. Le créateur du site voit mon adresse ; elle n'est jamais revendue.</span></label><p class="fs">Tu peux supprimer ton compte et tes données à tout moment dans « Mon espace ».</p><p class="fs">Moins de 15 ans ? Tout le test marche sans compte. Pour garder tes résultats en ligne, demande à un parent de créer le compte avec son adresse à lui.</p><button type="button" class="lnk" data-priv>Confidentialité</button>`:''}
      <p class="err" id="aerr" role="alert"></p>
      <button class="cta" type="submit">${acctMode==='up'?'Créer mon compte':'Me connecter'}</button>
      ${acctMode==='in'?'<button type="button" class="lnk" id="aforgot">Mot de passe oublié ?</button>':''}
    </form>`;
  sheet('acct',`<p class="eyebrow">Mon espace</p><h2>${u?'Tes écoles et tes résultats':PEND&&PEND.res?'Enregistre ton résultat':PEND?'Garde cette école en favori':'Garde tout au même endroit'}</h2><p class="fs">${u?'Retrouve-les sur ton téléphone comme sur ton ordinateur.':'Un compte gratuit pour retrouver tes résultats et tes écoles sur tous tes appareils. Ton mot de passe est géré par Google Firebase : nous ne le voyons jamais.'}</p>
    ${form}${RES.length?`<h3 class="fh3">Mes résultats <small>${RES.length}</small></h3><ul class="favl">${RES.map((r,n)=>`<li><button class="favi" data-res="${n}"><em>${esc(TILES[r.m][0])}</em><b>${esc(r.t)}</b><small>${new Date(r.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}${r.z?' · '+esc(r.z):''}</small></button><button class="fv" data-resdel="${n}" aria-label="Supprimer ce résultat">×</button></li>`).join('')}</ul>`:''}
    <h3 class="fh3">Mes favoris <small>${favs.length}</small></h3>${list}`,d=>{
    d.querySelectorAll('.aseg button').forEach(b=>b.onclick=()=>{acctMode=b.dataset.m;acctOpen()});
    d.querySelectorAll('[data-res]').forEach(b=>b.onclick=()=>openRes(RES[+b.dataset.res]));
    d.querySelectorAll('[data-resdel]').forEach(b=>b.onclick=()=>{RES.splice(+b.dataset.resdel,1);resStore();sync();paintKeep();acctOpen()});
    const f=d.querySelector('#aform'),err=d.querySelector('#aerr');
    if(f){d.querySelector('.eye').onclick=()=>{const i=f.pw;i.type=i.type==='password'?'text':'password'};
      f.onsubmit=async e=>{e.preventDefault();err.textContent='';const em=f.em.value.trim(),pw=f.pw.value;
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){err.textContent='Entre une adresse e-mail valide.';return}
        if(acctMode==='up'){if(pw.length<10||!/[a-zA-Z]/.test(pw)||!/\d/.test(pw)){err.textContent='Mot de passe trop faible : 10 caractères minimum, avec des lettres et des chiffres.';return}if(pw.toLowerCase().includes(em.split('@')[0].toLowerCase())){err.textContent='Ton mot de passe ne doit pas contenir ton adresse e-mail.';return}if(pw!==f.pw2.value){err.textContent='Les deux mots de passe ne sont pas identiques.';return}if(!f.ok.checked){err.textContent='Le compte est réservé aux 15 ans et plus : coche la case pour continuer. Avant 15 ans, fais le test sans compte.';return}}
        const btn=f.querySelector('.cta');btn.disabled=true;btn.textContent='Un instant…';
        try{if(acctMode==='up'){await BMAuth.signUp(em,pw);toast('Compte créé ✓ Valide ton adresse avec le lien reçu par e-mail')}else{await BMAuth.signIn(em,pw);toast('Connecté ✓')}}
        catch(x){err.textContent=BMAuth.msg(x);btn.disabled=false;btn.textContent=acctMode==='up'?'Créer mon compte':'Me connecter'}};
      const fg=d.querySelector('#aforgot');if(fg)fg.onclick=async()=>{const em=f.em.value.trim();if(!em){err.textContent='Écris d\'abord ton e-mail ci-dessus.';return}try{await BMAuth.reset(em);err.textContent='';toast('E-mail de réinitialisation envoyé (regarde aussi les spams)')}catch(x){err.textContent=BMAuth.msg(x)}}}
    const ok=d.querySelector('#aok');if(ok)ok.onclick=async()=>{try{const v=await BMAuth.refresh();toast(v?'Adresse vérifiée ✓ Tout est synchronisé':'Pas encore validée : clique sur le lien de l\'e-mail')}catch(x){toast(BMAuth.msg(x))}};
    const rs=d.querySelector('#arsd');if(rs)rs.onclick=async()=>{try{await BMAuth.resend();toast('E-mail renvoyé')}catch(x){toast(BMAuth.msg(x))}};
    const out=d.querySelector('#aout');if(out)out.onclick=async()=>{await BMAuth.signOut();FAV=[];RES=[];resStore();favSave();paintKeep();toast('Déconnecté');acctOpen()};
    const del=d.querySelector('#adel');if(del)del.onclick=()=>{sheet('acct',`<p class="eyebrow">Supprimer mon compte</p><h2>Tu es sûr ?</h2><p class="fs">Ton compte et tes favoris en ligne seront effacés définitivement. Cette action est irréversible.</p>
      <form id="dform" class="aform"><label>Ton mot de passe, pour confirmer<input name="pw" type="password" autocomplete="current-password" required></label><p class="err" id="derr" role="alert"></p><div class="fl2"><button type="button" class="btn" id="dno">Annuler</button><button class="btn danger" type="submit">Supprimer définitivement</button></div></form>`,d2=>{
        d2.querySelector('#dno').onclick=acctOpen;const df=d2.querySelector('#dform');df.onsubmit=async e=>{e.preventDefault();try{await BMAuth.remove(df.pw.value);FAV=[];RES=[];resStore();favSave();paintKeep();toast('Compte supprimé');acctOpen()}catch(x){d2.querySelector('#derr').textContent=BMAuth.msg(x)}}})};
  });
}
document.getElementById('acct').onclick=()=>{BMAuth.warm();acctOpen()};
BMAuth.onChange(async u=>{
  const ui=()=>{paintKeep();if(dlg.open&&dlg.dataset.v==='acct')acctOpen()};
  document.getElementById('acct').classList.toggle('in',!!u);
  if(!u)LOADED='';
  if(!u||!u.emailVerified){if(u)runPend();ui();return}
  const p=PEND;PEND=null;ui();
  try{const r=await BMAuth.load(),far=r.res.filter(okRes);if(BMAuth.user()!==u)return;LOADED=u.uid;
    FAV=[...new Set([...FAV,...r.fav])].filter(k=>typeof k==='string'&&/^(er|ge):.{1,300}$/.test(k)).slice(0,400);
    const ds=new Set(RES.map(x=>x.d));RES=[...RES,...far.filter(x=>!ds.has(x.d))].sort((a,b)=>b.d-a.d).slice(0,10);
    favStore();resStore();FAV.forEach(k=>markFav(k,true));
    if(!p&&(FAV.length!==r.fav.length||RES.length!==far.length||RES.some((x,n)=>x.d!==far[n].d)))sync();
  }catch(e){toast(BMAuth.msg(e))}
  if(p){PEND=p;runPend()}ui()});
BMAuth.start();favBadge();

/* ---------- questions ---------- */
const nSel=s=>s.length?`${s.length} choisie${s.length>1?'s':''}`:'Touche les cartes';
const pics=q=>{const p=typeof PICTO!=='undefined'&&PICTO[q.q];if(!p)return null;const a=p.split(' ');return a.length===q.o.length?a:null};
function ask(){
  screen='ask';const q=Q[i],sel=ans[i]||[],mx=q.max||(/trois maximum/.test(q.h||'')?3:0),P=pics(q);
  const sections=[...new Set(Q.map(x=>x.s))],fill=s=>{const n=Q.filter(x=>x.s===s).length,d=Q.slice(0,i).filter(x=>x.s===s).length+(q.s===s?1:0);return Math.round(d/n*100)};
  const help=esc(q.h&&!/^Choisis-en (autant|trois)/.test(q.h)?q.h:'');
  render(`<section class="erw ask"><div class="erw-top"><button class="iconbtn" id="prev" aria-label="${i?'Question précédente':'Retour à l\'accueil'}">${I.left}</button><div class="erdots" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${i+1}" aria-label="Avancement">${sections.map(s=>`<i><u style="width:${fill(s)}%"></u></i>`).join('')}</div><span class="erw-k">${i+1} / ${Q.length}</span></div>
  <p class="eyebrow">${esc(q.s)}</p><h2 class="erw-q">${esc(q.q)}</h2>
  <p class="qh">${q.multi?`<span class="multi">${I.check}${mx?`Jusqu'à ${mx} réponses`:'Plusieurs réponses possibles'}</span> `:''}${help}</p>
  <div class="opts ${P?'pic':'duo'}" role="${q.multi?'group':'radiogroup'}" aria-label="${esc(q.q)}">${q.o.map((o,k)=>`<button class="opt${sel.includes(k)?' sel':''}" role="${q.multi?'checkbox':'radio'}" aria-checked="${sel.includes(k)}" data-k="${k}" style="--k:${k}"><b${P?' class="em" aria-hidden="true"':''}>${P?P[k]:"ABCDEFGHIJKLMNOPQRSTU"[k]}</b><span>${esc(o[0])}</span><i class="tick">${I.check}</i></button>`).join('')}</div></section>
  <div class="qnav"><span class="${P?'':'kbd'}">${P?`<span class="qn">${nSel(sel)}</span>`:`Astuce : tape <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd>…${q.multi?' puis <kbd>Entrée</kbd>':''}`}</span><button class="btn go" id="next"${sel.length?'':' disabled'}>${i===Q.length-1?'Voir mon résultat':'Suivant'} ${I.right}</button></div>`,()=>{
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>choose(+b.dataset.k));
    document.getElementById('prev').onclick=back;
    document.getElementById('next').onclick=()=>{if((ans[i]||[]).length)fwd()};
  });
}
/* réponses « aucune » : elles décochent les autres */
const NONE=/^(Aucun|Rien|Ce n'est pas|Je n'ai pas|Je ne |Je lis peu|Je suis au collège|Peu importe|Pas grand-chose|Je préfère laisser)/;
let lock=false,vuA=0; /* vuA : moment où la question s'affiche, pour ignorer un double appui */
function choose(k){
  const q=Q[i];if(lock||k>=q.o.length||performance.now()-vuA<150)return;
  if(q.multi){
    let s=[...(ans[i]||[])];const mx=q.max||(/trois maximum/.test(q.h||'')?3:0);
    const none=q.o[k][0].match(NONE);
    if(s.includes(k))s=s.filter(x=>x!==k);else{if(none)s=[];else s=s.filter(x=>!q.o[x][0].match(NONE));if(mx&&s.length>=mx){toast(`${mx} réponses maximum`);return}s.push(k)}
    ans[i]=s.length?s:null;save();
    app.querySelectorAll('.opt').forEach(b=>{const on=s.includes(+b.dataset.k);b.classList.toggle('sel',on);b.setAttribute('aria-checked',on)});
    document.getElementById('next').disabled=!s.length;const n=app.querySelector('.qn');if(n)n.textContent=nSel(s);return;
  }
  lock=true;ans[i]=[k];save();app.querySelectorAll('.opt').forEach(b=>{const s=+b.dataset.k===k;b.classList.toggle('sel',s);b.setAttribute('aria-checked',s)});setTimeout(()=>{lock=false;fwd()},90)}
function fwd(){if(i<Q.length-1){i++;save();ask();vuA=performance.now()}else{BMStat.fin(MODE);result()}}
function back(){if(i){i--;save();ask()}else intro()}
addEventListener('keydown',e=>{if(screen!=='ask'||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;const k='abcdefghijklmnopqrstu'.indexOf(e.key.toLowerCase());if(e.key.length===1&&k>=0&&k<Q[i].o.length){e.preventDefault();choose(k)}else if(e.key==='Backspace'||e.key==='ArrowLeft'){e.preventDefault();back()}else if((e.key==='Enter'||e.key==='ArrowRight')&&(ans[i]||[]).length){e.preventDefault();fwd()}});

/* ---------- calcul ---------- */
function compute(){
  // Plusieurs réponses : chaque réponse compte, divisée par √(nombre de réponses) pour ne pas avantager ceux qui cochent tout.
  const pts={};Q.forEach((q,k)=>{const s=ans[k]||[];const f=1/Math.sqrt(Math.max(1,s.length));for(const a of s){const o=q.o[a][1];for(const x in o)pts[x]=(pts[x]||0)+o[x]*f}});
  const tv=T.map(t=>Math.max(0,pts[t[0]]||0)),tmax=Math.max(1,...tv),tn=tv.map(v=>v/tmax);
  const L=MODE==='m'?3:Math.min(3,Math.max(1,Math.round(pts.L||2))),ALT=pts.ALT||0;PREPAP=pts.PREPA||0;const maxSec={};for(const k in S){maxSec[k]=Math.max(6,Q.reduce((s,q)=>s+Math.max(0,...q.o.map(o=>o[1][k]||0)),0))}
  const cos=m=>{let d=0,a=0,b=0;m.forEach((v,k)=>{d+=v*tn[k];a+=v*v;b+=tn[k]*tn[k]});return a&&b?d/Math.sqrt(a*b):0};
  const jobs=LIST().map(j=>({j,s:Math.max(0,Math.min(1,cos(j[2])-Math.abs(L-j[3])*.12))}));
  const sec=Object.keys(S).filter(k=>jobs.some(x=>x.j[1]===k)).map(k=>{const l=jobs.filter(x=>x.j[1]===k).sort((a,b)=>b.s-a.s);return{k,score:Math.max(0,pts[k]||0)/maxSec[k]*.7+(l[0]?l[0].s:0)*.3,list:l}}).sort((a,b)=>b.score-a.score);
  return{tn,sec,ALT};
}
function radar(tn){
  const c=130,R=88,pt=(k,r)=>{const a=(-90+k*72)*Math.PI/180;return[c+r*Math.cos(a),c+r*Math.sin(a)]};
  const poly=r=>T.map((_,k)=>pt(k,r).map(v=>v.toFixed(1)).join(',')).join(' ');
  const me=T.map((_,k)=>pt(k,R*Math.max(.06,tn[k])).map(v=>v.toFixed(1)).join(',')).join(' ');
  return `<svg class="radar" viewBox="0 0 260 260" role="img" aria-label="Ton profil : ${T.map((t,k)=>t[1]+' '+Math.round(tn[k]*100)).join(', ')}"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a2f"/><stop offset=".5" stop-color="#ff3d7f"/><stop offset="1" stop-color="#7c5cff"/></linearGradient></defs>
  ${[1,.66,.33].map(f=>`<polygon points="${poly(R*f)}" fill="none" stroke="currentColor" stroke-opacity=".12"/>`).join('')}
  ${T.map((_,k)=>{const [x,y]=pt(k,R);return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="currentColor" stroke-opacity=".12"/>`}).join('')}
  <polygon points="${me}" fill="url(#rg)" fill-opacity=".28" stroke="url(#rg)" stroke-width="2.5" stroke-linejoin="round"/>
  ${T.map((t,k)=>{const [x,y]=pt(k,R+22);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${t[1]}</text>`}).join('')}</svg>`;
}

/* ---------- résultats ---------- */
let JOBS=[],GP=null,ALTP=0,PREPAP=0,goPane=()=>{},offerFor=()=>{};
const pct=s=>Math.round(40+s*59);
const ring=s=>`<div class="ring" style="--p:${pct(s)}" title="Correspondance avec ton profil"><span>${pct(s)}%</span></div>`;
/* bandeau du haut : boussole, secteur, trois chiffres */
function resHero(eyebrow,title,desc,ang,stats){CURT=title;return `<section class="stage rhero"><div class="stage-bg">${DIAL}</div><div class="rh"><div><p class="eyebrow">${eyebrow}</p><h2>${esc(title)}</h2><p>${esc(desc)}</p></div>
    <svg class="cmp" viewBox="0 0 170 170" aria-hidden="true"><defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a2f"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient></defs><circle cx="85" cy="85" r="78"/>${[0,1,2,3,4,5,6,7].map(k=>`<line x1="85" y1="12" x2="85" y2="${k%2?18:26}" transform="rotate(${k*45} 85 85)"/>`).join('')}<g class="needle" style="--a:${ang}deg"><path d="M85 22 L97 85 L73 85Z" fill="url(#ng)"/><path d="M85 148 L97 85 L73 85Z" fill="#fff" opacity=".85"/></g><circle cx="85" cy="85" r="6" class="c"/></svg></div>
    <div class="erstats">${stats.map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></section>${BMAuth.enabled()?`<section class="card keep" id="keep">${keepHTML()}</section>`:''}`}
/* onglets en bas de l'écran, comme dans une application */
const PANES={jobs:['Métiers',I.bag],sal:['Salaires',I.chart],eco:['Écoles',I.cap],of:['Stages',I.search],moi:['Profil','<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>']};
const pane=(k,html)=>`<section class="pane" id="p-${k}" data-p="${k}" role="tabpanel" aria-labelledby="t-${k}"${k==='jobs'?'':' hidden'}>${html}</section>`;
const dock=ks=>`<nav class="dock" role="tablist" aria-label="Ton résultat">${ks.map(k=>`<button role="tab" id="t-${k}" data-p="${k}" aria-controls="p-${k}" aria-selected="${k==='jobs'}">${PANES[k][1]}<span>${PANES[k][0]}</span></button>`).join('')}</nav>`;
function dockInit(){
  goPane=p=>{app.querySelectorAll('.pane').forEach(x=>x.hidden=x.dataset.p!==p);app.querySelectorAll('.dock button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===p));
    const y=document.getElementById('p-'+p).getBoundingClientRect().top+scrollY-76;if(scrollY>y)scrollTo({top:y,behavior:'instant'});else if(y-scrollY>innerHeight*.3)scrollTo({top:y,behavior:calm.matches?'instant':'smooth'})};
  app.querySelectorAll('.dock button').forEach(b=>b.onclick=()=>goPane(b.dataset.p));
}
const ENDBTN=`<div class="actions"><button class="cta" id="share">${I.share} Partager le test</button><button class="btn" id="review">${I.left} Revoir mes réponses</button><button class="btn" id="again">${I.redo} Recommencer</button></div>`;
function endInit(what){
  document.getElementById('again').onclick=()=>cityStep(MODE);
  document.getElementById('review').onclick=()=>{i=0;ask()};
  document.getElementById('share').onclick=async()=>{const url=location.origin+location.pathname,text=`J'ai fait le test Kelvoie : ${what}. Gratuit, 10 minutes :`;try{if(navigator.share){await navigator.share({title:'Kelvoie',text,url});BMStat.partage();return}await navigator.clipboard.writeText(text+' '+url);BMStat.partage();toast('Lien copié, colle-le à tes amis !')}catch(e){}};
}
/* toute la carte métier est cliquable */
function cardsInit(box,open){box.querySelectorAll('.job').forEach(c=>c.onclick=()=>open(+c.dataset.j))}
const offLabel=()=>MODE==='st'?'Trouver un stage':'Stages et alternances';
function result(){
  screen='result';
  if(!hasData()||!CM){render(`<div class="loading"><div class="spin"></div>Chargement des formations de toute la France…</div>`);Promise.all([dataFor(MODE),ready]).then(()=>hasData()&&CM?result():render('<p class="note">Impossible de charger les formations. Vérifie ta connexion et recharge la page.</p>'));return}
  if(MODE==='ge')return resultGE();
  const {tn,sec,ALT}=compute(),best=sec[0],g=geo(zone);GP=g||{n:"Paris",d:"75",la:48.857,lo:2.352};ALTP=ALT;JOBS=[];
  const ang=tn.indexOf(1)*72,top=sec[0].score||1,tops=sec.slice(0,5);let cur=0;
  const card=(x,k)=>{const id=JOBS.push(x)-1,j=x.j;return `<article class="card job" data-j="${id}" style="--k:${k}"><div class="jh"><div>${k?'':`<span class="first">${cur?'Le plus proche de toi ici':'Ton meilleur match'}</span>`}<h4><button class="ers-name">${esc(j[0])}</button></h4><p class="d">${esc(j[5])}</p></div>${ring(x.s)}</div>
    <div class="tags"><span class="tag">${LV[j[3]]}</span><span class="tag ${IA[j[4]][1]}"><i></i>${IA[j[4]][0]}</span></div>
    <div class="job-ft"><span>${MODE==='m'?'Voir les masters':'Voir les écoles'} ${I.right}</span></div></article>`};
  render(`${resHero(`${TILES[MODE][0]} · ton secteur`,S[best.k],SD[best.k],ang,[[pct(best.list[0].s)+' %','avec '+best.list[0].j[0]],[T[tn.indexOf(1)][1],'ton point fort'],[GP.n,g?'50 km autour':'ville par défaut']])}
  ${g?'':`<p class="note">${zone?'Ville non reconnue':'Pas de ville choisie'} : on te montre les formations autour de Paris.</p>`}
  ${pane('jobs',`<div class="sect-t"><h3>Tes métiers</h3><span>touche une carte pour voir les ${MODE==='m'?'masters':'écoles'}</span></div><div class="ercs" id="secs"></div><div class="jobs" id="jl"></div>`)}
  ${pane('of',`${MODE==='st'?`<div class="note"><strong>Stage de seconde (juin)</strong> : choisis un métier et cherche une entreprise sur la plateforme officielle <a href="https://1eleve1stage.education.gouv.fr" target="_blank" rel="noopener">1eleve1stage.education.gouv.fr</a>. Une convention signée par ton lycée est obligatoire.</div>`:''}${offersHTML()}`)}
  ${pane('moi',`<div class="sect-t"><h3>Ton profil</h3></div><div class="grid2"><section class="card pad"><h3>Ta personnalité</h3>${radar(tn)}</section>
  <section class="card pad"><h3>Tes secteurs</h3><div class="rows">${tops.map((s,k)=>`<div class="row${k?' dim':''}"><span>${SECI[s.k]} ${esc(S[s.k])}</span><span>${Math.round(s.score/top*100)}</span><div class="t"><i style="width:${Math.round(s.score/top*100)}%"></i></div></div>`).join('')}</div></section></div>${ENDBTN}`)}
  ${dock(['jobs','of','moi'])}`,()=>{
    dockInit();endInit(`mon secteur, c'est « ${S[best.k]} »`);offersInit(best.list.slice(0,6).map(x=>x.j[0]),ALT>=2);
    const paint=()=>{JOBS=[];const sc=document.getElementById('secs'),jl=document.getElementById('jl'),x=sc.scrollLeft;
      sc.innerHTML=tops.map((s,k)=>`<button class="erc${k===cur?' on':''}" data-k="${k}" aria-pressed="${k===cur}"><b>${SECI[s.k]} ${esc(S[s.k])}</b><small>${k?`Piste n° ${k+1}`:'Ton secteur'}</small><i style="width:${Math.round(s.score/top*100)}%"></i></button>`).join('');sc.scrollLeft=x;
      jl.innerHTML=tops[cur].list.slice(0,7).map(card).join('');cardsInit(jl,jobSheet);
      sc.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=+b.dataset.k;paint()})};paint();
  });
}
/* fiche métier : diplômes, formations autour de la ville, stages */
const offBtn=n=>`<div class="fl2"><button class="cta" data-go-off="${esc(n)}">${offLabel()} ${I.right}</button></div>`;
const offBind=d=>{const b=d.querySelector('[data-go-off]');if(b)b.onclick=()=>{d.close();offerFor(b.dataset.goOff)}};
function jobSheet(id){
  const x=JOBS[id],j=x.j;let n=near(j[0],GP.la,GP.lo),loin=false;
  // rien à moins de 50 km : on montre les plus proches en France
  if(!n.A.length&&!n.S.length&&!n.P.length){const m=near(j[0],GP.la,GP.lo,2000);if(m.A.length||m.S.length||m.P.length){n=m;loin=true;for(const k in n)n[k]=n[k].slice(0,8)}}
  let order=ALTP?['A','S','P']:['S','A','P'];if(PREPAP>0)order=['P',...order.filter(x=>x!=='P')];
  order=order.filter(t=>t!=='P'||n.P.length);
  const LBL={A:'Alternance',S:'Temps plein',P:'Prépas'},SUB={A:'École + entreprise : tu es payé pendant ta formation',S:'Cours en présentiel, à temps plein',P:'Classes préparatoires aux grandes écoles (2 ans)'};
  const li=r=>`<li><b>${esc(nice(r.e[0]))}</b><span class="km">${r.dist<1?'< 1':Math.round(r.dist)} km</span><small>${r.ty?`<span class="ty">${esc(r.ty)}</span>`:''}${esc(r.lab)} · ${esc(r.e[1])}${r.gta?` · <a href="https://dossierappel.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=${+r.gta}" target="_blank" rel="noopener">Fiche Parcoursup ↗</a>`:''}</small></li>`;
  const list=(t,all)=>{const rows=n[t];if(!rows.length)return `<p class="empty">Aucune formation ${({A:'en alternance',S:'à temps plein',P:'prépa'})[t]} trouvée${loin?'':` à moins de 50 km de ${esc(GP.n)}`}.</p>`;const show=all?rows:rows.slice(0,8);return `<ul class="fl">${show.map(li).join('')}</ul>${!all&&rows.length>8?`<button class="btn open" data-all="${t}" style="justify-content:center">Voir les ${rows.length} formations</button>`:''}`};
  sheet('job',`<div class="sh-e">${SECI[j[1]]}</div><div class="fh"><h2>${esc(j[0])}</h2></div><p class="fs">${esc(j[5])}</p>
    <div class="tags"><span class="tag">${pct(x.s)} % compatible</span><span class="tag">${LV[j[3]]}</span><span class="tag ${IA[j[4]][1]}"><i></i>${IA[j[4]][0]}</span></div>
    <h3 class="fh3">Diplômes pour y arriver</h3><div class="dips">${j[6].map(d=>`<div class="dip"><span>${esc(d[0])}</span><span>${esc(d[1])}</span></div>`).join('')}</div>
    <h3 class="fh3">${MODE==='m'?'Masters':'Écoles et formations'} près de ${esc(GP.n)}</h3>${loin?`<p class="note" style="margin:0 0 12px">Rien à moins de 50 km de ${esc(GP.n)}. Voici les plus proches en France.</p>`:''}<div class="fz"></div>${offBtn(j[0])}`,d=>{
    offBind(d);const fz=d.querySelector('.fz');
    const paint=(t,all)=>{fz.innerHTML=`<div class="tabs" role="tablist">${order.map(k=>`<button class="tab${k===t?' on':''}" role="tab" aria-selected="${k===t}" data-t="${k}">${LBL[k]} <em>${n[k].length}</em></button>`).join('')}</div><p class="ofn">${SUB[t]}</p>${list(t,all)}`;
      fz.querySelectorAll('.tab').forEach(x=>x.onclick=()=>paint(x.dataset.t,false));const a=fz.querySelector('[data-all]');if(a)a.onclick=()=>paint(t,true)};
    paint(order.find(t=>n[t].length)||order[0],false)});
}

/* ---------- stages, alternances, premiers emplois ---------- */
// Liens de recherche pré-remplis : les offres s'affichent en direct sur chaque site (toujours à jour).
const kwOf=n=>(typeof GEKW!=='undefined'&&GEKW[n.trim()])||n.split(/[,(]/)[0].replace(/\s+/g,' ').trim();
const OFS={S:'Stage',A:'Alternance',E:'1er emploi'};
const PLAT=[
 {n:"LinkedIn",c:"#0a66c2",t:"SAE",d:"Le réseau des grandes entreprises",u:(k,t,g)=>`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent((t==='S'?'stage ':t==='A'?'alternance ':'')+k)}&location=${encodeURIComponent(g.n+', France')}${t==='S'?'&f_JT=I':t==='E'?'&f_E=2':''}`},
 {n:"Indeed",c:"#2557a7",t:"SAE",d:"Le plus grand nombre d'offres",u:(k,t,g)=>`https://fr.indeed.com/jobs?q=${encodeURIComponent((t==='S'?'stage ':t==='A'?'alternance ':'')+k)}&l=${encodeURIComponent(g.n)}&radius=50`},
 {n:"La bonne alternance",c:"#000091",t:"A",o:1,d:"Offres et entreprises qui recrutent en alternance",u:()=>`https://labonnealternance.apprentissage.beta.gouv.fr/`},
 {n:"1jeune1solution",c:"#000091",t:"SAE",o:1,d:"Stages, alternances et emplois des moins de 30 ans",u:(k,t,g)=>t==='S'?`https://www.1jeune1solution.gouv.fr/stages?motCle=${encodeURIComponent(k)}&libelleCommune=${encodeURIComponent(g.n)}`:t==='A'?`https://www.1jeune1solution.gouv.fr/apprentissage`:`https://www.1jeune1solution.gouv.fr/emplois?motCle=${encodeURIComponent(k)}`},
 {n:"France Travail",c:"#1d3d8f",t:"SAE",o:1,d:"Toutes les offres publiques de ton département",u:(k,t,g)=>`https://candidat.francetravail.fr/offres/recherche?motsCles=${encodeURIComponent((t==='S'?'stage ':t==='A'?'alternance ':'')+k)}&lieux=${encodeURIComponent(g.d)}D&offresPartenaires=true`},
 {n:"HelloWork",c:"#ff5a3c",t:"SAE",d:"Beaucoup d'offres en région",u:(k,t,g)=>`https://www.hellowork.com/fr-fr/emploi/recherche.html?k=${encodeURIComponent(k)}&l=${encodeURIComponent(g.n)}&c=${t==='S'?'Stage':t==='A'?'Alternance':'CDI'}`},
 {n:"Welcome to the Jungle",c:"#00a36c",t:"SAE",d:"Start-ups et entreprises qui recrutent des jeunes",u:k=>`https://www.welcometothejungle.com/fr/jobs?query=${encodeURIComponent(k)}`},
 {n:"JobTeaser",c:"#16233c",t:"SE",d:"Offres réservées aux étudiants, via ton école",u:()=>`https://www.jobteaser.com/fr/job-offers`}
];
const PLAT_ST=[
 {n:"1 élève 1 stage",c:"#000091",o:1,d:"Stage de seconde : la plateforme officielle",u:()=>`https://1eleve1stage.education.gouv.fr/`},
 {n:"Mon stage de 3e",c:"#000091",o:1,d:"Stage d'observation de 3e : offres près de chez toi",u:()=>`https://www.monstagedetroisieme.fr/`},
 {n:"Indeed",c:"#2557a7",d:"Entreprises qui proposent des stages découverte",u:(k,t,g)=>`https://fr.indeed.com/jobs?q=${encodeURIComponent('stage découverte '+k)}&l=${encodeURIComponent(g.n)}&radius=30`}
];
function offersHTML(){return `<div class="sect-t" id="offres"><h3>${MODE==='st'?'Trouve ton stage':'Trouve ton stage ou ton alternance'}</h3><span>autour de ${esc(GP.n)}</span></div><section class="card pad of" id="of"></section>`}
function offersInit(names,ALTfirst){
  const box=document.getElementById('of');if(!box)return;
  const st={k:kwOf(names[0]||''),t:MODE==='st'?'S':ALTfirst?'A':'S'};
  const paint=()=>{const plats=MODE==='st'?PLAT_ST:PLAT.filter(p=>p.t.includes(st.t));
    box.innerHTML=`<p class="ofn">Choisis un métier, le type de contrat, puis ouvre les offres. Elles s'affichent en direct sur chaque site, donc toujours à jour.</p>
    <div class="seg" id="ofj">${names.map(n=>`<button data-k="${esc(kwOf(n))}" class="${kwOf(n)===st.k?'on':''}">${esc(kwOf(n).replace(/^./,c=>c.toUpperCase()))}</button>`).join('')}</div>
    <div class="ofrow"><label class="field">${I.search||''}<input id="ofk" type="text" value="${esc(st.k)}" placeholder="Métier ou mot-clé, ex. analyste financier" aria-label="Métier recherché"></label>
    ${MODE==='st'?'':`<div class="tabs ofc" role="tablist">${Object.entries(OFS).map(([k,v])=>`<button class="tab${k===st.t?' on':''}" role="tab" aria-selected="${k===st.t}" data-t="${k}">${v}</button>`).join('')}</div>`}</div>
    <div class="plats">${plats.map(p=>`<a class="plat" href="${esc(p.u(st.k,st.t,GP))}" target="_blank" rel="noopener"><span class="lg" style="--c:${p.c}">${esc(p.n[0])}</span><span class="pt"><b>${esc(p.n)}${p.o?' <em>Officiel</em>':''}</b><small>${esc(p.d)}</small></span>${I.right}</a>`).join('')}</div>
    <p class="ofn" style="margin:12px 2px 0">${st.t==='A'?'Alternance : il faut à la fois une école et une entreprise. Commence à chercher l\'entreprise dès février.':st.t==='S'?'Stage de plus de 2 mois : il doit être payé (au moins 4,35 € de l\'heure). Une convention de stage signée par ton école est obligatoire.':'Pense aussi aux forums emploi et au réseau des anciens de ton école.'} Kelvoie n'enregistre aucune de tes recherches.</p>`;
    box.querySelectorAll('#ofj button').forEach(b=>b.onclick=()=>{st.k=b.dataset.k;paint()});
    box.querySelectorAll('.ofc .tab').forEach(b=>b.onclick=()=>{st.t=b.dataset.t;paint()});
    const inp=document.getElementById('ofk');inp.onchange=()=>{st.k=inp.value.trim()||st.k;paint()};inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};};
  paint();
  offerFor=n=>{st.k=kwOf(n);paint();goPane('of')};
}

/* ---------- écoles classées (Programme Grande École) ---------- */
const FINF=['CF','MKTS','AUD','IMP'],ord=n=>n===1?'1re':n+'e';
// place une école hors SIGEM parmi les écoles du SIGEM, d'après son rang FT management
const ecoSig=e=>e[1]||(e[3]?ECO.filter(x=>x[1]&&x[3]&&x[3]<=e[3]).length+.5:99);
const ecoKey=(e,k)=>k==='mif'?(e[2]||100+ecoSig(e)):k==='mim'?(e[3]||999):ecoSig(e);
function ecoHTML(job,famK){
  const kind=FINF.includes(famK)?'mif':'sigem';
  const rows=ECO.map(e=>{const c=e[5].map(([v,la,lo])=>({v,d:km(GP.la,GP.lo,la,lo)})).sort((a,b)=>a.d-b.d);return{e,c,near:c[0].d<=50}});
  const TABS={toi:'Pour toi',mif:'Finance',sigem:'Général',mim:'International'};
  const SUBS={toi:`Les écoles à moins de 50 km de ${esc(GP.n)} d'abord, puis les meilleures de France, selon le classement ${kind==='mif'?'finance du Financial Times':'SIGEM'}, le plus utile pour « ${esc(job)} ».`,
    mif:`${ECO_SRC.mif} : rang mondial. Les écoles françaises y sont parmi les meilleures du monde.`,sigem:`${ECO_SRC.sigem} : les écoles préférées des élèves de prépa (classement de référence en France).`,mim:`${ECO_SRC.mim} : rang mondial des programmes grande école.`};
  const list=t=>{let r=rows;if(t==='toi')r=[...r].sort((a,b)=>(b.near-a.near)||ecoKey(a.e,kind)-ecoKey(b.e,kind));else r=r.filter(x=>x.e[{mif:2,sigem:1,mim:3}[t]]).sort((a,b)=>ecoKey(a.e,t)-ecoKey(b.e,t));return r};
  const li=(x,k)=>{const e=x.e;return `<li class="eco${x.near?' nr':''}"><span class="pos">${k+1}</span><div>${heart('ge:'+e[0],'fv eco-fv')}<button class="ers-name eco-n" data-fiche="ge:${esc(e[0])}">${esc(e[0])}</button>${x.near?'<span class="here">Près de toi</span>':''}
    <small>${x.c.map(c=>c.d<=50?`<strong>${esc(c.v)} · ${c.d<1?'< 1':Math.round(c.d)} km</strong>`:esc(c.v)).join(' · ')}</small>
    <span class="rk">${e[1]?`<i class="${kind==='sigem'?'on':''}">SIGEM ${ord(e[1])}</i>`:''}${e[2]?`<i class="${kind==='mif'?'on':''}">FT Finance ${ord(e[2])} mondial</i>`:''}${e[3]?`<i>FT Management ${ord(e[3])} mondial</i>`:''}</span>
    <small class="adm">${esc(e[4])}</small></div></li>`};
  return {html:`<div class="sect-t"><h3>Les meilleures écoles pour devenir ${esc(job.split(/[,(]/)[0].trim().replace(/^./,c=>c.toLowerCase()))}</h3><span>classements 2026</span></div><section class="card pad" id="eco"></section>`,
    init(){const box=document.getElementById('eco');const paint=(t,all)=>{const r=list(t),show=all?r:r.slice(0,10);
      box.innerHTML=`<div class="tabs" role="tablist">${Object.entries(TABS).map(([k,v])=>`<button class="tab${k===t?' on':''}" role="tab" aria-selected="${k===t}" data-t="${k}">${v}</button>`).join('')}</div><p class="ofn">${SUBS[t]}</p><ol class="ecos">${show.map(li).join('')}</ol>${!all&&r.length>10?`<button class="btn open" data-all="1" style="justify-content:center">Voir les ${r.length} écoles</button>`:''}`;
      box.querySelectorAll('.tab').forEach(b=>b.onclick=()=>paint(b.dataset.t,false));const a=box.querySelector('[data-all]');if(a)a.onclick=()=>paint(t,true)};paint('toi',false)}};
}

/* ---------- parcours grandes écoles (commerce, finance, conseil) ---------- */
let GEP=null,XP={tab:'Pour toi',step:'jr',sort:'m'};
const keur=v=>v?`${v} k€`:'Variable',meur=v=>v?`${v.toLocaleString('fr-FR')} €`:'—';
const STEPS={st:'Stage (par mois)',jr:'1er emploi',x5:'Après 5 ans',sr:'Senior'};
function computeGE(){
  const pts={};Q.forEach((q,k)=>{const s=ans[k]||[];const f=1/Math.sqrt(Math.max(1,s.length));for(const a of s){const o=q.o[a][1];for(const x in o)pts[x]=(pts[x]||0)+o[x]*f}});
  const tv=T.map(t=>Math.max(0,pts[t[0]]||0)),tmax=Math.max(1,...tv),tn=tv.map(v=>v/tmax);
  const raw={};for(const k in GEF){const mx=Math.max(4,Q.reduce((s,q)=>s+Math.max(0,...q.o.map(o=>o[1][k]||0)),0));raw[k]=Math.max(0,pts[k]||0)/mx}
  const top=Math.max(.01,...Object.values(raw)),fam={};for(const k in raw)fam[k]=raw[k]/top;
  const cl=v=>Math.round(Math.min(100,Math.max(0,v)));
  // réglages salaire / temps libre / maths : comparés au maximum possible avec les questions tirées
  const mx=k=>Math.max(1,Q.reduce((s,q)=>s+Math.max(0,...q.o.map(o=>o[1][k]||0)),0));
  return{pts,tn,fam,sal:cl((pts.SAL||0)/(mx('SAL')*.57)*100),vie:cl(((pts.VIE||0)+1)/(mx('VIE')*.5)*100),maths:(pts.MATH||0)>=mx('MATH')*.4};
}
function scoreGE(j){
  const {fam,tn,sal,vie,pts}=GEP,x=j[4];let d=0,a=0,b=0;j[2].forEach((v,k)=>{d+=v*tn[k];a+=v*v;b+=tn[k]*tn[k]});const cos=a&&b?d/Math.sqrt(a*b):0;
  const salN=x.x5?Math.min(1,x.x5/120):.5,vieN=(x.v-1)/2,ws=sal/100,wv=vie/100;
  let s=.6*(fam[j[1]]||0)+.2*cos+.2*(ws+wv?(ws*salN+wv*vieN)/(ws+wv):.5);
  if(/quant/i.test(j[0])&&!GEP.maths)s*=.75;
  return Math.max(0,Math.min(1,s));
}
function geNear(la,lo){
  const out={P:[],E:[],U:[],A:[]},seen=new Set();if(!PS)return out;
  for(const [ei,li,app,ti,gta] of PR){const ty=PS.T[ti],lab=PS.L[li];let g=null;
    if(ty==='Prépa'){if(/ECG|ECT|B\/L/.test(lab))g='P'}
    else if(ty==='École de commerce')g='E';
    else if(ty==='I.A.E'||ty==='DCG'||(ty==='Licence'&&/\b(economie|gestion|administration economique|miashs)\b/.test(nrm(lab)))||(ty==='BUT'&&/gestion des entreprises|techniques de commercialisation/.test(nrm(lab))))g='U';
    if(!g)continue;if(app&&g!=='P')g='A';
    const e=PS.E[ei];if(far(e,la,lo))continue;const dist=km(la,lo,e[2],e[3]);if(dist>50)continue;
    const id=ei+'|'+li+'|'+app;if(seen.has(id))continue;seen.add(id);out[g].push({e,lab,ty,gta,dist})}
  for(const k in out)out[k].sort((a,b)=>a.dist-b.dist);return out}
const salHTML=x=>`<div class="sal"><div><small>Stage /mois</small><b>${meur(x.st)}</b></div><div class="hi"><small>1er emploi</small><b>${keur(x.jr)}</b></div><div><small>Après 5 ans</small><b>${keur(x.x5)}</b></div><div><small>Senior</small><b>${keur(x.sr)}</b></div></div>`;
function geSheet(id){
  const j=GEJ[id],x=j[4];
  sheet('job',`<div class="sh-e">${GEI[j[1]]}</div><div class="fh"><h2>${esc(j[0])}</h2></div><p class="fs">${esc(j[3])}</p>
    <div class="tags"><span class="tag">${pct(scoreGE(j))} % compatible</span><span class="tag">${esc(GEF[j[1]][0])}</span></div>
    <h3 class="fh3">Salaires <small>bruts annuels, ordres de grandeur</small></h3>${salHTML(x)}${x.b?`<p class="ofn">${esc(x.b)}</p>`:''}
    <h3 class="fh3">Le rythme</h3><div class="fk two"><div><b>~${x.h} h</b><span>par semaine au début</span></div><div><b>${['Faible','Correct','Bon'][x.v-1]}</b><span>équilibre de vie</span></div></div>
    <h3 class="fh3">Pour y arriver</h3><div class="dip"><span>${esc(j[5])}</span></div>
    <div class="fl2"><button class="btn" id="toeco">${I.cap} Les écoles classées</button></div>${/Fondateur/.test(j[0])?'':offBtn(j[0])}`,d=>{offBind(d);d.querySelector('#toeco').onclick=()=>{d.close();goPane('eco')}});
}
function resultGE(){
  screen='result';GEP=computeGE();const {tn,fam,pts}=GEP;
  const fams=Object.keys(fam).sort((a,b)=>fam[b]-fam[a]),best=fams[0];
  const g=geo(zone);GP=g||{n:"Paris",d:"75",la:48.857,lo:2.352};
  const ang=tn.indexOf(1)*72,rank=()=>GEJ.map((j,id)=>({j,id,s:scoreGE(j)})).sort((a,b)=>b.s-a.s),one=rank()[0];
  const route=(pts.PREPA||0)>=Math.max(pts.PB||0,pts.UNI||0)?'P':(pts.PB||0)>=(pts.UNI||0)?'E':'U';
  render(`${resHero('Grande école · ta famille de métiers',GEF[best][0],GEF[best][1],ang,[[pct(one.s)+' %','avec '+one.j[0]],[keur(one.j[4].jr),'brut par an au 1er emploi'],[GP.n,g?'50 km autour':'ville par défaut']])}
  ${g?'':`<p class="note">${zone?'Ville non reconnue':'Pas de ville choisie'} : on te montre les écoles autour de Paris.</p>`}
  ${pane('jobs',`<div class="sect-t"><h3>Tes métiers</h3><span>touche une carte pour tout voir</span></div>
  <section class="card pad prio"><label>💰 Gagner beaucoup d'argent<input type="range" id="rs" min="0" max="100" value="${GEP.sal}"><span class="lr"><span>Peu important</span><span>Priorité</span></span></label>
    <label>🌴 Avoir du temps pour moi<input type="range" id="rv" min="0" max="100" value="${GEP.vie}"><span class="lr"><span>Prêt à beaucoup bosser</span><span>Essentiel</span></span></label></section>
  <div class="jobs" id="gej"></div>`)}
  ${pane('sal',`<div class="sect-t"><h3>Explore les salaires</h3><span>${GEJ.length} métiers, en brut par an</span></div>
  <section class="card pad"><div class="seg" id="xt">${['Pour toi',...Object.keys(GEFAM)].map(t=>`<button data-t="${t}">${t}</button>`).join('')}</div>
    <div class="seg" id="xs">${Object.entries(STEPS).map(([k,v])=>`<button data-s="${k}">${v}</button>`).join('')}<button data-o="s" class="sort">Trier par salaire</button></div>
    <div class="xp" id="xp"></div></section>
  <p class="src">Salaires : ordres de grandeur à Paris, en brut, hors bonus sauf mention, issus d'études de rémunération publiques. Ce ne sont pas des chiffres officiels et ils varient beaucoup selon l'école, l'entreprise et la ville.</p>`)}
  ${pane('eco',`<div id="ecowrap"></div>
  <div class="sect-t"><h3>Comment y arriver</h3></div>
  <div class="routes"><div class="${route==='P'?'hi':''}"><b>Prépa ECG ou ECT (2 ans)</b>Publique et gratuite. Concours BCE et Ecricome pour HEC, ESSEC, ESCP, emlyon, EDHEC… La voie la plus sûre vers le top.</div>
  <div class="${route==='E'?'hi':''}"><b>École post-bac (3 à 5 ans)</b>Bachelor ou programme grande école sur Parcoursup, souvent via les concours Accès, Sésame ou Atout+3. Payant, alternance possible.</div>
  <div class="${route==='U'?'hi':''}"><b>Université puis admission parallèle</b>Licence éco-gestion, BUT GEA ou TC, puis entrée en grande école en 1re ou 2e année de master (concours Passerelle, Tremplin, Ambitions+), ou master IAE.</div></div>
  <div class="sect-t"><h3>Où étudier près de ${esc(GP.n)}</h3></div>
  <section class="card pad"><div class="fz" id="gef"></div></section>
  <p class="src">Formations : open data Parcoursup 2026. Classements : SIGEM 2026 et Financial Times 2026 (finance, management).</p>`)}
  ${pane('of',offersHTML())}
  ${pane('moi',`<div class="sect-t"><h3>Ton profil</h3></div><div class="grid2"><section class="card pad"><h3>Ta personnalité</h3>${radar(tn)}</section>
  <section class="card pad"><h3>Tes familles de métiers</h3><div class="rows">${fams.slice(0,6).map((k,n)=>`<div class="row${n?' dim':''}"><span>${GEI[k]} ${esc(GEF[k][0])}</span><span>${Math.round(fam[k]*100)}</span><div class="t"><i style="width:${Math.round(fam[k]*100)}%"></i></div></div>`).join('')}</div></section></div>${ENDBTN}`)}
  ${dock(['jobs','sal','eco','of','moi'])}`,()=>{
    dockInit();endInit(`ma famille de métiers, c'est « ${GEF[best][0]} »`);
    const paintJobs=()=>{const box=document.getElementById('gej');box.innerHTML=rank().slice(0,7).map(({j,id,s},k)=>{const x=j[4];return `<article class="card job" data-j="${id}" style="--k:${k}"><div class="jh"><div>${k?'':'<span class="first">Ton meilleur match</span>'}<h4><button class="ers-name">${esc(j[0])}</button></h4><p class="d">${esc(j[3])}</p></div>${ring(s)}</div>
      <div class="tags"><span class="tag">${GEI[j[1]]} ${esc(GEF[j[1]][0])}</span><span class="tag">~${x.h} h / semaine</span></div>
      <div class="duo2"><div><small>1er emploi</small><b>${keur(x.jr)}</b></div><div><small>Après 5 ans</small><b>${keur(x.x5)}</b></div></div></article>`}).join('');cardsInit(box,geSheet)};
    const paintXP=()=>{const fs=XP.tab==='Pour toi'?null:GEFAM[XP.tab];let rows=GEJ.filter(j=>!fs||fs.includes(j[1])).map(j=>({j,s:scoreGE(j),v:j[4][XP.step]}));
      rows.sort(XP.sort==='s'?(a,b)=>b.v-a.v:(a,b)=>b.s-a.s);if(XP.tab==='Pour toi')rows=rows.slice(0,10);const mx=Math.max(1,...rows.map(r=>r.v));
      document.getElementById('xp').innerHTML=rows.map(r=>`<button class="xr" data-id="${GEJ.indexOf(r.j)}"><span class="xi" aria-hidden="true">${GEI[r.j[1]]}</span><span class="n"><b>${esc(r.j[0])}</b><small>${esc(GEF[r.j[1]][0])} · ~${r.j[4].h} h/sem. · match ${pct(r.s)} %</small></span><span class="bar"><b>${XP.step==='st'?meur(r.v):keur(r.v)}</b><i style="width:${Math.max(3,r.v/mx*100)}%"></i></span></button>`).join('');
      app.querySelectorAll('#xp .xr').forEach(b=>b.onclick=()=>geSheet(+b.dataset.id));
      document.querySelectorAll('#xt button').forEach(b=>b.classList.toggle('on',b.dataset.t===XP.tab));document.querySelectorAll('#xs [data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===XP.step));document.querySelector('#xs [data-o]').classList.toggle('on',XP.sort==='s')};
    document.querySelectorAll('#xt button').forEach(b=>b.onclick=()=>{XP.tab=b.dataset.t;paintXP()});
    document.querySelectorAll('#xs [data-s]').forEach(b=>b.onclick=()=>{XP.step=b.dataset.s;paintXP()});
    document.querySelector('#xs [data-o]').onclick=()=>{XP.sort=XP.sort==='s'?'m':'s';paintXP()};
    const paintEco=()=>{const t=rank()[0].j;const w=document.getElementById('ecowrap');if(w.dataset.j===t[0])return;w.dataset.j=t[0];const E=ecoHTML(t[0],t[1]);w.innerHTML=E.html;E.init()};
    const geTop=()=>rank().slice(0,6).map(x=>x.j[0]).filter(n=>!/Fondateur/.test(n));
    const all=()=>{const t=rank()[0],st=app.querySelectorAll('.rhero .erstats div');st[0].innerHTML=`<b>${pct(t.s)} %</b><span>avec ${esc(t.j[0])}</span>`;st[1].querySelector('b').textContent=keur(t.j[4].jr);paintJobs();paintXP();paintEco();offersInit(geTop(),(pts.ALT||0)>=3)};all();
    const rs=document.getElementById('rs'),rv=document.getElementById('rv');
    rs.oninput=()=>{GEP.sal=+rs.value;all()};rv.oninput=()=>{GEP.vie=+rv.value;all()};
    // formations
    const n=geNear(GP.la,GP.lo),fz=document.getElementById('gef');
    let order=['P','E','U','A'];order=[route,...order.filter(x=>x!==route)];if((pts.ALT||0)>=3&&route!=='P'&&(pts.ALT||0)>Math.max(pts.PB||0,pts.UNI||0))order=['A',...order.filter(x=>x!=='A')];
    const LBL={P:'Prépas ECG/ECT',E:'Écoles de commerce',U:'Fac & IAE',A:'Alternance'},SUB={P:'Classes préparatoires aux concours des grandes écoles de commerce (gratuites)',E:'Bachelors et programmes grande école accessibles après le bac',U:'Licences éco-gestion, BUT GEA et TC, DCG, IAE (frais universitaires)',A:'Écoles de commerce et formations de gestion en alternance : tu es payé'};
    const li=r=>`<li><b>${esc(nice(r.e[0]))}</b><span class="km">${r.dist<1?'< 1':Math.round(r.dist)} km</span><small><span class="ty">${esc(r.ty)}</span>${esc(r.lab)} · ${esc(r.e[1])} · <a href="https://dossierappel.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=${+r.gta}" target="_blank" rel="noopener">Fiche Parcoursup ↗</a></small></li>`;
    const paint=(t,all)=>{const rows=n[t],show=all?rows:rows.slice(0,8);fz.innerHTML=`<div class="tabs" role="tablist">${order.map(k=>`<button class="tab${k===t?' on':''}" role="tab" aria-selected="${k===t}" data-t="${k}">${LBL[k]} <em>${n[k].length}</em></button>`).join('')}</div><p class="mini" style="margin:4px 2px 8px">${SUB[t]}</p>${rows.length?`<ul class="fl">${show.map(li).join('')}</ul>${!all&&rows.length>8?`<button class="btn open" data-all="1" style="justify-content:center">Voir les ${rows.length} formations</button>`:''}`:`<p class="empty">Aucune formation de ce type à moins de 50 km de ${esc(GP.n)}.</p>`}`;
      fz.querySelectorAll('.tab').forEach(x=>x.onclick=()=>paint(x.dataset.t,false));const a=fz.querySelector('[data-all]');if(a)a.onclick=()=>paint(t,true)};
    paint(order.find(t=>n[t].length)||order[0],false);
  });
}

/* ---------- mot du fondateur (bulle de l'accueil) ---------- */
const MOT=['Salut ! 👋','Je suis le fondateur de Kelvoie. Je viens de terminer mes études, un master de finance.',
  'Je voulais mettre mon expérience en développement web au service des autres. Alors j’ai créé ce site.',
  'Il rassemble au même endroit les données de Parcoursup, de l’Onisep et d’autres sources officielles.',
  'Mon but : que tu aies plus de possibilités et plus de choix pour tes vœux Parcoursup ou tes études après le bac.',
  'C’est gratuit, et c’est fait pour toi. Bonne découverte ! 🚀'];
const motLu=()=>{try{return localStorage.getItem('bm-mot')==='1'}catch(e){return false}};
function motOpen(){
  try{localStorage.setItem('bm-mot','1')}catch(e){}
  const b=document.getElementById('mot');if(b)b.classList.add('lu');
  sheet('mot',`<div class="dm-h"><img src="favicon.svg" alt=""><div><h2>Le fondateur de Kelvoie</h2><small>Message de bienvenue</small></div></div>
    <div class="dm">${MOT.map((t,n)=>`<p style="--n:${n}">${t}</p>`).join('')}</div>
    <button class="btn go dm-go">C’est parti ${I.right}</button>`);
  dlg.querySelector('.dm-go').onclick=()=>dlg.close();
}

/* ---------- maintenance ---------- */
function maintenance(msg){
  document.querySelector('.top').style.visibility='hidden';
  app.innerHTML=`<section class="maint"><div class="card"><div class="gear">${I.gear}</div><h1>Site en cours de <span class="grad">modification</span></h1><p class="lead">${esc(msg||'On améliore le site. Reviens dans quelques minutes !')}</p></div></section>`;
}
const preview=/(^|[?#&])apercu\b/.test(location.search.slice(1)+'&'+location.hash.slice(1));
fetch('config.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).catch(()=>({})).then(c=>{
  if(c.maintenance&&!preview)return maintenance(c.message);
  if(c.maintenance){const d=document.createElement('div');d.className='banner';d.textContent='Mode maintenance actif : seul cet aperçu voit le site.';document.body.append(d)}
  load();intro();BMStat.visite();
  // lien direct vers l'inscription : https://kelvoie.github.io/#inscription
  const signup=()=>{if(location.hash==='#inscription'&&BMAuth.enabled()){BMAuth.warm();acctMode='up';acctOpen()}};
  signup();addEventListener('hashchange',signup);
});
}
