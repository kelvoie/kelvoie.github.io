// COMPTES ET FAVORIS SYNCHRONISÉS — Firebase (Google), offre gratuite « Spark », sans carte bancaire.
// Sécurité :
//  - les mots de passe ne passent jamais par ce site : Firebase Authentication les stocke chiffrés (hachage scrypt) ;
//  - seuls l'e-mail, les écoles favorites et les résultats de test sont enregistrés (document users/<id>) ;
//  - la base n'accepte d'écritures que d'un compte à l'e-mail vérifié, sur son propre document (outils/firestore.rules) ;
//  - App Check (reCAPTCHA v3) est possible mais volontairement désactivé : la CNIL demande le consentement pour reCAPTCHA ;
//  - les messages d'erreur ne révèlent jamais si une adresse a un compte.
// Tant que firebase-config.js contient « null », les comptes sont désactivés et les favoris restent sur l'appareil.
(function(){
  const BASE='https://www.gstatic.com/firebasejs/10.14.1/';
  let mods=null,auth=null,db=null,user=null,booting=null;const subs=[];
  const cfg=()=>window.BM_FIREBASE,enabled=()=>!!(cfg()&&cfg().apiKey);
  function init(){
    if(mods)return Promise.resolve(mods);if(!enabled())return Promise.reject(new Error('off'));
    const C=cfg(),site=C.appCheckSiteKey;
    return booting||(booting=Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-auth.js'),import(BASE+'firebase-firestore.js'),site?import(BASE+'firebase-app-check.js'):null]).then(([a,b,c,ac])=>{
      const {appCheckSiteKey,...conf}=C;const app=a.initializeApp(conf);
      if(ac)ac.initializeAppCheck(app,{provider:new ac.ReCaptchaV3Provider(site),isTokenAutoRefreshEnabled:true});
      auth=b.getAuth(app);auth.languageCode='fr';db=c.getFirestore(app);mods={b,c};
      return new Promise(res=>{let first=true;b.onAuthStateChanged(auth,u=>{user=u;try{localStorage.setItem('bm-auth',u?'1':'')}catch(e){}subs.forEach(f=>f(u));if(first){first=false;res(mods)}})})
    }).catch(e=>{booting=null;throw e}));
  }
  const BAD='E-mail ou mot de passe incorrect.',WEAK='Mot de passe trop faible : 10 caractères minimum, avec des lettres et des chiffres.';
  const MSG={'auth/email-already-in-use':'Impossible de créer ce compte. Si tu en as déjà un, connecte-toi ou utilise « Mot de passe oublié ».','auth/invalid-email':'Cette adresse e-mail n\'est pas valide.',
    'auth/weak-password':WEAK,'auth/password-does-not-meet-requirements':WEAK,
    'auth/invalid-credential':BAD,'auth/wrong-password':BAD,'auth/user-not-found':BAD,'auth/invalid-login-credentials':BAD,'auth/missing-password':'Entre ton mot de passe.',
    'auth/too-many-requests':'Trop d\'essais : par sécurité, réessaie dans quelques minutes.','auth/network-request-failed':'Pas de connexion internet.',
    'auth/requires-recent-login':'Par sécurité, reconnecte-toi puis recommence.','auth/user-disabled':'Ce compte a été désactivé.','permission-denied':'Valide d\'abord ton adresse e-mail (lien reçu par e-mail).'};
  const pack=f=>f.join('\n').slice(0,40000),unpack=v=>typeof v==='string'?v.split('\n').filter(Boolean):Array.isArray(v)?v:[];
  window.BMAuth={
    enabled,user:()=>user,
    // vrai aussi pendant le démarrage, si la dernière visite était connectée
    known(){try{return enabled()&&(!!user||(!mods&&!!localStorage.getItem('bm-auth')))}catch(e){return !!user}},verified:()=>!!(user&&user.emailVerified),
    warm(){if(enabled())init().catch(()=>{})},
    start(){try{if(enabled()&&localStorage.getItem('bm-auth'))init().catch(()=>{})}catch(e){}},
    onChange(f){subs.push(f)},
    msg:e=>MSG[e&&e.code]||(e&&/api-key|unauthorized-domain|configuration-not-found|operation-not-allowed|app-check/.test(e.code||'')?'Les comptes sont mal configurés : préviens le propriétaire du site.':'')||(e&&e.message==='off'?'Les comptes ne sont pas encore activés.':'Une erreur est survenue, réessaie.'),
    async signUp(email,pw){const {b}=await init();const r=await b.createUserWithEmailAndPassword(auth,email,pw);try{await b.sendEmailVerification(r.user)}catch(e){}return r.user},
    async signIn(email,pw){const {b}=await init();return (await b.signInWithEmailAndPassword(auth,email,pw)).user},
    async reset(email){const {b}=await init();try{await b.sendPasswordResetEmail(auth,email)}catch(e){if(e&&e.code==='auth/user-not-found')return;throw e}},
    async resend(){const {b}=await init();if(user)await b.sendEmailVerification(user)},
    async refresh(){await init();if(!user)return false;await user.reload();await user.getIdToken(true);subs.forEach(f=>f(user));return user.emailVerified},
    async signOut(){const {b}=await init();await b.signOut(auth)},
    async load(){const {c}=await init();if(!user)return {fav:[],res:[]};await user.getIdToken(true);const s=await c.getDoc(c.doc(db,'users',user.uid));if(!s.exists())return {fav:[],res:[]};
      let res=[];try{res=JSON.parse(s.data().res||'[]')}catch(e){}return {fav:unpack(s.data().fav),res:Array.isArray(res)?res:[]}},
    async save(fav,res){const {c}=await init();if(!user||!user.emailVerified)return;await c.setDoc(c.doc(db,'users',user.uid),{fav:pack(fav),res:JSON.stringify(res||[]),t:c.serverTimestamp()})},
    async remove(pw){const {b,c}=await init();if(!user)return;await b.reauthenticateWithCredential(user,b.EmailAuthProvider.credential(user.email,pw));
      try{await c.deleteDoc(c.doc(db,'users',user.uid))}catch(e){}await b.deleteUser(user)}
  };
})();
