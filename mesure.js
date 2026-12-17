// MESURE D'AUDIENCE ANONYME : uniquement des « +1 » par jour dans Firestore (stats/AAAA-MM-JJ).
// Aucun identifiant, aucune adresse, aucune réponse au test n'est envoyé. Sur l'appareil, on garde seulement
// la date du dernier passage, pour ne pas compter deux fois la même personne. Refus possible dans « Confidentialité ».
// Lecture interdite à tous par les règles (outils/firestore.rules) ; seul outils/pilotage.gs, privé, peut lire.
(function(){
  const CLE='bm-stat',NON='bm-stat-non',MOIS13=395*864e5;
  const lit=()=>{try{const s=JSON.parse(localStorage.getItem(CLE)||'{}');return s&&typeof s==='object'&&!(s.c&&Date.now()-s.c>MOIS13)?s:{}}catch(e){return {}}};
  const ecrit=s=>{try{localStorage.setItem(CLE,JSON.stringify(s));return true}catch(e){return false}};
  const refus=()=>{try{return localStorage.getItem(NON)==='1'}catch(e){return true}};
  const actif=()=>location.hostname==='kelvoie.github.io'&&!navigator.webdriver&&!refus()&&!!window.BM_FIREBASE;
  const jour=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Paris',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  function plus(champs){
    if(!actif()||!champs.length)return;
    const b='projects/'+window.BM_FIREBASE.projectId+'/databases/(default)/documents';
    const corps={writes:[{update:{name:b+'/stats/'+jour(),fields:{}},updateMask:{},updateTransforms:champs.map(f=>({fieldPath:f,increment:{integerValue:'1'}}))}]};
    try{fetch('https://firestore.googleapis.com/v1/'+b+':commit',{method:'POST',body:JSON.stringify(corps),headers:{'Content-Type':'text/plain'},keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})}catch(e){}
  }
  // lundi de la semaine, mois et trimestre du jour
  function periodes(j){const d=new Date(j+'T00:00Z');d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);
    return {j,s:d.toISOString().slice(0,10),m:j.slice(0,7),t:j.slice(0,4)+'T'+Math.ceil(+j.slice(5,7)/3)}}
  function visite(){
    if(!actif())return;const s=lit(),now=Date.now(),p=periodes(jour()),f=[];
    const nouvelle=!s.h||now-s.h>18e5;
    if(nouvelle){f.push('vis');if(matchMedia('(max-width:700px)').matches)f.push('mob');
      let r='';try{r=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
      f.push(!r||r===location.hostname?'s_dir':/(^|\.)(google|bing|duckduckgo|ecosia|qwant|yahoo)\./.test(r)?'s_mot':/(^|\.)(instagram|facebook|tiktok|snapchat|linkedin|twitter|x|t|youtube|whatsapp|reddit|threads)\.(com|co|net)$/.test(r)?'s_res':'s_aut')}
    if(!s.c){s.c=now;f.push('nou')}
    for(const [k,c] of [['j','uj'],['s','us'],['m','um'],['t','ut']])if(s[k]!==p[k]){s[k]=p[k];f.push(c)}
    s.h=now;if(ecrit(s))plus(f);
  }
  const M=['pb','ge','er','m','st'];
  window.BMStat={
    visite,refus,
    refuser(x){try{if(x){localStorage.setItem(NON,'1');localStorage.removeItem(CLE)}else localStorage.removeItem(NON)}catch(e){}},
    debut(m){if(!actif()||!M.includes(m))return;const s=lit();s.o=m;s.h=Date.now();if(ecrit(s))plus(['d_'+m])},
    // une seule fin comptée par test commencé, même si on relit ses réponses
    fin(m){if(!actif())return;const s=lit();if(s.o!==m)return;delete s.o;s.h=Date.now();if(ecrit(s))plus(['f_'+m])},
    partage(){plus(['par'])},garde(){plus(['gar'])}
  };
})();
