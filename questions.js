// QUESTIONS ET SECTEURS — tu peux modifier les textes ici.
// Voir l'explication des points juste en dessous des secteurs.
const S={BTP:"BTP & travaux publics",SAN:"Santé & soin",IND:"Industrie & mécanique",COM:"Commerce & vente",SOC:"Social & éducation",SPO:"Sport",NUM:"Numérique & tech",TRA:"Transport & logistique",HOT:"Hôtellerie, restauration & tourisme",MER:"Mer, pêche & énergies marines",ENV:"Environnement, agriculture & animaux",ART:"Artisanat, métiers d'art & beauté",DRO:"Droit & justice",FIN:"Banque, finance & comptabilité",SEC:"Sécurité, défense & secours",MED:"Communication, médias & culture",SCI:"Sciences & recherche",ADM:"Administration, RH & service public"};
const SD={BTP:"Tu aimes le concret, voir un ouvrage sortir de terre et avancer en équipe sur le terrain.",SAN:"Tu as besoin d'être utile, au contact direct des personnes.",IND:"Tu aimes comprendre comment les choses fonctionnent, les réparer et les améliorer.",COM:"Tu as le contact facile, tu aimes convaincre et viser des objectifs.",SOC:"Tu veux accompagner, transmettre et aider les gens à avancer.",SPO:"Tu as besoin de bouger et tu aimes faire progresser les autres.",NUM:"Tu aimes résoudre des problèmes et travailler avec la technologie.",TRA:"Tu aimes le mouvement, la route et l'organisation des flux.",HOT:"Tu aimes recevoir, faire plaisir et travailler dans le rythme.",MER:"Tu te sens bien près de l'eau, tu aimes le grand large, le concret et la vie d'équipage.",ENV:"Tu as besoin de nature, de grand air et de sens dans ton travail.",ART:"Tu as de l'or dans les mains et l'envie de créer de belles choses.",DRO:"Tu as le sens de la justice, tu aimes argumenter et comprendre les règles.",FIN:"Tu es à l'aise avec les chiffres et tu aimes que tout soit juste.",SEC:"Tu veux protéger les autres et tu gardes ton sang-froid.",MED:"Tu as besoin de créer, de raconter et de t'exprimer.",SCI:"Tu es curieux, tu veux comprendre le monde et chercher des réponses.",ADM:"Tu es organisé, fiable, et tu aimes que les choses tournent bien."};

// ─────────────────────────────────────────────────────────────────────────────
// BANQUE DE QUESTIONS
//   s     : partie du test (affichée au-dessus de la question)
//   q     : la question        h : petite aide (facultatif)
//   multi : true = plusieurs réponses possibles, false = une seule
//   modes : parcours concernés : st = Stage, pb = Après le bac, m = Master
//   o     : réponses ["texte", {points}]
// Points : M Manuel, A Analytique, O Organisateur, R Relationnel, C Créatif,
//          codes secteurs (BTP, SAN, IND, COM, SOC, SPO, NUM, TRA, HOT, MER, ENV, ART, DRO, FIN, SEC, MED, SCI, ADM),
//   b:1   : question de la série B        off:1 : question retirée (gardée pour relire les anciens résultats)
//   sauf  : parcours où elle n'est plus posée (voir questions3.js, qui contient aussi Master et Erasmus)
//   IMPORTANT : ne supprime et ne déplace jamais une question, ajoute les nouvelles à la fin de questions2.js.
//          L niveau d'études (1 court, 2 bac+2/3, 3 bac+5), ALT alternance, PREPA envie de prépa.
// Un nombre négatif enlève des points.
// ─────────────────────────────────────────────────────────────────────────────
const QB=[
// ═══ TES MATIÈRES ═══
{s:"Tes matières",modes:"st pb",multi:true,q:"Les matières que tu aimes vraiment",h:"Choisis-en autant que tu veux.",o:[
["Mathématiques",{A:2,SCI:1,NUM:1,FIN:1}],["Physique-chimie",{A:2,SCI:2,IND:1}],["SVT, biologie",{SCI:2,SAN:2,ENV:1}],["Français, littérature",{MED:2,C:1,R:1}],["Histoire-géographie",{MED:1,DRO:1,ADM:1,A:1}],["Langues vivantes",{R:1,COM:1,HOT:1,MED:1}],["Philosophie",{A:2,DRO:1,SOC:1}],["SES, économie",{FIN:2,COM:1,ADM:1}],["Technologie, sciences de l'ingénieur",{IND:2,M:1,BTP:1}],["Informatique, NSI",{NUM:3,A:1}],["Arts plastiques",{C:3,ART:1,MED:1}],["Musique",{C:2,MED:2}],["EPS, sport",{SPO:3,M:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Les matières où tu as tes meilleures notes",h:"Pas forcément celles que tu préfères.",o:[
["Mathématiques",{A:2,NUM:1,FIN:1}],["Physique-chimie",{SCI:1,IND:1,A:1}],["SVT, biologie",{SAN:1,SCI:1,ENV:1}],["Français",{MED:1,DRO:1}],["Histoire-géographie",{DRO:1,ADM:1}],["Langues vivantes",{COM:1,HOT:1,R:1}],["Matières techniques ou professionnelles",{M:2,IND:1,BTP:1}],["Arts, musique",{C:2}],["EPS",{SPO:2}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Les matières que tu fuis",h:"Celles qui te pèsent vraiment.",o:[
["Mathématiques",{A:-1,FIN:-1,NUM:-1,SCI:-1}],["Français, rédaction",{MED:-1,DRO:-1}],["Langues vivantes",{COM:-1,HOT:-1}],["Sciences (physique, SVT)",{SCI:-1,SAN:-1}],["Sport",{SPO:-2}],["Histoire-géo",{DRO:-1,ADM:-1}],["Aucune en particulier",{}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Ta filière ou tes spécialités",h:"Coche tout ce qui te correspond (lycée général, techno ou pro).",o:[
["Spé maths",{A:1,NUM:1,FIN:1,SCI:1}],["Spé physique-chimie",{SCI:2,IND:1}],["Spé SVT",{SAN:2,SCI:1,ENV:1}],["Spé SES",{FIN:1,COM:1,ADM:1}],["Spé HGGSP",{DRO:1,ADM:1,MED:1}],["Spé HLP (humanités, littérature, philo)",{MED:1,SOC:1,DRO:1}],["Spé langues (LLCER, AMC)",{R:1,COM:1,MED:1}],["Spé NSI",{NUM:3}],["Spé sciences de l'ingénieur",{IND:2,BTP:1}],["Spé arts",{C:2,MED:1,ART:1}],["Spé éducation physique (EPPCS)",{SPO:2}],["Spé biologie-écologie (lycée agricole)",{ENV:2,SCI:1}],["Bac STI2D",{IND:2,BTP:1,NUM:1}],["Bac STMG",{COM:1,FIN:1,ADM:1}],["Bac ST2S",{SAN:2,SOC:2}],["Bac STL",{SCI:2}],["Bac STD2A",{C:2,ART:1}],["Bac STAV",{ENV:3}],["Bac STHR",{HOT:3}],["Bac pro ou CAP",{M:2}],["Je suis au collège",{}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"En classe, ce que tu préfères faire",o:[
["Les TP et les expériences",{SCI:1,M:1,A:1}],["Les exposés à l'oral",{R:2,COM:1}],["Rédiger, argumenter",{MED:1,DRO:1}],["Résoudre des exercices difficiles",{A:2}],["Les travaux de groupe",{R:1,O:1}],["Les projets créatifs",{C:2}],["Les sorties et le terrain",{ENV:1,M:1}]]},
{s:"Tes matières",modes:"st pb",multi:true,q:"Ce que tu aimerais apprendre, même si ce n'est pas au programme",o:[
["Le droit, les lois",{DRO:3}],["La médecine, le corps humain",{SAN:3}],["La programmation",{NUM:3}],["L'architecture, la construction",{BTP:2,C:1}],["La psychologie",{SAN:1,SOC:2,R:1}],["La cuisine, la pâtisserie",{HOT:3}],["La mécanique, les moteurs",{IND:2,M:1}],["Le commerce, le marketing",{COM:2}],["Le cinéma, la photo",{MED:3}],["L'agriculture, les animaux",{ENV:3}],["La finance, la gestion",{FIN:2,O:1}],["Les premiers secours",{SEC:2,SAN:1}],["La mode, le design",{ART:2,C:1}],["L'astronomie, la recherche",{SCI:3}],["L'enseignement, la pédagogie",{SOC:3}],["La mer, la navigation, la pêche",{MER:3}],["Les trains, les avions, les transports",{TRA:3}]]},
{s:"Tes matières",modes:"st pb",multi:false,q:"Face à un exercice de maths compliqué…",o:[
["J'adore, je ne lâche pas tant que je n'ai pas trouvé",{A:3,SCI:1,NUM:1}],["Je cherche un moment puis je demande de l'aide",{A:1,R:1}],["Je préfère quand c'est appliqué à du concret",{M:1,IND:1,FIN:1}],["Les maths, ce n'est pas mon truc",{A:-1,C:1}]]},
// ═══ TES LOISIRS ═══
{s:"Tes loisirs",multi:true,q:"Le week-end, tu aimes…",o:[
["Faire du sport",{SPO:2,M:1}],["Jouer aux jeux vidéo",{NUM:2}],["Bricoler, réparer, mécaniquer",{M:2,IND:1,BTP:1}],["Dessiner, écrire, faire de la musique",{C:2,MED:1}],["Cuisiner, pâtisser",{HOT:2,ART:1}],["Sortir avec tes amis",{R:2}],["Faire du bénévolat",{SOC:2,R:1}],["Être dans la nature, avec des animaux",{ENV:2}],["Lire",{A:1,MED:1}],["Travailler (petit boulot)",{COM:1,O:1}],["Créer du contenu pour les réseaux",{MED:2,C:1,COM:1}],["Faire du shopping, suivre la mode",{COM:1,ART:1}],["Être au bord de l'eau : bateau, pêche, plongée",{MER:3}],["Rouler, piloter, voir passer trains et avions",{TRA:2,IND:1}]]},
{s:"Tes loisirs",modes:"st pb",multi:true,q:"Entre deux cours ou à la pause, tu es plutôt…",o:[
["À discuter avec plein de monde",{R:2}],["Avec ton petit groupe d'amis",{R:1}],["À finir tes devoirs ou réviser",{O:1,A:1}],["À jouer au foot, au basket…",{SPO:2}],["À lire, dessiner ou écouter de la musique",{C:1,A:1}],["À aider un camarade",{SOC:1,R:1}],["À organiser la prochaine sortie",{O:2}],["Sur ton téléphone",{}]]},
{s:"Tes loisirs",multi:true,q:"Les vidéos ou contenus que tu regardes le plus",o:[
["High-tech, informatique",{NUM:2}],["Sciences, vulgarisation",{SCI:2,A:1}],["Sport",{SPO:2}],["Cuisine",{HOT:2}],["Mode, beauté",{ART:2,COM:1}],["Histoire, géopolitique",{DRO:1,ADM:1,MED:1}],["Enquêtes, faits divers",{SEC:1,DRO:2}],["Bricolage, DIY",{M:2,BTP:1}],["Business, argent, investissement",{FIN:2,COM:1}],["Gaming",{NUM:1}],["Voyages",{HOT:1,TRA:1}],["Santé, bien-être",{SAN:2}],["Nature, animaux",{ENV:2}],["Cinéma, séries",{MED:2}],["Voitures, motos, avions",{IND:2,TRA:1}],["Mer, bateaux, océans",{MER:2}]]},
{s:"Tes loisirs",multi:true,q:"Tes types de jeux préférés (vidéo ou société)",o:[
["Stratégie, gestion",{O:2,A:1,FIN:1}],["Construction (Minecraft…)",{BTP:1,C:1,NUM:1}],["Simulation (conduite, avion, ferme…)",{TRA:2,ENV:1}],["Aventure, histoire",{MED:1,C:1}],["Jeux de sport",{SPO:1}],["Réflexion, énigmes",{A:2}],["Jeux en équipe, coopération",{R:1}],["Je ne joue pas",{}]]},
{s:"Tes loisirs",multi:true,q:"Le sport, pour toi…",o:[
["Un sport collectif",{R:1,SPO:1}],["Un sport individuel, la compétition",{SPO:1}],["Les sports de plein air ou extrêmes",{ENV:1,SEC:1,M:1}],["Un sport de combat",{SEC:2}],["La danse, la gym",{MED:1,SPO:1}],["Je ne fais pas de sport",{SPO:-1}]]},
{s:"Tes loisirs",multi:true,q:"Tes engagements, en dehors des cours",o:[
["Délégué de classe, conseil de vie lycéenne",{O:1,R:1,ADM:1}],["Club de théâtre, musique, cinéma",{MED:2}],["Association humanitaire ou solidaire",{SOC:2}],["Jeunes sapeurs-pompiers, secourisme",{SEC:3,SAN:1}],["Scouts, animation",{ENV:1,O:1,SOC:1}],["Club de sport",{SPO:1}],["Club robotique, code, sciences",{NUM:2,IND:1}],["Aucun pour l'instant",{}]]},
{s:"Tes loisirs",multi:true,q:"Ce que tu lis",o:[
["Des romans",{MED:1,C:1}],["Des mangas, des BD",{C:1,ART:1}],["Des documentaires, de la science",{SCI:1,A:1}],["De l'histoire, des biographies",{MED:1}],["L'actualité",{DRO:1,MED:1}],["Du business, du développement personnel",{COM:1,FIN:1}],["Je lis peu",{M:1}]]},
{s:"Tes loisirs",multi:true,q:"Ce que tu as déjà créé ou aimerais créer",o:[
["Des vidéos, du montage",{MED:2}],["De la musique",{MED:1,C:2}],["Des dessins, illustrations",{C:2,ART:1}],["Des objets (bois, couture, bijoux…)",{ART:2,M:1}],["Un site web, une appli, un jeu",{NUM:3}],["Des recettes",{HOT:2}],["La déco d'une pièce",{ART:1,C:1}],["Une petite entreprise, un projet à vendre",{COM:2,O:1}],["Rien de spécial",{}]]},
{s:"Tes loisirs",multi:true,q:"Tu reçois un objet neuf (console, enceinte…)",o:[
["Je regarde comment il est fait à l'intérieur",{IND:2,M:1,A:1}],["Je lis la notice en entier",{A:1,O:1}],["Je le personnalise tout de suite",{C:2}],["Je le montre à tout le monde",{R:1,COM:1}]]},
{s:"Tes loisirs",multi:true,q:"Le job d'été qui te tenterait",o:[
["Animateur en colo",{SOC:2,R:1}],["Serveur, barman",{HOT:2}],["Vendeur",{COM:2}],["Vendanges, travail à la ferme",{ENV:2,M:1}],["Surveillant de baignade",{SPO:2,SEC:1}],["Baby-sitting",{SOC:2}],["Livreur",{TRA:2}],["Aide sur un chantier",{BTP:2}],["Stage dans un bureau",{ADM:1,O:1}],["Dans un labo ou une entreprise tech",{SCI:1,NUM:1}],["Aide sur un port ou chez un ostréiculteur",{MER:3,M:1}],["Aider un apiculteur ou un maraîcher",{ENV:2,M:1}]]},
// ═══ TA PERSONNALITÉ ═══
{s:"Ta personnalité",multi:true,q:"Quand tu perds complètement la notion du temps, tu es en train de…",h:"Pense à un moment récent où tu n'as pas vu les heures passer.",o:[
["Fabriquer, réparer ou bricoler de tes mains",{M:3,BTP:1,IND:1,ART:1}],["Discuter longtemps avec quelqu'un, l'aider à y voir clair",{R:3,SOC:1,SAN:1}],["Chercher à comprendre comment un truc marche",{A:3,SCI:2,NUM:1}],["Créer : dessiner, écrire, filmer, cuisiner, jouer de la musique",{C:3,MED:2,ART:1}],["Faire du sport, bouger",{M:2,SPO:3}],["Débattre, défendre une idée",{R:1,A:2,DRO:3}]]},
{s:"Ta personnalité",multi:true,q:"Ce que tes proches viennent te demander",o:[
["Un coup de main pour bricoler, déménager",{M:2,BTP:2}],["Un conseil, une écoute quand ça ne va pas",{R:2,SOC:2,SAN:1}],["De gérer des papiers, un budget",{O:2,A:1,ADM:2,FIN:2}],["De réparer l'ordi, le téléphone",{A:2,NUM:3}],["De comprendre un contrat, un courrier officiel",{A:2,DRO:3}],["Ton avis sur une déco, une photo, un texte",{C:2,MED:2}],["D'organiser une fête, un voyage",{O:2,HOT:1}]]},
{s:"Ta personnalité",multi:true,q:"Tes trois plus grandes qualités",h:"Choisis-en trois maximum.",o:[
["Patient",{SOC:1,SAN:1,R:1}],["Curieux",{SCI:1,A:1}],["Organisé",{O:2,ADM:1}],["Créatif",{C:2}],["Sociable",{R:2,COM:1}],["Sportif, endurant",{SPO:1,M:1}],["Minutieux",{A:1,ART:1,IND:1}],["Persuasif",{COM:2,DRO:1}],["Courageux",{SEC:2}],["Calme sous pression",{SEC:1,SAN:1}],["Débrouillard",{M:1,BTP:1}],["Logique",{A:2,NUM:1}]]},
{s:"Ta personnalité",multi:true,q:"Le compliment qui te ferait le plus plaisir",o:[
["« Tu as des doigts en or »",{M:2,ART:1,BTP:1}],["« Sans toi, rien n'aurait été organisé »",{O:3,ADM:1}],["« Tu m'as vraiment aidé »",{R:3,SOC:1,SAN:1}],["« C'est brillant, je n'y aurais jamais pensé »",{A:2,C:1,SCI:1,NUM:1}],["« C'est magnifique, c'est toi qui l'as fait ? »",{C:3,ART:1,MED:1}],["« Tu as su garder ton sang-froid »",{SEC:2,SAN:1,O:1}]]},
{s:"Ta personnalité",multi:true,q:"Dans un travail de groupe, tu es celui ou celle qui…",o:[
["Prend les choses en main",{O:3}],["Trouve les idées",{C:2}],["Met tout le monde d'accord",{R:2}],["Fait le travail concret",{M:2}],["Vérifie que tout est juste",{A:2,ADM:1}]]},
{s:"Ta personnalité",multi:true,q:"Devant un meuble en kit à monter…",o:[
["Je me lance, je comprends en faisant",{M:2,BTP:1}],["Je lis toute la notice avant",{A:2,IND:1}],["Je répartis les tâches",{O:2,R:1}],["Je l'adapte pour qu'il soit plus beau ou pratique",{C:2,ART:1}],["Je vérifie d'abord qu'il ne manque aucune pièce",{A:1,O:1,FIN:1,ADM:1}]]},
{s:"Ta personnalité",multi:true,q:"Dans une équipe, ce qui t'agace le plus",o:[
["Les réunions qui n'en finissent pas",{M:2,BTP:1}],["Le désordre, le travail mal préparé",{O:2,A:1,ADM:1}],["Les conflits, quand on ne s'écoute pas",{R:2,SOC:1}],["La routine",{C:2,MED:1,COM:1}],["L'injustice, les règles pas respectées",{DRO:2,SEC:2,R:1}]]},
{s:"Ta personnalité",multi:true,q:"Tu apprends le mieux…",o:[
["En faisant, en essayant",{M:2}],["En lisant, en prenant des notes",{A:2,DRO:1,SCI:1}],["Quand quelqu'un m'explique en face",{R:2}],["En observant et en reproduisant à ma façon",{C:2,ART:1}],["Avec des vidéos et des tutos",{NUM:1}]]},
{s:"Ta personnalité",multi:true,q:"Une personne mécontente se présente devant toi…",o:[
["Je l'écoute et je la calme",{R:2,HOT:1,SAN:1}],["Je cherche la solution technique",{A:2,IND:1,NUM:1}],["Je trouve un arrangement qui convient à tous",{COM:2,O:1}],["Je lui explique calmement la règle et ses droits",{DRO:2,ADM:2,A:1}]]},
{s:"Ta personnalité",multi:true,q:"En cas d'urgence (accident, malaise)…",o:[
["Je fonce aider, je garde mon calme",{SEC:2,SAN:2}],["J'appelle les secours et j'organise",{O:2,SEC:1}],["Je rassure les personnes autour",{R:2,SOC:1}],["Je suis vite paniqué",{SEC:-1}]]},
{s:"Ta personnalité",multi:true,q:"La précision, pour toi, c'est…",o:[
["Un geste parfait, au millimètre",{M:2,ART:2,IND:1,SAN:1}],["Des chiffres et des documents sans erreur",{A:2,O:1,FIN:2,ADM:1}],["Un raisonnement rigoureux",{A:2,SCI:2,DRO:1}],["Moins important que la vue d'ensemble",{O:2,COM:1}]]},
{s:"Ta personnalité",multi:true,q:"Tu reçois 1 000 € à dépenser pour toi. Tu achètes…",o:[
["Des outils, du matériel de qualité",{M:2,ART:1,IND:1,BTP:1}],["Des livres, une formation",{A:2,SCI:1,DRO:1}],["Un voyage, des sorties",{R:2,HOT:1,TRA:1}],["Un appareil photo, un instrument, un logiciel créatif",{C:2,MED:2}],["Tu les places, tu les fais fructifier",{FIN:3,A:1}],["De quoi lancer un petit projet",{O:1,COM:2,C:1}],["Un ordinateur puissant",{NUM:2}]]},
{s:"Ta personnalité",multi:true,q:"En vacances, ce que tu préfères",o:[
["Bouger : rando, sport, grands espaces",{M:2,ENV:1,SPO:2}],["Visiter, comprendre l'histoire des lieux",{A:1,C:1,MED:1,SCI:1}],["Rencontrer du monde, bien manger",{R:2,HOT:2,COM:1}],["Préparer l'itinéraire et le budget au millimètre",{O:2,TRA:1,FIN:1}],["Me reposer, lire, créer",{C:1}],["Être en mer : nager, naviguer, pêcher",{MER:2,M:1}]]},
// ═══ TON FUTUR TRAVAIL ═══
{s:"Ton futur travail",multi:true,q:"Dans 10 ans, un mardi à 10 h, tu es plutôt…",h:"Laisse venir les premières images.",o:[
["Dehors, sur un chantier ou sur le terrain",{BTP:3,ENV:1,M:1}],["À piloter des projets, entre bureau et réunions",{O:2,ADM:1,COM:1,FIN:1}],["Auprès de personnes que tu soignes ou accompagnes",{SAN:2,SOC:2,R:2}],["En tenue, prêt à intervenir",{SEC:3,M:1}],["En labo ou devant des données",{SCI:3,A:2,NUM:1}],["Dans un atelier, une cuisine ou un studio",{ART:2,HOT:1,MED:2,C:1}],["Devant une classe ou un groupe",{SOC:2,R:1}],["En déplacement, sur la route ou dans les airs",{TRA:3}],["En mer, sur un bateau ou dans un port",{MER:3}]]},
{s:"Ton futur travail",multi:true,q:"Tes lieux de travail idéaux",o:[
["Un bureau",{ADM:1,FIN:1,NUM:1}],["En extérieur",{ENV:2,BTP:1}],["Un atelier",{M:2,ART:1,IND:1}],["Un hôpital, un cabinet",{SAN:3}],["Une école",{SOC:2}],["Un magasin",{COM:2}],["Un laboratoire",{SCI:2}],["Un studio, une scène",{MED:2}],["Un véhicule (camion, train, avion)",{TRA:2}],["Un chantier",{BTP:2}],["Un hôtel, un restaurant",{HOT:2}],["Une usine",{IND:2}],["Chez moi, en télétravail",{NUM:1,C:1}],["La mer, un port, un bateau",{MER:3}]]},
{s:"Ton futur travail",multi:true,q:"Tu aimerais travailler avec…",o:[
["Des enfants, des jeunes",{SOC:2}],["Des malades, des personnes âgées",{SAN:2}],["Des clients",{COM:2}],["Des machines",{IND:2}],["Des ordinateurs",{NUM:2}],["Des animaux, des plantes",{ENV:2}],["Des chiffres",{FIN:2}],["Des textes, des lois",{DRO:2}],["Des matériaux (bois, métal, tissu…)",{BTP:1,ART:1,M:1}],["Des personnes en danger",{SEC:2}],["Des sportifs",{SPO:2}],["Des artistes, des créatifs",{MED:2}],["Un équipage, la mer et ses produits",{MER:2}],["Des véhicules, des avions, des trains",{TRA:2,IND:1}]]},
{s:"Ton futur travail",multi:true,q:"Les écrans au travail…",o:[
["Le moins possible, je veux bouger",{M:2,BTP:1,ENV:1,SPO:1,SEC:1}],["Moitié terrain, moitié écran",{O:1,BTP:1,IND:1,TRA:1}],["Ça va si je parle aux gens à côté",{R:1,COM:2,ADM:1}],["Toute la journée ne me dérange pas",{NUM:3,A:1,FIN:1}]]},
{s:"Ton futur travail",multi:false,q:"L'effort physique dans ton métier",o:[
["J'en veux, j'aime me dépenser",{M:2,BTP:1,SPO:1,SEC:1,MER:1}],["Un peu, ça me va",{M:1}],["Je préfère un travail assis",{A:1,ADM:1,NUM:1}]]},
{s:"Ton futur travail",multi:false,q:"Le contact avec le public",o:[
["Toute la journée, c'est ce qui me plaît",{R:2,COM:1,HOT:1,SAN:1}],["De temps en temps",{O:1}],["Le moins possible",{A:1,IND:1,NUM:1}]]},
{s:"Ton futur travail",multi:true,q:"Tu te vois plutôt…",o:[
["Dans une grande entreprise",{COM:1,FIN:1,IND:1,NUM:1}],["Dans une petite équipe, une PME",{M:1,BTP:1,ART:1}],["Dans le service public",{ADM:2,SEC:1,SOC:1,SAN:1}],["À mon compte, indépendant",{C:1,COM:1,ART:1}],["Dans une association, une ONG",{SOC:1,ENV:1}],["Dans une exploitation ou une entreprise familiale",{ENV:1,MER:1,ART:1}]]},
{s:"Ton futur travail",multi:false,q:"Être responsable de la sécurité d'autres personnes…",h:"Sur un chantier, sur la route, en intervention, à l'hôpital…",o:[
["Ça me motive",{O:2,SEC:2,BTP:1,SAN:1,TRA:1}],["Ça me va si je suis bien formé",{O:1,SEC:1}],["Je préfère ne pas porter ça",{C:1,A:1}]]},
{off:1,s:"Ton futur travail",multi:false,q:"Les animaux, les plantes, la nature…",o:[
["C'est au cœur de ma vie",{ENV:3,MER:1,M:1}],["J'aime bien",{ENV:1}],["Ça ne me manque pas",{}]]},
{s:"Ton futur travail",multi:true,q:"Le rythme qui te conviendrait",o:[
["Des journées régulières, la semaine",{ADM:1,FIN:1,SOC:1,NUM:1}],["Soirs, nuits, week-ends, ça ne me gêne pas",{HOT:2,SAN:2,SEC:2}],["Beaucoup de déplacements",{BTP:2,TRA:2,COM:1}],["Choisir mes horaires moi-même",{ART:2,MED:1,COM:1,C:1}]]},
{s:"Ton futur travail",multi:true,q:"Ce qui compte le plus pour toi dans un métier",h:"Choisis-en trois maximum.",o:[
["Être utile aux autres",{SOC:2,SAN:2,R:1}],["Bien gagner ma vie",{FIN:2,COM:1}],["Créer, m'exprimer",{C:2,MED:1,ART:1}],["La sécurité de l'emploi",{ADM:2,SEC:1}],["La liberté, l'autonomie",{C:1,COM:1}],["Être reconnu, avoir du prestige",{DRO:1,FIN:1,SCI:1}],["Protéger la planète",{ENV:3}],["L'action, l'adrénaline",{SEC:2,SPO:1}],["Apprendre toute ma vie",{SCI:1,A:1,NUM:1}]]},
{off:1,s:"Ton futur travail",multi:false,q:"Dans ton futur travail, l'argent…",o:[
["Je veux un salaire qui monte avec mes résultats",{COM:2,FIN:1,O:1}],["Je préfère un emploi sûr",{ADM:2,SEC:1,SAN:1,SOC:1}],["Compte moins que le sens",{SOC:2,ENV:2,R:1}],["Je veux construire quelque chose à moi",{COM:1,ART:2,O:1,C:1}]]},
{s:"Ton futur travail",multi:true,q:"À la fin de ta carrière, tu aimerais être fier…",o:[
["Des ouvrages que tu peux montrer",{BTP:3,M:1}],["Des personnes que tu as aidées ou formées",{SOC:2,SAN:2,R:2}],["D'une entreprise ou d'une équipe bâtie",{COM:2,O:2}],["De découvertes, de problèmes résolus",{SCI:2,NUM:1,IND:1,A:1}],["De créations ou d'un savoir-faire reconnus",{ART:2,HOT:1,MED:2,C:2}],["D'avoir protégé ou défendu des gens",{SEC:2,DRO:2,R:1}]]},
{s:"Ton futur travail",multi:true,q:"Tu préfères travailler…",o:[
["Seul, concentré sur ma tâche",{A:1,ART:1,NUM:1}],["En binôme",{R:1}],["Dans une grande équipe",{R:1,O:1,BTP:1,SAN:1}],["En menant une équipe",{O:2}]]},
{s:"Ton futur travail",multi:true,q:"Ce qui te ferait fuir un métier",h:"Coche tout ce que tu ne supporterais pas.",o:[
["Le sang, les hôpitaux",{SAN:-2}],["Les chiffres toute la journée",{FIN:-2}],["Le froid et la pluie dehors",{BTP:-1,ENV:-1,MER:-1}],["Les clients difficiles",{COM:-1,HOT:-1}],["Rester assis toute la journée",{ADM:-1,NUM:-1,M:1}],["Le danger",{SEC:-2,MER:-1}],["Les horaires décalés",{HOT:-1,SAN:-1}],["Être loin de chez moi plusieurs jours",{MER:-2,TRA:-1}],["Rien de tout ça",{}]]},
{s:"Ton futur travail",modes:"st pb",multi:false,q:"Les langues étrangères et les voyages dans ton métier",o:[
["Je veux voyager et parler d'autres langues",{TRA:1,HOT:1,COM:1,R:1}],["Un peu, de temps en temps",{}],["Je préfère rester près de chez moi",{ADM:1,SOC:1}]]},
// ═══ TES ÉTUDES ═══
{s:"Tes études",modes:"st pb",multi:false,q:"Pour te former, tu es prêt à…",o:[
["Une formation courte (1 à 2 ans)",{L:1}],["Deux ou trois ans (BTS, BUT, licence)",{L:2}],["Cinq ans ou plus (école, master)",{L:3}]]},
{s:"Tes études",modes:"st pb",multi:false,q:"Une classe prépa (2 ans très intensifs avant une grande école), ça te tente ?",h:"Prépas scientifiques, économiques ou littéraires.",o:[
["Oui, ça me motive",{PREPA:2,L:1,A:2}],["Pourquoi pas",{PREPA:1,A:1}],["Non merci",{}]]},
{s:"Tes études",modes:"st pb",multi:false,q:"Plutôt théorie ou pratique ?",o:[
["La pratique avant tout",{M:2}],["Un mélange des deux",{O:1}],["La théorie, comprendre en profondeur",{A:2,SCI:1}]]},
{s:"Tes études",modes:"st pb",multi:false,q:"Les concours et la compétition scolaire",o:[
["Ça me stimule",{A:1,O:1,L:1}],["Ça ne me fait pas peur",{}],["Je préfère éviter",{L:-1}]]},
{s:"Tes études",modes:"st pb",multi:false,q:"Te former en alternance (école + entreprise, payé), ça te tente ?",o:[
["Oui, c'est ce que je préfère",{ALT:2}],["Pourquoi pas",{ALT:1}],["Non, je préfère l'école à plein temps",{}]]},
// ═══ PARCOURS MASTER ═══
{s:"Tes études",modes:"m",multi:true,q:"Ta licence ou ton domaine d'études",h:"Choisis le ou les plus proches.",o:[
["Droit, science politique",{DRO:3,ADM:1}],["Économie, gestion, commerce",{FIN:2,COM:2}],["Maths, physique, informatique",{SCI:2,NUM:2,A:1}],["Biologie, santé, STAPS",{SAN:2,SCI:1,SPO:1}],["Lettres, langues, histoire, sciences humaines",{MED:2,SOC:2,R:1}],["Arts, communication, design",{MED:3,C:2}],["Sciences de l'ingénieur, technologie",{IND:2,BTP:1,NUM:1,A:1}],["Géographie, environnement, agronomie",{ENV:3,ADM:1}],["Sciences de la mer, océanographie",{MER:3,SCI:1}]]},
{s:"Tes études",modes:"m",multi:true,q:"Les cours de ta licence que tu as le plus aimés",o:[
["Les cours de méthode et d'analyse",{A:2}],["Les cours appliqués, les études de cas",{O:1,FIN:1}],["Les projets et stages",{O:1,M:1}],["Les cours de langues",{COM:1,R:1}],["Les cours théoriques poussés",{SCI:2,A:1}],["Les ateliers créatifs",{C:2,MED:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Dans 5 ans, tu te vois plutôt…",o:[
["Expert reconnu dans un domaine pointu",{A:3}],["Manager d'une équipe",{O:3}],["Conseiller des clients ou des décideurs",{R:2,A:1,COM:1,DRO:1}],["À la tête de ta propre structure",{O:1,C:2,COM:1}],["À chercher, publier et enseigner",{SCI:2,SOC:1,A:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Ce qui te motive le plus dans un projet",o:[
["Résoudre un problème complexe",{A:3,NUM:1,SCI:1}],["Faire bouger la société",{ADM:2,SOC:1,ENV:1,R:1}],["Convaincre et gagner",{COM:2,FIN:1,R:1}],["Créer quelque chose d'original",{C:3,MED:1}],["Voir un résultat concret, construit",{M:2,BTP:2,IND:1,MER:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Tu te vois travailler…",o:[
["Dans une grande entreprise privée",{COM:1,FIN:1,IND:1,NUM:1}],["Dans la fonction publique",{ADM:3,SOC:1,DRO:1}],["Dans une association ou une ONG",{ADM:1,SOC:1,R:1,ENV:1}],["En libéral ou à ton compte",{DRO:1,SAN:1,C:1}],["En laboratoire ou à l'université",{SCI:3}],["Sur le terrain : chantier, port, parc éolien, ferme",{BTP:1,MER:1,ENV:1,M:1}]]},
{s:"Ta personnalité",modes:"m",multi:false,q:"Ton rapport à l'écrit",o:[
["J'adore rédiger et argumenter",{DRO:2,MED:2,A:1}],["J'écris quand il le faut",{O:1}],["Je préfère les chiffres et les schémas",{A:2,FIN:1,NUM:1,SCI:1}],["Je préfère l'oral",{R:2,COM:1}]]},
{b:1,s:"Ta personnalité",modes:"m",multi:false,q:"Les chiffres et les modèles…",o:[
["J'aime modéliser et jongler avec",{A:3,FIN:2,SCI:1,NUM:1}],["C'est un outil, je m'en sers",{A:1}],["J'évite autant que possible",{R:1,C:1}]]},
{s:"Ton futur travail",modes:"m",multi:false,q:"Travailler à l'international, en anglais…",o:[
["Oui, tous les jours",{COM:2,R:1,ADM:1,HOT:1}],["Un peu, de temps en temps",{O:1}],["Non, je veux rester en France",{SOC:1,ADM:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Les sujets de société qui te touchent",o:[
["L'environnement et le climat",{ENV:3}],["La santé et le bien-être",{SAN:2,SPO:1}],["La justice et l'égalité",{DRO:2,ADM:1,SOC:1}],["L'éducation",{SOC:3}],["La technologie et l'innovation",{NUM:2,IND:1,SCI:1}],["La culture et les médias",{MED:3}],["L'économie, l'emploi",{FIN:1,COM:1,ADM:1}],["Les océans et le littoral",{MER:3}]]},
{b:1,s:"Ta personnalité",modes:"m",multi:true,q:"Dans un débat, tu es celui ou celle qui…",o:[
["Argumente et contredit",{DRO:2,A:1}],["Cherche des données pour trancher",{A:2,SCI:1,FIN:1}],["Met tout le monde d'accord",{R:2,O:1,ADM:1}],["Propose une idée inattendue",{C:2,MED:1,COM:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Le rythme de travail idéal",o:[
["Des pics intenses mais très bien payés",{FIN:2,DRO:1,COM:1,O:1}],["Stable, avec un vrai équilibre de vie",{ADM:2,SOC:1}],["Par projets, avec des déplacements",{BTP:1,ENV:1,COM:1,TRA:1}],["Libre, je m'organise moi-même",{C:1,MED:1,SAN:1}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Tes outils préférés",o:[
["Le code, les logiciels",{NUM:3,A:1}],["Le tableur, les budgets",{FIN:2,ADM:1,A:1}],["La parole, le téléphone",{R:2,COM:2}],["L'appareil photo, la caméra, le crayon",{C:2,MED:2}],["Les instruments de terrain et de mesure",{M:1,ENV:2,SCI:1,BTP:1}],["Les textes de loi",{DRO:3}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:false,q:"Diriger des gens…",o:[
["Oui, c'est mon objectif",{O:3}],["Plus tard, avec de l'expérience",{O:1}],["Je préfère rester expert",{A:2}]]},
{s:"Ton futur travail",modes:"m",multi:true,q:"Tu aimerais avant tout aider…",o:[
["Des patients ou des personnes fragiles",{SAN:2,SOC:1,R:2}],["Des entreprises à se développer",{COM:1,FIN:2,O:1}],["Des citoyens, une collectivité",{ADM:2,DRO:1}],["La planète",{ENV:3}],["Des élèves, des jeunes, des sportifs",{SOC:2,SPO:2}]]},
{s:"Ta personnalité",modes:"m",multi:true,q:"Face à un problème jamais vu…",o:[
["Je lis tout ce qui existe et j'analyse",{SCI:2,A:2}],["Je teste vite un prototype",{NUM:1,IND:1,C:1,M:1}],["Je réunis les bonnes personnes",{O:2,R:1}],["Je regarde ce que disent les règles",{DRO:2,ADM:1}]]},
{b:1,s:"Ton futur travail",modes:"m",multi:false,q:"Le salaire à la sortie du master",o:[
["C'est ma priorité",{FIN:2,COM:1,NUM:1,DRO:1}],["Important, mais le sens d'abord",{SOC:1,ENV:1,SAN:1}],["Secondaire",{SCI:1,MED:1,SOC:1}]]},
{s:"Tes études",modes:"m",multi:true,q:"Juste après le master, tu veux…",o:[
["Entrer directement en entreprise",{COM:1,FIN:1,IND:1}],["Passer un concours (fonction publique, enseignement, magistrature)",{ADM:2,DRO:1,SOC:1}],["Faire une thèse",{SCI:3}],["Créer ton entreprise",{COM:1,C:1,O:1}]]},
{s:"Tes études",modes:"m",multi:false,q:"Faire ton master en alternance (école + entreprise, payé), ça te tente ?",o:[
["Oui, c'est ce que je préfère",{ALT:2}],["Pourquoi pas",{ALT:1}],["Non, je préfère le temps plein",{}]]}
];
const PARTIES=["Tes matières","Actu et réseaux","Tes loisirs","Ta personnalité","Ton futur travail","Tes études","Ta licence","Tes expériences","Ta suite"];
const byMode=m=>QB.filter(q=>!q.off&&!(q.sauf||[]).includes(m)&&(q.modes||'st pb m').split(' ').includes(m)).map((q,n)=>[q,n]).sort((a,b)=>PARTIES.indexOf(a[0].s)-PARTIES.indexOf(b[0].s)||a[1]-b[1]).map(x=>x[0]);
