// TROISIÈME SÉRIE : questions adaptées à chaque public.
//   1. Après le bac (16-17 ans) : lycée, réseaux sociaux, actualité. Rien sur la famille ni la vie privée.
//   2. Master (20 questions)    : ce que l'étudiant a aimé pendant sa licence et ses stages.
//   3. Erasmus (20 questions)   : voyage, culture et pays. Le résultat propose des pays.
// Format : « + » devant la question = plusieurs réponses possibles, « - » = une seule.
//          Puis une réponse par ligne : emoji, texte | points (les mêmes que dans questions.js).
// IMPORTANT : pour ajouter des questions au test « Après le bac » ou « Master », écris un NOUVEAU bloc ajoute(…)
// après tous les autres, jamais au milieu : les résultats enregistrés retiennent le numéro des questions.
const lireQ=txt=>{const out=[];for(const l of txt.trim().split('\n').map(x=>x.trim()).filter(Boolean)){
  if(/^[+-] /.test(l)){out.push({q:l.slice(2),multi:l[0]==='+',o:[],e:[]});continue}
  const [t,p='']=l.split('|'),k=t.indexOf(' '),pts={};for(const x of p.split(',').filter(Boolean)){const [a,b]=x.split(':');pts[a]=+b}
  const q=out[out.length-1];q.e.push(t.slice(0,k));q.o.push([t.slice(k+1),pts])}return out};
const ajoute=(modes,s,txt)=>lireQ(txt).forEach((q,n)=>{const {e,...x}=q;QB.push({...x,s,modes,n3:1,...(n%2?{b:1}:{})});PICTO[q.q]=e.join(' ')});

/* ---------- 1. Après le bac : 16-17 ans ---------- */
ajoute('pb','Actu et réseaux',`
+ Sur les réseaux, la vidéo qui te fait arrêter de scroller
🔧 Quelqu'un qui répare un vieil objet|M:2,IND:1,ART:1
🩺 Une soignante qui raconte son métier|SAN:2
🍰 Une recette bluffante|HOT:2
🏋️ Un entraînement de sportif|SPO:2
🤖 Un test d'appli ou d'IA|NUM:2
⚖️ Un avocat qui explique une affaire|DRO:2
🐠 Des images sous-marines|MER:2
🏗️ Un chantier géant en accéléré|BTP:2
🔭 Une expérience scientifique|SCI:2,A:1
💶 Des conseils pour gérer son argent|FIN:2
+ Dans un grand événement sportif (Jeux olympiques, Coupe du monde), le rôle qui te plairait
🏃 Préparer les athlètes|SPO:3
🩹 Soigner les blessés|SAN:2
🎙️ Commenter les matchs|MED:2,R:1
🚌 Organiser le transport des équipes|TRA:2,O:1
🛡️ Assurer la sécurité du stade|SEC:2
🏟️ Construire le stade|BTP:2
🤝 Accueillir les visiteurs|HOT:2,R:1
📊 Gérer le budget|FIN:2
+ Si tu lançais ta chaîne ou ton compte, tu parlerais de…
🎮 Jeux vidéo et nouvelles technologies|NUM:2
👗 Mode, beauté ou déco|ART:2,C:1
🌱 Nature, animaux, jardin|ENV:2
📚 Conseils pour réussir ses cours|SOC:2
🧠 Sciences et découvertes|SCI:2
🗞️ Actualité expliquée simplement|MED:2,ADM:1
🛍️ Bons plans et tests de produits|COM:2
🚗 Voitures, motos, camions|TRA:1,IND:2
🙈 Je préfère rester derrière l'écran|A:1
+ Ton lycée veut agir pour le climat. Tu proposes de…
🥕 Créer un potager|ENV:2,M:1
🔌 Mesurer et réduire la consommation d'énergie|SCI:1,IND:1,A:1
🚲 Organiser les trajets à vélo ou en covoiturage|TRA:2,O:1
🧱 Mieux isoler les bâtiments|BTP:2
🍽️ Cuisiner local à la cantine|HOT:2
📣 Lancer une campagne sur les réseaux|MED:2,COM:1
🗳️ Le faire voter par les élèves|ADM:2,DRO:1
🌊 Nettoyer une plage ou une rivière|MER:2,ENV:1
- Une vidéo incroyable circule partout. Ton premier réflexe ?
🔍 Je vérifie si c'est vrai|A:2,SCI:1,DRO:1
📤 Je l'envoie à mes amis|R:2,COM:1
🎬 Je me demande comment elle a été faite|C:1,MED:1,NUM:1
🤷 Je passe à la suivante|
+ On prépare une mission vers la Lune ou Mars. Ta place dans l'équipe ?
🧑‍🚀 Astronaute|SEC:1,SPO:1,SCI:1
🔩 Construire la fusée|IND:3
🧪 Analyser les échantillons|SCI:3
💻 Programmer le pilotage|NUM:3
🥫 Préparer les repas de l'équipage|HOT:2
🩻 Suivre la santé des astronautes|SAN:2
📺 Raconter la mission au public|MED:2
📋 Tenir le planning et le budget|O:2,FIN:1,ADM:1
+ L'intelligence artificielle et toi
🛠️ J'aimerais savoir en créer une|NUM:3
📖 Je m'en sers pour comprendre un cours|A:1,SCI:1
🎨 Je m'en sers pour créer|C:2,MED:1
🔐 Je me méfie de ce qu'elle fait des données|DRO:1,SEC:1,A:1
💬 Je préfère demander à une vraie personne|R:2,SOC:1
✋ Je préfère faire moi-même|M:2,ART:1
+ Pour un festival de musique, tu serais…
🎸 Sur scène|MED:2,C:1
🎛️ À la technique, au son et aux lumières|IND:1,M:1,MED:1
🎟️ À la billetterie et aux partenariats|COM:2
🍔 Au stand de restauration|HOT:2
⛑️ Au poste de secours|SAN:1,SEC:2
🗓️ À l'organisation générale|O:3,ADM:1
🪚 Au montage de la scène|BTP:2,M:1
🎨 Aux affiches et aux décors|ART:2,C:1
+ Les sujets d'actualité qui t'intéressent vraiment
🌡️ Le climat et l'environnement|ENV:2
🌍 Les relations entre les pays|ADM:2,DRO:1
🏥 La santé et la recherche|SAN:2,SCI:1
🏆 Le sport|SPO:2
🚀 L'espace et les technologies|NUM:1,SCI:1,IND:1
📈 L'économie et les prix|FIN:2,COM:1
🏛️ Les procès et la justice|DRO:2
🎭 La musique, le cinéma, la culture|MED:2
🚜 L'agriculture et l'alimentation|ENV:1,HOT:1
😴 Aucun en particulier|
- Passer un week-end entier sans téléphone
😌 Facile, j'ai plein d'autres choses à faire|M:1,ENV:1,SPO:1
🤔 J'aimerais bien essayer|A:1
😬 Ce serait difficile|NUM:1,R:1
+ Dans l'équipe d'un créateur de contenu, tu serais celui ou celle qui…
🎥 Filme et monte les vidéos|MED:2,C:1
✍️ Écrit les textes|MED:2
📊 Étudie les vues et les chiffres|A:2,FIN:1
🤝 Trouve les marques partenaires|COM:3
🗓️ Gère le planning|O:2,ADM:1
🎤 Parle devant la caméra|R:2,MED:1
🧰 Fabrique les décors|M:2,ART:1
📜 Relit les contrats|DRO:2
+ L'appli que tu aimerais inventer
🏥 Pour aider les malades|SAN:2,NUM:1
🎓 Pour apprendre plus facilement|SOC:2,NUM:1
🏃 Pour progresser en sport|SPO:2,NUM:1
🚆 Pour mieux se déplacer|TRA:2,NUM:1
👚 Pour acheter et revendre des vêtements|COM:2,ART:1
🍲 Pour éviter le gaspillage alimentaire|HOT:1,ENV:2
🎮 Un jeu|NUM:2,C:1
💳 Pour gérer son budget|FIN:2,NUM:1
- Dans un groupe de discussion, quelqu'un se fait attaquer. Tu…
🛡️ Prends sa défense|SEC:2,DRO:1
💌 Lui écris en privé pour le soutenir|SOC:2,R:1
📣 Préviens un adulte|ADM:1,O:1,SEC:1
😶 Ne sais pas trop quoi faire|
+ Un projet pour ta région que tu suivrais de près
🚋 Une nouvelle ligne de train ou de tram|TRA:2,BTP:1
🌬️ Des éoliennes en mer|MER:2,IND:1
🏥 Un nouvel hôpital|SAN:2,BTP:1
🏟️ Un grand complexe sportif|SPO:2
🏭 Une usine de batteries ou d'avions|IND:2
🎬 Un studio de cinéma|MED:2
🐄 Une grande ferme ouverte au public|ENV:2
⚖️ Une maison de la justice et des droits|DRO:2,ADM:1
+ Contre les fausses informations, tu préférerais…
🕵️ Enquêter et vérifier les faits|MED:2,A:1
💻 Créer un outil qui les détecte|NUM:2
🏫 Intervenir dans les collèges|SOC:2,R:1
⚖️ Faire évoluer la loi|DRO:2,ADM:1
🧪 Expliquer ce que dit vraiment la science|SCI:2
🤷 Ce n'est pas mon sujet|
+ Les tendances que tu as envie d'essayer
♻️ Réparer et acheter d'occasion|M:1,IND:1,ENV:1
🍜 Cuisiner des plats du monde entier|HOT:2
🥾 Partir en randonnée ou à vélo|ENV:1,SPO:1
🧵 Créer tes vêtements ou tes bijoux|ART:3
🕹️ Le sport électronique|NUM:2
📷 La photo|MED:1,C:1,ART:1
🏄 Les sports nautiques|MER:2,SPO:1
📈 Apprendre à investir|FIN:2
+ Une marque te demande ton avis sur sa pub. Tu regardes d'abord…
💡 L'idée et les images|C:2,MED:1
🎯 Si elle donne envie d'acheter|COM:2
🏷️ Si le prix est correct|FIN:2
🪡 La qualité du produit|ART:1,IND:1,M:1
🌿 Si la marque respecte la planète|ENV:2
📜 Si ce qu'elle promet est vrai|DRO:2,A:1
+ Ton lycée subit une cyberattaque. Tu aides à…
🧑‍💻 Réparer les ordinateurs|NUM:2
🔎 Trouver comment c'est arrivé|SEC:2,A:1
📢 Prévenir tout le monde clairement|MED:2,R:1
📄 Organiser les cours sans ordinateur|ADM:2,O:1
🫂 Rassurer les élèves inquiets|SOC:2,R:1
⚖️ Préparer la plainte|DRO:2
+ Une innovation que tu aimerais voir arriver
✈️ Un avion qui ne pollue pas|IND:2,TRA:1
💊 Un traitement contre une maladie grave|SAN:2,SCI:1
🏠 Des maisons construites en quelques jours|BTP:3
🐝 Une agriculture sans pesticides|ENV:3
🌊 De l'énergie tirée des océans|MER:3
🦾 Des prothèses commandées par la pensée|SAN:1,NUM:1,SCI:1
🚛 Des camions sans conducteur|TRA:2,NUM:1
+ Tu suis un professionnel sur les réseaux. Lequel ?
🚒 Une pompière|SEC:2
🧁 Un pâtissier|HOT:2
🏛️ Une maire ou un élu|ADM:2
🪵 Un ébéniste|ART:2,M:1
🧑‍🏫 Un prof|SOC:2
🚢 Une officière de marine|MER:2
🏦 Un banquier ou un investisseur|FIN:2
🛒 Une créatrice d'entreprise|COM:2
🚁 Un pilote|TRA:2
`);
ajoute('pb','Tes matières',`
+ Pour ton Grand oral, tu choisirais un sujet sur…
🧬 La santé ou le corps humain|SAN:2,SCI:1
🌌 L'espace ou l'énergie|SCI:2,IND:1
🤖 L'intelligence artificielle|NUM:2
💶 L'argent, l'emploi, les inégalités|FIN:2,SOC:1
🗺️ Un conflit ou une frontière|DRO:1,ADM:2
🎭 Une œuvre ou un artiste|MED:2,C:1
🌳 La nature et le climat|ENV:2
🏙️ La ville de demain|BTP:2,TRA:1
+ Une sortie scolaire que tu attendrais avec impatience
🏛️ Le tribunal ou l'Assemblée nationale|DRO:2,ADM:1
🔬 Un laboratoire de recherche|SCI:2
🏭 Une usine|IND:2
🎭 Le théâtre ou un studio de télé|MED:2
🚒 Une caserne de pompiers|SEC:2
⚓ Un port|MER:2,TRA:1
🏗️ Un grand chantier|BTP:2
🍫 Les cuisines d'un grand restaurant|HOT:2
+ Pour réviser le bac, ce qui marche le mieux avec toi
🗒️ Faire des fiches bien rangées|O:2,ADM:1
👯 Réviser à plusieurs|R:2
✏️ Refaire plein d'exercices|A:2
🎨 Faire des schémas et des cartes mentales|C:2
📱 Regarder des vidéos de révision|NUM:1
🗣️ Expliquer le cours à quelqu'un|SOC:2,R:1
+ Le projet de classe que tu aimerais mener
📰 Un journal ou un podcast|MED:3
🤖 Un robot|IND:2,NUM:1
🛍️ Une mini-entreprise|COM:3,O:1
🤲 Une collecte solidaire|SOC:3
🏅 Un tournoi sportif|SPO:3
🧫 Une expérience pour un concours de sciences|SCI:3
🧶 Une exposition d'objets faits main|ART:3
🪴 Un aménagement de la cour|ENV:1,BTP:2
- En cours, tu décroches quand…
🧮 Il y a trop de calculs|A:-1,C:1
📜 Il y a trop de texte|M:1,DRO:-1
🪑 Il faut rester assis longtemps|M:2,SPO:1
🔁 On répète toujours la même chose|C:1,A:1
🙂 Je décroche rarement|A:1,O:1
+ Le devoir où tu es le plus à l'aise
📝 Une dissertation|DRO:1,MED:1
➗ Un problème de maths|A:2,FIN:1
🧪 Un compte rendu de TP|SCI:2
🎤 Un oral|R:2,COM:1
🗺️ Une étude de documents|ADM:1,DRO:1,A:1
🎨 Une création|C:2,ART:1
🔧 Un objet à fabriquer|M:2,IND:1
+ Une option que tu ajouterais à ton emploi du temps
🧑‍⚖️ Découverte du droit|DRO:2
🩺 Premiers secours et santé|SAN:2,SEC:1
💻 Création de jeux vidéo|NUM:2,C:1
💶 Gérer son argent|FIN:2
🐴 Nature et animaux|ENV:2
🍳 Cuisine|HOT:2
🪡 Artisanat|ART:2
🧠 Psychologie|SOC:2,SAN:1
+ Pendant un stage d'observation, ce qui t'a plu ou te plairait
👀 Voir les gens travailler ensemble|R:1,ADM:1
🛠️ Essayer moi-même|M:2,IND:1
🙋 Rencontrer des clients ou des patients|R:1,COM:1,SAN:1
🧩 Comprendre comment tout s'organise|O:2,TRA:1
🌤️ Être dehors|ENV:1,BTP:1
💡 Donner mes idées|C:2,MED:1
`);
ajoute('pb','Tes études',`
+ Sur Parcoursup, ce qui comptera le plus pour toi
❤️ Que la matière me passionne|C:1,SCI:1
💼 Trouver facilement du travail après|M:1,O:1
📍 Rester près de chez moi|
🏅 Une formation réputée|PREPA:1,A:1
🏢 La possibilité d'être en alternance|ALT:1
🔀 Pouvoir changer d'avis ensuite|
- Ta journée d'étudiant idéale
🛠️ En atelier, en labo ou sur le terrain|M:2
🎓 En amphi, avec du temps pour lire|A:2
👥 En petit groupe, avec des projets|R:1,O:1
🎨 En studio, à créer|C:2
+ Après une journée portes ouvertes, tu retiens surtout…
🔬 Le matériel et les salles|M:1,SCI:1
🗣️ Les étudiants avec qui tu as parlé|R:2
📋 Le programme des cours|A:2
📈 Les métiers et les salaires à la sortie|FIN:1,O:1
🎉 L'ambiance et les associations|R:1,MED:1
`);

/* ---------- 2. Master : droit au but, en 20 questions ---------- */
ajoute('m','Ta licence',`
+ La matière qui t'a le plus passionné
⚖️ Droit, science politique|DRO:3,ADM:1
💶 Économie, finance, comptabilité|FIN:3,A:1
📣 Marketing, communication|COM:2,MED:2
🧮 Maths, statistiques, informatique|NUM:2,A:2,SCI:1
🧪 Physique, chimie, ingénierie|SCI:2,IND:2
🧬 Biologie, santé|SAN:2,SCI:2
🌍 Géographie, environnement|ENV:2,BTP:1,MER:1
🧠 Psychologie, sociologie, éducation|SOC:3,R:1
📚 Lettres, langues, histoire, arts|MED:2,ART:2,C:1
🏃 Sciences du sport|SPO:3
+ Ce que tu as préféré faire en cours
🔎 Analyser des cas réels|A:2,DRO:1,FIN:1
🧪 Manipuler, expérimenter|M:2,SCI:2
📝 Rédiger|MED:1,DRO:1,A:1
🎤 Présenter à l'oral|R:2,COM:1
👥 Mener un projet de groupe|O:2,R:1
🎨 Créer, concevoir|C:2,ART:1
💻 Coder ou traiter des données|NUM:2,A:1
+ Le travail où tu as eu tes meilleures notes
📄 Les dissertations et commentaires|DRO:1,MED:1,A:1
🧮 Les exercices chiffrés|A:2,FIN:1,SCI:1
🗣️ Les oraux|R:2,COM:1
🛠️ Les travaux pratiques|M:2,IND:1,SCI:1
📁 Les dossiers et projets|O:2,ADM:1
📖 Le mémoire ou les recherches|A:2,SCI:2
+ Ce que tu n'as vraiment pas aimé
📐 Les maths et les statistiques|A:-1,FIN:-1,NUM:-1,SCI:-1
📜 Les longs textes à lire|DRO:-2,ADM:-1
🎤 Parler devant les autres|R:-1,COM:-1
🔬 Le labo|SCI:-2
👥 Les travaux de groupe|R:-1,O:-1
🙂 Rien, j'ai presque tout aimé|
+ Le sujet que tu aimerais approfondir
🤖 L'intelligence artificielle et les données|NUM:3
🌱 Le climat et l'énergie|ENV:3,SCI:1
🏥 La santé et le soin|SAN:3
🏙️ La ville et le logement|BTP:3,ADM:1
🌊 Les océans et le littoral|MER:3
🚆 Les transports et la logistique|TRA:3
🧑‍🏫 L'éducation et l'inclusion|SOC:3
🏦 La finance et les entreprises|FIN:2,COM:1
🛡️ La sécurité et la défense|ADM:2,DRO:1,NUM:1
🎭 La culture et les médias|MED:3
- En licence, tu as préféré…
📚 La théorie, comprendre en profondeur|A:2,SCI:1
🔧 La pratique, voir à quoi ça sert|M:2
⚖️ Un bon mélange des deux|O:1
+ Dans les projets de groupe, tu étais…
🧭 Celui ou celle qui organisait|O:3
💡 Celui ou celle qui avait les idées|C:2
🔍 Celui ou celle qui vérifiait tout|A:2,ADM:1
🤝 Celui ou celle qui faisait le lien|R:2,SOC:1
🛠️ Celui ou celle qui fabriquait|M:2
- Ton mémoire ou ton plus gros dossier
😍 J'ai adoré chercher et écrire|A:2,SCI:2
🙂 J'ai aimé, sans plus|A:1
😮‍💨 J'étais content de finir|M:1,COM:1
⏭️ Je n'en ai pas fait|
`);
ajoute('m','Tes expériences',`
+ L'endroit où tu as préféré travailler (stage, job ou bénévolat)
🏢 Une entreprise|COM:2,FIN:1
🏛️ Une administration ou une mairie|ADM:3
🏥 Un hôpital, un cabinet|SAN:3
🧑‍🏫 Une école, une association|SOC:3
🔬 Un laboratoire|SCI:3
🏭 Un site industriel ou un chantier|IND:2,BTP:2
🍽️ Un hôtel, un restaurant|HOT:3
🎬 Un média, un lieu culturel|MED:2,ART:1
🏟️ Un club ou une salle de sport|SPO:3
⏭️ Je n'ai pas encore travaillé|
+ Ce que tu as préféré dans ces expériences
🙋 Aider des gens|R:2,SOC:1,SAN:1
🎯 Atteindre un objectif|COM:2
🧩 Résoudre un problème|A:2,NUM:1
🗓️ Organiser et coordonner|O:3
🛠️ Voir un résultat concret|M:2
🎨 Inventer quelque chose|C:2
📈 Travailler avec des chiffres|FIN:2,A:1
+ Ce que tu ne veux plus revivre
🪑 Être seul derrière un écran|R:1,NUM:-1
📞 Convaincre des clients|COM:-2
🔁 Des tâches répétitives|C:1,ADM:-1
🌙 Des horaires décalés|HOT:-1,SAN:-1,SEC:-1
🧾 Trop de paperasse|ADM:-2,M:1
🙂 Rien de tout ça|
+ L'engagement étudiant que tu as aimé, ou que tu aurais aimé
🎉 Organiser des événements|O:2,HOT:1,COM:1
🤲 Une association solidaire|SOC:2
🏅 Une équipe sportive|SPO:2
📰 Un journal, une radio, un théâtre|MED:2
🌱 Un projet pour la planète|ENV:2
🗳️ Représenter les étudiants|ADM:2,DRO:1
💻 Un club de code ou de robotique|NUM:2,IND:1
- Travailler en anglais ou à l'étranger
😍 Je l'ai fait et j'ai adoré|COM:1,TRA:1,R:1
🙂 J'aimerais essayer|R:1
🏠 Je préfère rester en France|
+ Le compliment d'un responsable qui te toucherait le plus
🧠 « Ton analyse est très juste »|A:3
🤝 « Les gens te font confiance »|R:3
🚀 « Grâce à toi, on a tenu les délais »|O:3
💡 « Personne n'y avait pensé »|C:3
🔧 « C'est du travail soigné »|M:3
- Le rythme qui t'a le mieux réussi
⚡ Des périodes intenses puis du calme|COM:1,MED:1,FIN:1
🕘 Des journées régulières|ADM:2
🚗 Des déplacements|TRA:1,BTP:1,ENV:1
🧘 Beaucoup d'autonomie|SCI:1,C:1
+ La tâche dont tu as été le plus fier
📊 Un tableau ou une étude qui a servi|FIN:1,A:2
🗣️ Une personne que tu as aidée|SOC:2,SAN:1
📝 Un texte, une note, un rapport|DRO:2,ADM:1
🎬 Une vidéo, une affiche, un événement|MED:2
⚙️ Un outil ou un système qui marche|NUM:1,IND:2
🤝 Une vente ou un partenariat|COM:3
`);
ajoute('m','Ta suite',`
+ Dans ton master, tu veux surtout…
🎯 Me spécialiser dans un domaine précis|A:2
💼 Avoir des stages et un réseau|COM:1,R:1
🔬 Découvrir la recherche|SCI:3
🧭 Apprendre à diriger un projet|O:3
🌍 Partir à l'étranger|R:1,COM:1
🎨 Construire un portfolio|C:2,MED:1,ART:1
+ Après ce master, tu aimerais travailler pour…
🏢 Des entreprises|COM:2,FIN:1
🏛️ L'État, une ville, une région|ADM:2,DRO:1
🧑‍⚕️ Des patients|SAN:3
🧒 Des élèves ou des personnes fragiles|SOC:3
🌳 La nature et la mer|ENV:2,MER:2
🏗️ Des chantiers, des bâtiments, des transports|BTP:2,TRA:2
🔐 La sécurité des autres|ADM:2,DRO:1,SOC:1
`);
/* Les anciennes questions de master gardées dans la version courte, et leur nouvelle partie */
const GARDE_M={"Ta licence ou ton domaine d'études":"Ta licence","Juste après le master, tu veux…":"Ta suite","Faire ton master en alternance (école + entreprise, payé), ça te tente ?":"Ta suite","Les sujets de société qui te touchent":"Ta suite","Dans 5 ans, tu te vois plutôt…":"Ta suite","Les secteurs d'avenir qui t'attirent":"Ta suite","Tu te vois travailler…":"Ta suite"};
/* Anciennes questions écartées du test « Après le bac » : trop adultes, trop personnelles ou hors sujet à 16-17 ans */
const RETIRE_PB=["Ce que tes proches viennent te demander","Devant un meuble en kit à monter…","Dans une équipe, ce qui t'agace le plus","Une personne mécontente se présente devant toi…","Tu reçois 1 000 € à dépenser pour toi. Tu achètes…","À la fin de ta carrière, tu aimerais être fier…","Dans ton futur travail, l'argent…","Que les gens soient impressionnés par ton métier…","Ta chambre ressemble plutôt à…","Tu vois quelqu'un pleurer dans la rue…","Autour de toi, quelqu'un a fait des études longues ?","Apprendre un métier en travaillant dès 16 ans (CAP, bac pro)…","Les animaux, dans ta vie…","Passer tout un après-midi seul…"];
for(const q of QB){if(q.n3)continue;const ms=(q.modes||'st pb m').split(' '),sauf=[];
  if(ms.includes('m')){if(ms.length===1&&GARDE_M[q.q])q.s=GARDE_M[q.q];else sauf.push('m')}
  if(RETIRE_PB.includes(q.q))sauf.push('pb');
  if(sauf.length)q.sauf=sauf}
/* Nombre de questions posées dans chaque partie (les parcours absents d'ici gardent le nombre de leur série A) */
const QUOTA={pb:{"Tes matières":12,"Actu et réseaux":10,"Tes loisirs":8,"Ta personnalité":7,"Ton futur travail":8,"Tes études":5},m:{"Ta licence":8,"Tes expériences":6,"Ta suite":6}};

/* ---------- 3. Erasmus : voyage, culture et pays ---------- */
/* Les points vont à des envies, comparées ensuite à chaque pays (ERPAYS).
   ch soleil, fr froid et neige, me mer, mo montagne, vi grande ville, na nature, fe vie étudiante, hi patrimoine, cu cuisine,
   ar arts, pc petit budget, an anglais, la langues latines, ge allemand, ff français, sl langue nouvelle, ca calme,
   ec écologie, te technologie, sp sport, lo lointain, pr proche de la France,
   gm Méditerranée, gn pays nordiques, gb îles britanniques, gc Europe centrale, gas Asie, gam Amériques */
const ERQ=lireQ(`
+ Le climat dans lequel tu te sens bien
☀️ Du soleil presque toute l'année|ch:3
❄️ Un vrai hiver avec de la neige|fr:3
🍂 Des saisons bien marquées|gc:1,mo:1
🌦️ La pluie ne me gêne pas|gb:2,na:1
- Vivre plusieurs mois loin de la France
🚆 Je veux pouvoir rentrer facilement|pr:3
✈️ L'Europe, même à l'autre bout|gn:1,gc:1
🌏 Plus c'est loin, mieux c'est|lo:3
+ Les langues que tu aimerais parler là-bas
🇬🇧 L'anglais|an:3
💃 L'espagnol, l'italien ou le portugais|la:3
🥨 L'allemand|ge:3
🆕 Une langue que je ne connais pas du tout|sl:3
🥐 Le français, au moins au début|ff:3
- Ton budget sur place
🪙 Serré, il me faut un pays pas cher|pc:3
💶 Moyen, je ferai attention|pc:1
💳 Ce n'est pas mon premier critère|gn:1,lo:1
+ L'endroit où tu t'imagines vivre
🏙️ Une très grande ville|vi:3
🏘️ Une ville étudiante à taille humaine|fe:2,ca:1
🏖️ Au bord de la mer|me:3
🏔️ Près des montagnes|mo:3
🌲 Tout près de la nature|na:3
+ La culture qui t'attire le plus
🫒 Méditerranéenne : Espagne, Italie, Grèce|gm:3
🫎 Nordique : Suède, Finlande, Norvège|gn:3
🎻 Britannique ou irlandaise|gb:3
🏰 Europe centrale : Prague, Vienne, Budapest|gc:3
🏯 Asiatique : Japon, Corée|gas:3,lo:1
🗽 Américaine, du nord au sud|gam:3,lo:1
- As-tu déjà voyagé à l'étranger ?
🧳 Oui, souvent|lo:2,sl:1
🙂 Oui, une ou deux fois|an:1
🌱 Pas encore|pr:2,ff:1
+ Ton meilleur souvenir de voyage, ou celui dont tu rêves
🏛️ Des monuments et des ruelles anciennes|hi:3
🏞️ Un paysage immense|na:3
🍝 Un repas inoubliable|cu:3
🎶 Une soirée avec des gens du pays|fe:3
🌃 Une ville qui ne dort jamais|vi:3
🖼️ Un musée ou un concert|ar:3
+ Un week-end libre pendant ton séjour, tu…
🥾 Pars en randonnée|na:2,mo:2
🏄 Vas à la plage|me:3,ch:1
🚄 Visites une autre grande ville|vi:2,gc:1
🎭 Vas voir une expo ou un spectacle|ar:3
⚽ Vas voir un match|sp:3
☕ Te poses dans un café|ca:2,cu:1
+ La cuisine que tu as envie de découvrir
🥘 Tapas, pâtes et poisson grillé|gm:2,cu:2
🍣 Japonaise ou coréenne|gas:3
🥟 Plats mijotés et raviolis d'Europe de l'Est|gc:2,pc:1
🐟 Saumon et pains nordiques|gn:2
🌮 Saveurs d'Amérique latine|gam:2,la:1
🍟 Peu importe, je goûte à tout|cu:1
+ L'ambiance que tu cherches
🎉 Beaucoup de fêtes et d'étudiants|fe:3
🤫 Du calme pour étudier|ca:3
🌍 Des étudiants venus de partout|an:2,vi:1
🏡 La vie avec les habitants|sl:1,la:1,pc:1
+ Ce qui te rend curieux dans un pays
🏺 Son histoire|hi:3
🎨 Ses artistes, sa musique, son cinéma|ar:3
♻️ Sa façon de protéger la nature|ec:3
🔋 Ses innovations|te:3
🏆 Son sport|sp:3
👩‍🍳 Ses marchés et ses recettes|cu:3
- Les soirées d'hiver où il fait nuit à 16 h
🕯️ J'adore, c'est l'ambiance cocooning|fr:2,gn:2
🙂 Je m'y ferais|fr:1
😎 Non merci, il me faut du soleil|ch:3
- Arriver dans un pays dont tu ne parles pas la langue
🤩 C'est ça, l'aventure|sl:3,lo:1
🙂 D'accord si tout le monde parle anglais|an:3
😅 Je préfère une langue que j'ai apprise|la:1,an:1,ge:1
+ Comment tu te déplacerais sur place
🚲 À vélo|ec:2,pr:1
🚇 En métro|vi:2
🚶 À pied dans un vieux centre|hi:2,ca:1
🚞 En train à travers les paysages|mo:2,na:1
⛵ En bateau, d'île en île|me:3
+ Les images qui te font rêver
🌌 Des aurores boréales|fr:2,gn:2,na:1
🏝️ Une crique à l'eau turquoise|me:2,ch:2
🏰 Un château au-dessus d'un fleuve|hi:2,gc:2
🍀 Des falaises vertes|gb:2,na:2
🌆 Des gratte-ciel la nuit|vi:2,te:1,lo:1
🎄 Un marché de Noël|ge:2,gc:1,fr:1
- Les cours là-bas, tu les préfères…
💬 En anglais|an:3
🗣️ Dans la langue du pays, pour progresser|la:1,ge:1,sl:1
🥖 En partie en français|ff:3
+ Pourquoi tu veux partir ?
🗨️ Progresser en langue|an:1,la:1,ge:1
🧗 Sortir de ma zone de confort|lo:2,sl:2
🤝 Rencontrer du monde|fe:3
🎓 Étudier dans un pays très innovant|te:3
🖼️ Découvrir une culture|hi:2,ar:1
🧘 Changer de rythme|na:1,ca:2
- Pour ton séjour, tu préfères un pays…
❤️ Que tu connais déjà et que tu aimes|pr:2,gm:1
🗺️ Que presque personne ne choisit|sl:2,pc:1,ca:1
⭐ Que tout le monde recommande|fe:2,gm:1
+ Le souvenir que tu rapporterais
📷 Mille photos de paysages|na:2,mo:1
👩‍🍳 Des recettes|cu:2
🎟️ Des billets de concert et de musée|ar:2,vi:1
🗯️ Un nouvel accent|an:1,la:1,ge:1
🧶 Un pull bien chaud|fr:2,gn:1
🐚 Des coquillages|me:2
`);
/* questions Erasmus toujours posées : climat, distance, langues, budget, lieu de vie, culture, voyages passés */
const ERFIXE=7;
const ERENV={ch:"du soleil",fr:"de vrais hivers",me:"la mer",mo:"la montagne",vi:"de grandes villes",na:"la nature",fe:"la vie étudiante",hi:"l'histoire et les monuments",cu:"la cuisine",ar:"les arts",pc:"un budget doux",an:"des études en anglais",la:"une langue latine",ge:"l'allemand",ff:"le français, parlé sur place",sl:"une langue nouvelle",ca:"le calme",ec:"l'écologie",te:"l'innovation",sp:"le sport",lo:"le grand départ",pr:"un retour facile en France",gm:"la culture méditerranéenne",gn:"la culture nordique",gb:"la culture britannique et irlandaise",gc:"l'Europe centrale",gas:"la culture asiatique",gam:"le continent américain"};
/* chaque pays : envies auxquelles il répond, de 1 (un peu) à 3 (beaucoup). Repères généraux, à ajuster librement. */
const ERPAYS=Object.fromEntries(`
ES ch3 me3 mo1 vi2 fe3 hi2 cu3 ar2 pc1 la3 pr3 gm3 sp3
IT ch3 me3 mo2 vi2 fe2 hi3 cu3 ar3 pc1 la3 pr3 gm3 sp2
PT ch3 me3 fe2 hi2 cu2 pc2 la3 na1 an1 pr2 gm3 ca1 sp2
EL ch3 me3 mo1 hi3 cu3 pc2 na2 gm3 sl2
HR ch2 me3 na2 hi2 pc2 gm2 gc1 sl2
CY ch3 me3 an2 hi2 ca2 gm3
MT ch3 me3 an3 hi2 fe2 gm2
TR ch2 me2 vi3 hi3 cu3 pc3 gm2 sl2
SI mo3 na3 ca3 ec2 pc1 gc3 an1 ch1 sl2
DE vi3 ge3 ec2 te3 hi2 ar2 fe2 pr3 mo1 gc2 an1 sp2
AT mo3 ge3 ar3 hi3 ca2 na2 ec2 gc3 pr2 fr1
CH mo3 ge2 ff2 na3 ca2 ec2 te2 pr3 gc1 fr1
BE pr3 vi2 cu2 ar2 fe2 hi2 an1 ff3
LU ff3 pr3 ca3 na1 ge1
NL an3 pr3 ec3 te2 ar2 fe2 me1 vi2 gn1
IE an3 na3 fe3 me2 gb3 ca1 pr1 te2
UK an3 vi3 gb3 ar3 hi3 fe2 te2 pr2 sp2
SE fr3 na3 ec3 te3 an3 gn3 ca2 me1
NO fr3 na3 mo3 me2 ec3 an3 gn3 ca3
FI fr3 na3 ec3 te3 an3 gn3 ca3 sl1
DK fr1 an3 ec3 gn3 ar2 te2 me2 ca2 vi1
IS fr3 na3 me2 gn3 ca3 an2 ec3 mo2
EE fr3 te3 pc1 an2 gn2 ca2 na2 hi2 sl2
LV fr2 pc2 hi2 na2 gn1 gc1 ca2 sl2 me1
LT fr2 pc2 hi2 na2 an2 ca2 sl2 gc2
PL pc3 hi3 vi2 fe2 gc3 fr2 sl2 an1
CZ pc2 hi3 fe3 vi2 ar2 gc3 sl2
HU pc3 hi3 vi2 fe3 gc3 sl2 ar1
SK pc3 mo3 na2 gc3 sl2 ca2
RO pc3 mo2 na2 la2 hi2 gc2
BG pc3 ch2 me2 mo2 hi1 gc2 sl2
RS pc3 fe2 gc2 sl2 hi1
CA fr3 na3 an3 ff3 lo3 gam3 vi2
US vi3 an3 lo3 gam3 te3 ar2 na2 sp2
BR ch3 me3 lo3 la2 gam3 fe3 sp3 na2
CL mo3 na3 la3 lo3 gam3
AR la3 lo3 gam3 vi2 sp3 cu2 ar2
KR te3 vi3 lo3 gas3 cu2 sl3 ar2
JP te3 vi3 lo3 gas3 cu3 hi3 sl3 na1
TW te3 gas3 lo3 cu2 sl2 vi1
AU ch3 me3 an3 lo3 na3 sp2
MA ch3 ff2 cu3 pc3 hi2 me2 mo1
`.trim().split('\n').map(l=>{const [c,...t]=l.split(' ');return [c,Object.fromEntries(t.map(x=>[x.slice(0,-1),+x.slice(-1)]))]}));
/* envies d'un élève : points de ses réponses, moins la moyenne de la question (sinon les pays « qui ont tout » gagnent toujours) */
const erSomme=L=>{const w={};for(const [q,s] of L){const n=q.o.length,r=Math.sqrt(s.length);q.o.forEach((o,k)=>{const f=(s.includes(k)?1/r:0)-r/n;for(const t in o[1])w[t]=(w[t]||0)+o[1][t]*f})}return w};
/* affinité entre les envies (w) et chaque pays : 1 = profils identiques, 0 = aucun rapport */
const erAffin=w=>{const T=Object.keys(ERENV),P=Object.entries(ERPAYS),moy={};for(const t of T)moy[t]=P.reduce((s,[,v])=>s+(v[t]||0),0)/P.length;
  const nw=Math.sqrt(T.reduce((s,t)=>s+(w[t]||0)**2,0))||1;
  return P.map(([c,v])=>{let d=0,n=0;for(const t of T){const x=(v[t]||0)-moy[t];d+=x*(w[t]||0);n+=x*x}
    return {c,s:d/(Math.sqrt(n)*nw),why:T.filter(t=>w[t]>0&&v[t]>1).sort((a,b)=>w[b]*v[b]-w[a]*v[a]).slice(0,3)}}).sort((a,b)=>b.s-a.s)};
