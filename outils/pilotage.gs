/**
 * RÉCAPITULATIF DU MATIN POUR LE TABLEAU « PILOTAGE » — fichier à ajouter dans le même projet Apps Script
 * que alerte_inscriptions.gs (il réutilise PROJET et lireComptes_). Rien n'est public : le script tourne dans TON compte.
 * Chaque matin il lit les compteurs anonymes des 10 derniers jours et t'envoie un e-mail ; Claude le reporte dans Pilotage.
 * Il ne contient jamais d'adresse ni de donnée personnelle, seulement des totaux.
 *
 * Écris ton adresse dans ta copie sur script.google.com SEULEMENT, jamais dans ce fichier-ci (public sur GitHub).
 */
const EMAIL_PILOTAGE = 'TON-ADRESSE-GMAIL';

/** À lancer une seule fois : active l'envoi chaque matin et envoie un premier récapitulatif. */
function installerPilotage() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL); // redemande les cases oubliées dans l'écran d'autorisation
  envoyerPilotage(); // s'arrête ici avec une erreur claire si la lecture ne marche pas
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'envoyerPilotage').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('envoyerPilotage').timeBased().everyDays(1).atHour(6).create();
}

function envoyerPilotage() {
  const jours = [];
  for (let n = 10; n >= 1; n--) jours.push(jourParis_(Date.now() - n * 864e5));
  const inscrits = {};
  lireComptes_(0, 500).forEach(u => { const j = jourParis_(Number(u.createdAt)); inscrits[j] = (inscrits[j] || 0) + 1; });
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
  const hier = lignes[lignes.length - 1], som = p => Object.keys(hier).filter(k => k.indexOf(p) === 0).reduce((a, k) => a + hier[k], 0);
  MailApp.sendEmail(EMAIL_PILOTAGE, 'Kelvoie pilotage ' + hier.jour,
    'Hier sur Kelvoie\n\n- Visiteurs : ' + (hier.uj || 0) + '\n- Visites : ' + (hier.vis || 0)
    + '\n- Tests commencés : ' + som('d_') + '\n- Tests terminés : ' + som('f_') + '\n- Partages : ' + (hier.par || 0)
    + '\n- Nouveaux comptes : ' + (hier.ins || 0)
    + '\n\nDonnées pour Claude :\n' + lignes.map(l => JSON.stringify(l)).join('\n') + '\nFIN');
}

function jourParis_(ms) { return Utilities.formatDate(new Date(ms), 'Europe/Paris', 'yyyy-MM-dd'); }
