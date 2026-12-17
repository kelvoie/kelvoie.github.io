/**
 * RELEVÉ DU SOIR POUR LE TABLEAU « PILOTAGE » — fichier à ajouter dans le même projet Apps Script
 * que alerte_inscriptions.gs (il réutilise PROJET et lireComptes_). Rien n'est public : le script tourne dans TON compte.
 * Chaque soir il lit les compteurs anonymes et t'envoie un e-mail ; la page Pilotage le lit toute seule quand tu l'ouvres.
 * Il ne contient jamais d'adresse ni de donnée personnelle, seulement des totaux.
 *
 * Écris ton adresse dans ta copie sur script.google.com SEULEMENT, jamais dans ce fichier-ci (public sur GitHub).
 */
const EMAIL_PILOTAGE = 'TON-ADRESSE-GMAIL';
const DEBUT = '2026-12-17'; // premier jour compté

/** À lancer une seule fois : active l'envoi chaque soir et envoie un premier relevé. */
function installerPilotage() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL); // redemande les cases oubliées dans l'écran d'autorisation
  envoyerPilotage(); // s'arrête ici avec une erreur claire si la lecture ne marche pas
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'envoyerPilotage').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('envoyerPilotage').timeBased().everyDays(1).atHour(21).create();
}

function envoyerPilotage() {
  // tout l'historique à chaque fois (13 mois au plus) : un e-mail perdu ne fait perdre aucun chiffre
  const jours = [];
  for (let n = 395; n >= 0; n--) {
    const j = jourParis_(Date.now() - n * 864e5);
    if (j >= DEBUT && jours.indexOf(j) < 0) jours.push(j);
  }
  const inscrits = {};
  for (let debut = 0; debut < 20000; debut += 500) {
    const page = lireComptes_(debut, 500);
    page.forEach(u => { const j = jourParis_(Number(u.createdAt)); inscrits[j] = (inscrits[j] || 0) + 1; });
    if (page.length < 500 || jourParis_(Number(page[page.length - 1].createdAt)) < jours[0]) break;
  }
  const base = 'projects/' + PROJET + '/databases/(default)/documents';
  const rep = UrlFetchApp.fetch('https://firestore.googleapis.com/v1/' + base + ':batchGet', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJET },
    payload: JSON.stringify({ documents: jours.map(j => base + '/stats/' + j) })
  });
  if (rep.getResponseCode() !== 200) throw new Error('Firestore a répondu ' + rep.getResponseCode() + ' : ' + rep.getContentText().slice(0, 300));
  const lus = {};
  JSON.parse(rep.getContentText()).forEach(r => {
    if (!r.found) return;
    const o = {}, f = r.found.fields || {};
    Object.keys(f).forEach(k => { o[k] = Number(f[k].integerValue || 0); });
    lus[r.found.name.split('/').pop()] = o;
  });
  const lignes = jours.map(j => Object.assign({ jour: j }, lus[j] || {}, inscrits[j] ? { ins: inscrits[j] } : {}));
  const auj = lignes[lignes.length - 1], som = p => Object.keys(auj).filter(k => k.indexOf(p) === 0).reduce((a, k) => a + auj[k], 0);
  MailApp.sendEmail(EMAIL_PILOTAGE, 'Kelvoie pilotage ' + auj.jour,
    'Aujourd\'hui sur Kelvoie\n\n- Visiteurs : ' + (auj.uj || 0) + '\n- Visites : ' + (auj.vis || 0)
    + '\n- Tests commencés : ' + som('d_') + '\n- Tests terminés : ' + som('f_') + '\n- Partages : ' + (auj.par || 0)
    + '\n- Nouveaux comptes : ' + (auj.ins || 0)
    + '\n\nDonnées pour Claude :\n' + lignes.map(l => JSON.stringify(l)).join('\n') + '\nFIN');
}

function jourParis_(ms) { return Utilities.formatDate(new Date(ms), 'Europe/Paris', 'yyyy-MM-dd'); }
