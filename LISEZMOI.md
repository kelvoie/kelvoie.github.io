# Kelvoie

Test d'orientation gratuit, sans compte, sans paiement.
Hébergé gratuitement sur GitHub Pages : toi seul peux modifier le site (il faut être connecté à ton compte GitHub).

## Mettre le site en « en cours de modification »

1. Sur github.com, ouvre ton dépôt, puis le fichier `config.json`.
2. Clique sur le crayon ✏️ (« Edit this file »).
3. Remplace `"maintenance": false` par `"maintenance": true`.
4. Clique sur **Commit changes**. En une à deux minutes, tous les visiteurs voient
   « Site en cours de modification ».
5. Toi, tu continues à voir le vrai site en ajoutant `?apercu` à la fin de l'adresse,
   par exemple `https://kelvoie.github.io/?apercu`.
6. Quand tu as fini tes modifications, remets `"maintenance": false` et valide.
   Le site redevient accessible à tout le monde.

Tu peux aussi changer le texte affiché aux visiteurs dans `"message"`.

## Ce que tu peux modifier facilement

| Fichier | Contenu |
|---|---|
| `config.json` | Mode maintenance et son message |
| `questions.js` | La série A (parties, choix multiples, parcours concernés) et les secteurs |
| `questions2.js` | La série B et les questions ajoutées. Séries A et B : 50 questions chacune, dans les quatre parcours. Si on refait le test, les questions pas encore vues passent en premier ; seules celles de `FIXES` (app.js) reviennent toujours. Ajouter une question : toujours à la fin du fichier ; en retirer une : `off:1` |
| `questions3.js` | Les questions par public : « Après le bac » (16-17 ans, 50 questions, avec « Actu et réseaux »), Master (20 questions) et Erasmus (20 questions, dont le diplôme, le domaine et l'établissement). `QUOTA` fixe le nombre par partie, `ERPAYS` décrit les pays |
| `etablissements.json` | Tous les établissements proposés dans la recherche Erasmus (Parcoursup, Onisep, charte Erasmus) ; construit par `outils/build_etablissements.py`, à relancer après `build_erasmus.py` |
| `metiers.js` | 200 métiers (stage et après bac) |
| `metiers_master.js` | 80 métiers niveau master. Après un ajout de métier : `node outils/relier_metiers.js` (stage, master) et `outils/build_parcoursup.js` (après le bac) pour le relier aux formations |
| `ecoles.js` | Classements des écoles de commerce (SIGEM, Financial Times) et leurs campus : à mettre à jour chaque année |
| `grandes_ecoles.js` | Parcours « Grandes écoles » : 29 métiers de commerce/finance/conseil avec leurs salaires, et ses premières questions (la suite est dans `questions2.js`) |
| `index.html` | L'apparence et la logique de la page |
| `erasmus.json` | Onglet Erasmus : les écoles à l'étranger où sont partis les élèves de chaque établissement français (données Erasmus+ 2022-2024), générée par `outils/build_erasmus.py` |
| `carte.json` | Fond de carte du monde de l'onglet Erasmus (Natural Earth, domaine public), généré par `outils/build_carte.py` |
| `app.js` | Tout le code de la page (accueil, questionnaire, résultats, Erasmus, comptes). Séparé de `index.html` pour la politique de sécurité (CSP) |
| `theme.js` | Applique le thème clair ou sombre avant l'affichage |
| `compte.js`, `firebase-config.js` | Comptes et favoris synchronisés (Firebase, gratuit). Désactivés tant que `firebase-config.js` contient `null` |
| `mesure.js` | Compteurs anonymes par jour (visites, tests commencés et terminés, partages, résultats gardés) pour le tableau « Pilotage ». Aucun identifiant envoyé, refus possible dans « Confidentialité » |
| `outils/firestore.rules` | Règles de sécurité à coller dans Firebase : chacun ne voit que ses propres favoris ; les compteurs `stats` acceptent seulement « +1 » et personne ne peut les lire |
| `outils/pilotage.gs` | Script privé (script.google.com) qui envoie chaque soir (21 h) au propriétaire le relevé des compteurs ; la page Pilotage le lit dans Gmail à l'ouverture |
| `parcoursup.json` | Toute l'offre Parcoursup 2026 (25 793 formations, prépas incluses), générée par `outils/build_parcoursup.js` |
| `formations.json`, `communes.txt` | CAP, bac pro, masters et communes (ne pas modifier à la main) |
| `googlee3aff7b70b5c1571.html` | Vérification Google Search Console : **ne jamais supprimer** |

## Mettre à jour les formations Parcoursup (chaque année)

Les instructions sont en haut du fichier `outils/build_parcoursup.js` : on télécharge l'open data
Parcoursup de la nouvelle année, puis on lance `node outils/build_parcoursup.js ps.json`.
Pour relier un métier à d'autres formations, ajoute des mots-clés dans `PSX` dans ce même fichier.

Chaque modification est gardée dans l'historique de GitHub : tu peux toujours revenir en arrière.

## Tester sur ton ordinateur avant de publier

    python -m http.server 8000

Puis ouvre http://localhost:8000 dans ton navigateur.

## Être trouvé sur Google

Le site est indexable par Google. Pour accélérer : va sur https://search.google.com/search-console,
ajoute l'adresse de ton site, et demande l'indexation. Google met en général quelques jours
à quelques semaines pour l'afficher dans ses résultats.

## Mettre à jour l'onglet Erasmus (une fois par an)

1. Sur la page « Downloadable statistics for researchers » du site Erasmus+ (erasmus-plus.ec.europa.eu), télécharge les fichiers
   « Erasmus+ mobility data » (Key Action 1) des dernières années, et sur la page « Higher education institutions holding an ECHE »
   la liste des établissements de la charte Erasmus.
2. Dans un dossier à part, mets les fichiers `ka1_AAAA.xlsx` et lance `python outils/erasmus_extract.py` (adapte la liste des années en haut du script) :
   il produit `fr_learners.csv`.
3. Télécharge aussi `cities5000.zip` sur download.geonames.org/export/dump (coordonnées des villes, gratuit) et décompresse-le.
4. Lance `python outils/build_erasmus.py fr_learners.csv eche.xlsx erasmus.json cities5000.txt` et remplace `erasmus.json` sur le site.
   (La carte `carte.json` n'a pas besoin d'être refaite.)
   Pense à changer les années citées dans `index.html` (cherche « 2022 et 2024 »).

## Activer les comptes (une seule fois, 10 minutes, gratuit)

Sans ça, le site marche quand même : les favoris restent sur l'appareil de chaque visiteur, et la carte « Garde ton résultat » reste cachée.
Une fois les comptes activés, il faut un compte pour mettre une école en favori ou enregistrer un résultat.

1. Va sur console.firebase.google.com et connecte-toi avec ton compte Google (tu tapes ton mot de passe toi-même).
2. « Créer un projet », nom : boussole-metiers. Tu peux refuser Google Analytics. Reste sur l'offre **Spark (gratuite)** :
   ne clique jamais sur « Passer à Blaze » (offre payante).
3. Menu **Authentication** > Commencer > onglet « Mode de connexion » > active **Adresse e-mail/Mot de passe**.
   Puis onglet « Paramètres » > « Domaines autorisés » > ajoute `kelvoie.github.io`.
4. Menu **Firestore Database** > Créer une base de données > emplacement `eur3 (europe-west)` > « Démarrer en mode production ».
   Onglet « Règles » : remplace tout par le contenu de `outils/firestore.rules`, puis « Publier ».
5. Roue crantée > Paramètres du projet > « Vos applications » > icône `</>` (Web) > nom : site > Enregistrer.
   Firebase affiche un bloc `const firebaseConfig = { apiKey: ..., ... }`.
6. Copie les valeurs entre accolades dans `firebase-config.js` à la place de `null`, puis fais la checklist sécurité ci-dessous :
   `window.BM_FIREBASE={apiKey:"...",authDomain:"...",projectId:"...",storageBucket:"...",messagingSenderId:"...",appId:"..."};`
   Ces valeurs ne sont pas secrètes (elles sont visibles par tous les visiteurs, c'est normal) : la sécurité vient des règles de l'étape 4.

Pour voir les comptes créés ou en supprimer un : Authentication > Utilisateurs.

## Recevoir un e-mail à chaque inscription (privé, gratuit)

Le script tourne dans ton compte Google, pas sur le site : aucun visiteur ne peut y accéder.

1. Va sur script.google.com avec **le même compte Google que Firebase** > Nouveau projet > nom : Alerte inscriptions Kelvoie.
2. Roue crantée > coche « Afficher le fichier manifeste appsscript.json ». Remplace son contenu par `outils/appsscript.json`.
3. Dans `Code.gs`, colle `outils/alerte_inscriptions.gs`, puis écris l'ID de ton projet Firebase et ton adresse e-mail
   en haut. **Fais-le seulement là-bas, jamais dans les fichiers du site** (ils sont publics).
4. Choisis la fonction `installer` > Exécuter > accepte les autorisations. Tu reçois un e-mail de test.
5. Ensuite, chaque inscription arrive par e-mail en 5 minutes environ. Regarde les spams la première fois.

Ne partage ce projet Apps Script avec personne et ne le déploie jamais en « application Web ».
Les adresses reçues sont des données personnelles : pas de publicité ni de transmission sans l'accord des personnes.
Si quelqu'un demande à être effacé, supprime son compte dans Firebase et l'e-mail d'alerte.

## Protection contre la copie

- `LICENSE` : tous droits réservés. Si quelqu'un republie le site, tu peux demander son retrait à son hébergeur.
- `app.js` refuse de fonctionner ailleurs que sur l'adresse officielle. Si l'adresse du site change, mets à jour
  la liste au début de `app.js`, sinon le site s'affichera comme une copie.
- Limite : le navigateur doit recevoir le code pour afficher le site, donc une copie reste techniquement possible.

## Sécurité maximale : la checklist (à faire une fois)

Ce qui est déjà en place dans le code :
- Les mots de passe ne passent jamais par le site : Firebase les stocke chiffrés (scrypt). Ni toi ni personne ne peut les lire.
- La base est fermée par défaut. Un compte ne peut lire, écrire et supprimer que son propre document,
  et il doit avoir validé son e-mail pour écrire : ça empêche les faux comptes de remplir la base.
- Chaque document est limité à 3 champs et 70 000 caractères, et la date d'écriture est fixée par le serveur.
- Mot de passe d'au moins 10 caractères avec lettres et chiffres, qui ne contient pas l'e-mail.
- Les messages d'erreur ne disent jamais si une adresse a un compte (on ne peut pas « deviner » les inscrits).
- Suppression du compte : il faut retaper son mot de passe. Déconnexion : les favoris sont effacés de l'appareil.
- Politique de sécurité du navigateur (CSP) dans `index.html` : la page refuse tout script qui ne vient pas
  du site ou de Google (Firebase, reCAPTCHA). Si on ajoute un jour un service externe, il faudra l'y ajouter.

Ce que toi seul peux faire (le plus important en premier) :
1. **Double authentification sur ton compte Google et sur ton compte GitHub.** C'est la vraie clé du coffre :
   avec ton compte Google, on accède à Firebase ; avec GitHub, on modifie le site.
   Google : myaccount.google.com > Sécurité > Validation en deux étapes (ou une clé d'accès).
   GitHub : Settings > Password and authentication > Two-factor authentication.
2. **Protection contre l'énumération des e-mails** : Authentication > Paramètres > « Protection contre l'énumération
   des adresses e-mail » : vérifie qu'elle est activée.
3. **App Check : volontairement non activé.** Sur un site web, il utilise reCAPTCHA (Google). La CNIL demande le consentement
   pour reCAPTCHA et conseille une autre solution. Protections en place : limites de Firebase, e-mail vérifié obligatoire, règles Firestore.
   **Une fois par an** : supprimer les comptes sans connexion depuis 2 ans (promis dans la page Confidentialité), dans Authentication ET dans Firestore.
4. **Restreindre la clé API** : console.cloud.google.com > ton projet > API et services > Identifiants > « Browser key » >
   Restrictions relatives aux applications : Sites web > ajoute `https://kelvoie.github.io/*`
   (et `http://localhost:8765/*` si tu testes sur ton ordinateur).
5. **Rester sur l'offre Spark** : sans carte bancaire, aucune facture possible, même en cas d'attaque (Firebase coupe juste
   le service jusqu'au lendemain si les quotas gratuits sont dépassés).
6. Une fois par an : Authentication > Utilisateurs, pour repérer des comptes suspects (des centaines créés d'un coup).

Rien n'est inviolable à 100 %, mais avec tout ça, il n'y a presque rien à voler (des e-mails, des listes d'écoles et des résultats de test)
et voler ces données est très difficile.

## Pictogrammes des réponses

Le fichier `picto.js` contient un emoji par réponse, dans l'ordre des réponses de chaque question. Si tu changes le texte d'une question ou le nombre de ses réponses, mets aussi `picto.js` à jour : sinon le site affiche simplement A, B, C à la place des emojis.

## Après chaque modification

Dans `index.html`, change le numéro `?v=…` derrière les fichiers `.js` (par exemple la date et l'heure) : les visiteurs reçoivent alors la nouvelle version tout de suite.
