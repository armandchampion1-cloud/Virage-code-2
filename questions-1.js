/* Banque originale de révision, non officielle. */
window.VIRAGE_QUESTIONS = [
  {
    "id": "panneaux-01",
    "theme": "panneaux",
    "text": "Un panneau triangulaire à fond blanc bordé de rouge porte un point d’exclamation. Que vous annonce-t-il ?",
    "choices": [
      "Un danger dont la nature est précisée par panonceau",
      "Un danger particulier non spécifié",
      "Une obligation de tourner"
    ],
    "correct": [
      1
    ],
    "explanation": "Le triangle à bord rouge annonce un danger. Le point d’exclamation signale un danger particulier non spécifié.",
    "trap": "Ne le confondez pas avec un panneau d’interdiction.",
    "image": "signs/danger.svg",
    "imageAlt": "Panneau triangulaire blanc bordé de rouge avec point d’exclamation noir."
  },
  {
    "id": "panneaux-02",
    "theme": "panneaux",
    "text": "Un disque bleu représente une flèche blanche dirigée vers la droite. Quelle conduite impose-t-il ?",
    "choices": [
      "Tourner à droite à la prochaine intersection",
      "Suivre la direction obligatoire vers la droite",
      "Céder le passage à droite"
    ],
    "correct": [
      1
    ],
    "explanation": "Le disque bleu est un panneau d’obligation : la direction indiquée doit être suivie.",
    "trap": "Une flèche sur fond bleu n’indique pas simplement une recommandation.",
    "image": "signs/direction-droite.svg",
    "imageAlt": "Panneau circulaire bleu avec flèche blanche pointant vers la droite."
  },
  {
    "id": "panneaux-03",
    "theme": "panneaux",
    "text": "Vous arrivez devant un panneau octogonal rouge STOP. Que faites-vous ?",
    "choices": [
      "Ralentir et passer si la voie semble libre",
      "Marquer un arrêt à la limite de la chaussée, puis céder le passage",
      "Vous arrêter uniquement si un véhicule arrive"
    ],
    "correct": [
      1
    ],
    "explanation": "Le STOP impose un arrêt complet à la limite de la chaussée, puis le passage se fait après avoir cédé la priorité.",
    "trap": "Un arrêt roulant ne suffit pas, même si la route paraît libre.",
    "image": "signs/stop.svg",
    "imageAlt": "Panneau octogonal rouge portant le mot STOP en blanc."
  },
  {
    "id": "panneaux-04",
    "theme": "panneaux",
    "text": "Un triangle pointe vers le bas, bordé de rouge. Il est placé avant une intersection. Que signifie-t-il ?",
    "choices": [
      "Arrêt obligatoire dans tous les cas",
      "Cédez le passage aux usagers de la voie abordée",
      "Priorité à droite"
    ],
    "correct": [
      1
    ],
    "explanation": "Le triangle inversé indique que vous devez céder le passage. L’arrêt n’est requis que si la situation l’impose.",
    "trap": "Ne confondez pas cédez-le-passage et STOP.",
    "image": "signs/cedez-le-passage.svg",
    "imageAlt": "Triangle blanc inversé bordé de rouge, symbole cédez-le-passage."
  },
  {
    "id": "panneaux-05",
    "theme": "panneaux",
    "text": "Un panneau rond à bord rouge affiche « 50 ». Quelle règle s’applique ?",
    "choices": [
      "Vitesse minimale de 50 km/h",
      "Vitesse maximale de 50 km/h",
      "Fin d’une limitation à 50 km/h"
    ],
    "correct": [
      1
    ],
    "explanation": "Un panneau circulaire bordé de rouge indique une interdiction, ici une vitesse maximale.",
    "trap": "La vitesse minimale est indiquée par un disque bleu.",
    "image": "signs/limitation-50.svg",
    "imageAlt": "Disque blanc bordé de rouge portant le nombre 50."
  },
  {
    "id": "panneaux-06",
    "theme": "panneaux",
    "text": "Un panneau rond bleu montre un vélo blanc. Que devez-vous comprendre ?",
    "choices": [
      "Piste ou voie obligatoire pour les cycles concernés",
      "Fin de piste cyclable",
      "Danger lié aux cyclistes"
    ],
    "correct": [
      0
    ],
    "explanation": "Le disque bleu impose l’utilisation de la voie désignée aux catégories visées.",
    "trap": "La forme et la couleur comptent autant que le pictogramme.",
    "image": "signs/piste-cyclable.svg",
    "imageAlt": "Disque bleu avec pictogramme blanc de vélo."
  },
  {
    "id": "priorites-01",
    "theme": "priorites",
    "text": "À une intersection sans feu ni panneau, un véhicule arrive par votre droite. Qui passe en premier ?",
    "choices": [
      "Vous, si vous êtes sur une route plus large",
      "Le véhicule venant de droite",
      "Le véhicule qui arrive le premier"
    ],
    "correct": [
      1
    ],
    "explanation": "Sans règle ou signalisation contraire, la priorité à droite s’applique.",
    "trap": "La largeur apparente des voies ne crée pas à elle seule une priorité."
  },
  {
    "id": "priorites-02",
    "theme": "priorites",
    "text": "À l’approche d’un carrefour, votre voie porte un panneau « cédez le passage ». La chaussée abordée est libre.",
    "choices": [
      "Je m’arrête obligatoirement",
      "Je ralentis, vérifie et passe sans gêner si c’est sûr",
      "Je passe sans contrôler"
    ],
    "correct": [
      1
    ],
    "explanation": "Vous devez céder le passage. Un arrêt complet n’est pas systématique si la voie est libre et la manœuvre sûre.",
    "trap": "Cédez-le-passage ne signifie pas arrêt obligatoire.",
    "image": "signs/priorite-carrefour.svg",
    "imageAlt": "Schéma simplifié : votre véhicule jaune arrive sur la voie verticale ; un panneau cédez le passage est placé avant l’intersection. Un véhicule orange arrive sur la voie horizontale."
  },
  {
    "id": "priorites-03",
    "theme": "priorites",
    "text": "Vous êtes face à un STOP, sans circulation visible.",
    "choices": [
      "Je marque l’arrêt complet puis repars si je peux le faire sans danger",
      "Je ralentis simplement",
      "Je passe si j’ai regardé des deux côtés"
    ],
    "correct": [
      0
    ],
    "explanation": "Le STOP exige un arrêt complet, quelle que soit la circulation observée.",
    "trap": "L’absence de véhicule ne supprime pas l’obligation d’arrêt."
  },
  {
    "id": "priorites-04",
    "theme": "priorites",
    "text": "Un agent règle la circulation alors que le feu est vert. Quelle indication suivez-vous ?",
    "choices": [
      "Le feu vert",
      "Les indications de l’agent",
      "Le véhicule devant vous"
    ],
    "correct": [
      1
    ],
    "explanation": "Les indications des agents réglant la circulation prévalent sur les feux et panneaux.",
    "trap": "Ne suivez pas le feu lorsqu’un agent donne une instruction contraire."
  },
  {
    "id": "priorites-05",
    "theme": "priorites",
    "text": "Un feu orange clignotant fonctionne à une intersection, sans panneau de priorité.",
    "choices": [
      "Je traverse sans ralentir",
      "Je redouble de prudence et applique la priorité à droite",
      "Je m’arrête toujours comme à un STOP"
    ],
    "correct": [
      1
    ],
    "explanation": "Le feu orange clignotant appelle à la prudence ; en l’absence de signalisation de priorité, les règles ordinaires s’appliquent.",
    "trap": "Clignotant orange n’équivaut ni à un feu vert ni à un STOP."
  },
  {
    "id": "priorites-06",
    "theme": "priorites",
    "text": "En sortant d’un parking privé, vous rejoignez une route.",
    "choices": [
      "Je suis prioritaire car je viens de droite",
      "Je cède le passage aux usagers de la route",
      "La priorité dépend de la taille du véhicule"
    ],
    "correct": [
      1
    ],
    "explanation": "En débouchant d’un accès non ouvert à la circulation publique ou d’une aire de stationnement, vous devez céder le passage.",
    "trap": "L’ordre d’arrivée ne vous donne pas la priorité."
  },
  {
    "id": "vitesses-01",
    "theme": "vitesses",
    "text": "La chaussée est mouillée et la visibilité reste bonne. Comment adaptez-vous votre conduite ?",
    "choices": [
      "Je conserve une vitesse adaptée et augmente mes marges",
      "Je garde la même distance, les pneus évacuent l’eau",
      "J’accélère pour sortir vite de la zone"
    ],
    "correct": [
      0
    ],
    "explanation": "L’adhérence diminue sur chaussée mouillée : réduisez l’allure et augmentez les distances.",
    "trap": "La limite affichée n’est pas une vitesse à atteindre."
  },
  {
    "id": "vitesses-02",
    "theme": "vitesses",
    "text": "Vous approchez d’une zone fréquentée par des enfants.",
    "choices": [
      "Je ralentis et me tiens prêt à m’arrêter",
      "Je klaxonne et maintiens mon allure",
      "Je regarde seulement les trottoirs"
    ],
    "correct": [
      0
    ],
    "explanation": "Des enfants peuvent surgir : une vitesse modérée et une attention accrue sont nécessaires.",
    "trap": "Le klaxon ne remplace pas l’adaptation de l’allure."
  },
  {
    "id": "vitesses-03",
    "theme": "vitesses",
    "text": "La visibilité devient inférieure à 50 mètres à cause du brouillard.",
    "choices": [
      "Je ne dépasse pas 50 km/h",
      "Je reste à la limite habituelle de la route",
      "Je suis le véhicule devant moi de près"
    ],
    "correct": [
      0
    ],
    "explanation": "Lorsque la visibilité est inférieure à 50 m, la vitesse est limitée à 50 km/h sur toutes les routes.",
    "trap": "La limite générale est abaissée par la visibilité, même sur autoroute."
  },
  {
    "id": "vitesses-04",
    "theme": "vitesses",
    "text": "Sur autoroute, la circulation ralentit par temps de pluie.",
    "choices": [
      "Je maintiens la vitesse maximale autorisée",
      "J’adapte ma vitesse à la visibilité et au trafic",
      "Je me rapproche du véhicule précédent"
    ],
    "correct": [
      1
    ],
    "explanation": "La vitesse doit tenir compte des conditions réelles et des distances d’arrêt.",
    "trap": "Une limitation maximale n’est pas une consigne de vitesse."
  },
  {
    "id": "vitesses-05",
    "theme": "vitesses",
    "text": "Vous conduisez un véhicule avec une remorque et abordez une descente.",
    "choices": [
      "Je prends de l’élan",
      "Je réduis l’allure et utilise le frein moteur",
      "Je freine tardivement et fortement"
    ],
    "correct": [
      1
    ],
    "explanation": "Anticiper et utiliser le frein moteur limite l’échauffement des freins et le risque de perte de contrôle.",
    "trap": "Le poids tracté augmente l’inertie."
  },
  {
    "id": "vitesses-06",
    "theme": "vitesses",
    "text": "Un panneau temporaire impose une limite inférieure à celle habituelle.",
    "choices": [
      "Je respecte la signalisation temporaire",
      "Je suis la limite permanente uniquement",
      "Je respecte la limite seulement si des ouvriers sont visibles"
    ],
    "correct": [
      0
    ],
    "explanation": "La signalisation temporaire s’impose dans la zone concernée.",
    "trap": "L’absence visible d’ouvriers n’annule pas la prescription."
  },
  {
    "id": "distances-01",
    "theme": "distances",
    "text": "Pourquoi augmenter les distances de sécurité sous la pluie ?",
    "choices": [
      "La distance d’arrêt et le risque de perte d’adhérence augmentent",
      "Les feux arrière sont moins lumineux",
      "La route devient plus large"
    ],
    "correct": [
      0
    ],
    "explanation": "Sur chaussée mouillée, l’adhérence diminue et le freinage s’allonge.",
    "trap": "La distance de sécurité n’est pas fixe quelles que soient les conditions."
  },
  {
    "id": "distances-02",
    "theme": "distances",
    "text": "Le véhicule devant vous masque votre visibilité.",
    "choices": [
      "Je réduis l’intervalle pour mieux voir ses feux",
      "J’augmente la distance et anticipe",
      "Je dépasse sans vérifier"
    ],
    "correct": [
      1
    ],
    "explanation": "Une distance suffisante laisse le temps de réagir et aide à conserver une visibilité utile.",
    "trap": "Suivre de trop près réduit le temps disponible."
  },
  {
    "id": "distances-03",
    "theme": "distances",
    "text": "Vous approchez d’un passage piéton masqué par un véhicule stationné.",
    "choices": [
      "Je ralentis et me prépare à m’arrêter",
      "J’accélère pour libérer la voie",
      "Je klaxonne puis poursuis"
    ],
    "correct": [
      0
    ],
    "explanation": "Un piéton peut être caché : avancez prudemment en restant prêt à vous arrêter.",
    "trap": "L’absence de visibilité impose davantage d’anticipation."
  },
  {
    "id": "distances-04",
    "theme": "distances",
    "text": "Dans un tunnel, le trafic se densifie.",
    "choices": [
      "Je garde une distance suffisante même à faible allure",
      "Je colle le véhicule devant pour éviter une insertion",
      "Je change de voie fréquemment"
    ],
    "correct": [
      0
    ],
    "explanation": "La distance de sécurité reste essentielle et les changements brusques sont à éviter.",
    "trap": "Un ralentissement ne supprime pas le risque de collision."
  },
  {
    "id": "distances-05",
    "theme": "distances",
    "text": "Vous transportez une charge lourde. Quelle conséquence prévoir ?",
    "choices": [
      "Distances de freinage potentiellement plus longues",
      "Arrêt plus court grâce à une meilleure adhérence",
      "Aucun effet sur le freinage"
    ],
    "correct": [
      0
    ],
    "explanation": "Une charge augmente la masse du véhicule et peut allonger le freinage ; elle doit être arrimée.",
    "trap": "Ne supposez pas qu’un véhicule chargé s’arrêtera comme à vide."
  },
  {
    "id": "distances-06",
    "theme": "distances",
    "text": "Vous suivez un deux-roues motorisé sur chaussée irrégulière.",
    "choices": [
      "Je maintiens une distance latérale et longitudinale adaptée",
      "Je roule à côté dans son angle mort",
      "Je le dépasse dans le virage"
    ],
    "correct": [
      0
    ],
    "explanation": "Laissez au deux-roues de l’espace pour éviter les obstacles et gardez une marge de sécurité.",
    "trap": "Les nids-de-poule affectent particulièrement les deux-roues."
  },
  {
    "id": "usagers-01",
    "theme": "usagers",
    "text": "Un piéton manifeste clairement son intention de traverser sur un passage.",
    "choices": [
      "Je lui cède le passage et m’arrête si nécessaire",
      "Je passe s’il n’a pas encore posé le pied sur la chaussée",
      "Je klaxonne pour le faire attendre"
    ],
    "correct": [
      0
    ],
    "explanation": "Le conducteur doit céder le passage au piéton engagé ou manifestant clairement l’intention de traverser.",
    "trap": "Ne confondez pas intention manifeste et présence déjà sur la chaussée."
  },
  {
    "id": "usagers-02",
    "theme": "usagers",
    "text": "Vous dépassez un cycliste en agglomération.",
    "choices": [
      "Je laisse un intervalle latéral suffisant, au moins 1 m",
      "Je passe au plus près si je roule lentement",
      "Je klaxonne et dépasse immédiatement"
    ],
    "correct": [
      0
    ],
    "explanation": "En agglomération, l’écart latéral minimal de dépassement d’un cycle est d’un mètre.",
    "trap": "Un cycliste peut dévier pour éviter un obstacle."
  },
  {
    "id": "usagers-03",
    "theme": "usagers",
    "text": "Un bus quitte son arrêt en agglomération et signale son départ.",
    "choices": [
      "Je facilite son insertion si cela peut se faire sans danger",
      "J’accélère pour passer avant lui",
      "Je m’arrête brusquement sans vérifier"
    ],
    "correct": [
      0
    ],
    "explanation": "Il faut faciliter le départ des autobus des arrêts en agglomération, tout en restant prudent.",
    "trap": "La courtoisie n’autorise pas une manœuvre dangereuse."
  },
  {
    "id": "usagers-04",
    "theme": "usagers",
    "text": "Un véhicule de secours approche avec avertisseurs lumineux et sonores.",
    "choices": [
      "Je facilite son passage sans créer de danger",
      "Je le suis pour profiter du passage",
      "Je m’arrête au milieu de l’intersection"
    ],
    "correct": [
      0
    ],
    "explanation": "Dégagez la voie dès que possible sans mettre en danger les autres usagers.",
    "trap": "Évitez les réactions brusques et les arrêts dans une intersection."
  },
  {
    "id": "usagers-05",
    "theme": "usagers",
    "text": "Vous ouvrez une portière côté circulation après un stationnement.",
    "choices": [
      "Je vérifie rétroviseur et angle mort avant de l’ouvrir",
      "Je l’ouvre rapidement, les cyclistes doivent s’écarter",
      "Je regarde seulement devant"
    ],
    "correct": [
      0
    ],
    "explanation": "Vérifiez qu’aucun cycliste ou véhicule n’arrive avant d’ouvrir.",
    "trap": "L’emportiérage est un risque important pour les cyclistes."
  },
  {
    "id": "usagers-06",
    "theme": "usagers",
    "text": "À proximité d’un véhicule lourd, vous ne voyez pas son conducteur dans ses rétroviseurs.",
    "choices": [
      "Je reste hors de ses angles morts et augmente l’écart",
      "Je me place juste devant son capot",
      "Je roule à sa hauteur sans précaution"
    ],
    "correct": [
      0
    ],
    "explanation": "Les angles morts des poids lourds sont étendus ; restez visible et ne vous attardez pas à côté.",
    "trap": "Si vous ne voyez pas les rétroviseurs du conducteur, il peut ne pas vous voir."
  },
  {
    "id": "alcool-01",
    "theme": "alcool",
    "text": "Après avoir consommé de l’alcool, quelle attitude est la plus sûre ?",
    "choices": [
      "Ne pas conduire et prévoir une autre solution",
      "Boire du café avant de partir",
      "Attendre quelques minutes puis conduire"
    ],
    "correct": [
      0
    ],
    "explanation": "L’alcool altère les capacités ; le café ou une courte attente ne l’éliminent pas.",
    "trap": "Se sentir éveillé ne signifie pas être apte à conduire."
  },
  {
    "id": "alcool-02",
    "theme": "alcool",
    "text": "Vous êtes conducteur novice. Quel seuil d’alcoolémie s’applique ?",
    "choices": [
      "0,2 g/L de sang",
      "0,5 g/L de sang",
      "0,8 g/L de sang"
    ],
    "correct": [
      0
    ],
    "explanation": "Pour un permis probatoire, le seuil légal est de 0,2 g/L de sang.",
    "trap": "Cela correspond pratiquement à une interdiction de consommer avant de conduire."
  },
  {
    "id": "alcool-03",
    "theme": "alcool",
    "text": "Un médicament porte un pictogramme de vigilance.",
    "choices": [
      "Je lis la notice et demande conseil avant de conduire",
      "Je conduis normalement si le trajet est court",
      "Je compense par une boisson énergisante"
    ],
    "correct": [
      0
    ],
    "explanation": "Certains médicaments altèrent la vigilance ; respectez le pictogramme et les conseils médicaux.",
    "trap": "Un trajet court n’élimine pas le risque."
  },
  {
    "id": "alcool-04",
    "theme": "alcool",
    "text": "Vous conduisez après une nuit très courte.",
    "choices": [
      "La fatigue peut réduire vigilance et réflexes ; je reporte ou fais une pause sûre",
      "La musique forte suffit",
      "J’ouvre la fenêtre et maintiens mon allure"
    ],
    "correct": [
      0
    ],
    "explanation": "Le manque de sommeil affecte les capacités de conduite ; la meilleure option peut être de ne pas partir.",
    "trap": "Les astuces sensorielles ne remplacent pas le repos."
  },
  {
    "id": "alcool-05",
    "theme": "alcool",
    "text": "Lors d’un long trajet, vous ressentez des signes de somnolence.",
    "choices": [
      "Je m’arrête dans un lieu sûr pour me reposer",
      "Je continue jusqu’à destination",
      "Je téléphone en conduisant pour rester éveillé"
    ],
    "correct": [
      0
    ],
    "explanation": "Arrêtez-vous dès que possible en sécurité et reposez-vous.",
    "trap": "La somnolence peut conduire à un endormissement bref sans avertissement."
  },
  {
    "id": "alcool-06",
    "theme": "alcool",
    "text": "Un passager vous propose de conduire après avoir bu.",
    "choices": [
      "Je refuse et organise un retour sans conduite par cette personne",
      "Je lui donne du café",
      "Je le laisse décider seul"
    ],
    "correct": [
      0
    ],
    "explanation": "Ne laissez pas une personne alcoolisée conduire ; choisissez un retour sûr.",
    "trap": "Le café ne fait pas baisser l’alcoolémie."
  },
  {
    "id": "vehicule-01",
    "theme": "vehicule",
    "text": "Un voyant rouge de pression d’huile s’allume en roulant.",
    "choices": [
      "Je m’arrête dès que possible en sécurité et coupe le moteur",
      "Je poursuis jusqu’au prochain entretien",
      "J’accélère pour vérifier le voyant"
    ],
    "correct": [
      0
    ],
    "explanation": "Un voyant rouge de pression d’huile signale un problème pouvant endommager le moteur.",
    "trap": "Ne poursuivez pas le trajet comme si de rien n’était."
  },
  {
    "id": "vehicule-02",
    "theme": "vehicule",
    "text": "Avant un long trajet, que contrôlez-vous ?",
    "choices": [
      "Pneus, éclairage, niveaux et chargement",
      "Seulement le carburant",
      "Uniquement la propreté du pare-brise"
    ],
    "correct": [
      0
    ],
    "explanation": "Une vérification générale des pneus, feux, niveaux et chargement améliore la sécurité.",
    "trap": "Un contrôle avant départ permet d’éviter une panne ou un défaut dangereux."
  },
  {
    "id": "vehicule-03",
    "theme": "vehicule",
    "text": "Un pneu est visiblement sous-gonflé.",
    "choices": [
      "Je vérifie et rétablis la pression recommandée avant de rouler longtemps",
      "Je le surgonfle au maximum indiqué sur le flanc",
      "Je l’ignore si le trajet est court"
    ],
    "correct": [
      0
    ],
    "explanation": "Contrôlez la pression à froid selon les préconisations du véhicule.",
    "trap": "La valeur sur le flanc du pneu n’est pas la pression recommandée du véhicule."
  },
  {
    "id": "vehicule-04",
    "theme": "vehicule",
    "text": "Un voyant orange de défaut moteur reste allumé.",
    "choices": [
      "Je consulte le manuel et fais contrôler le véhicule rapidement",
      "Je le masque",
      "Je freine fortement"
    ],
    "correct": [
      0
    ],
    "explanation": "Un voyant orange signale une anomalie à diagnostiquer ; la notice précise la conduite à tenir.",
    "trap": "Orange n’est pas une invitation à ignorer le défaut."
  },
  {
    "id": "vehicule-05",
    "theme": "vehicule",
    "text": "La charge dans le coffre n’est pas arrimée.",
    "choices": [
      "Je la fixe pour éviter tout déplacement au freinage",
      "Je la pose contre la lunette arrière",
      "Je conduis lentement sans l’attacher"
    ],
    "correct": [
      0
    ],
    "explanation": "Une charge non arrimée peut devenir un projectile et gêner la conduite.",
    "trap": "Un freinage d’urgence peut déplacer un objet lourd."
  },
  {
    "id": "vehicule-06",
    "theme": "vehicule",
    "text": "Le pare-brise est givré et la visibilité insuffisante.",
    "choices": [
      "Je dégage entièrement les surfaces vitrées avant de partir",
      "Je gratte un petit cercle devant moi",
      "J’utilise les essuie-glaces seuls"
    ],
    "correct": [
      0
    ],
    "explanation": "Le conducteur doit disposer d’une visibilité suffisante ; dégagez les vitres et rétroviseurs.",
    "trap": "Un petit champ de vision est dangereux et insuffisant."
  },
  {
    "id": "partage-01",
    "theme": "partage",
    "text": "Vous roulez sur une voie partagée avec des cycles.",
    "choices": [
      "Je respecte le marquage et surveille les cyclistes",
      "Je considère la voie comme réservée aux voitures",
      "Je stationne si je reste quelques minutes"
    ],
    "correct": [
      0
    ],
    "explanation": "Les voies partagées impliquent attention et respect du marquage et des usagers.",
    "trap": "La présence d’un cycle est prévisible."
  },
  {
    "id": "partage-02",
    "theme": "partage",
    "text": "Vous dépassez un cycliste hors agglomération.",
    "choices": [
      "Je laisse un écart latéral suffisant, au moins 1,5 m",
      "Je laisse 50 cm si je roule lentement",
      "Je dépasse dans un virage sans visibilité"
    ],
    "correct": [
      0
    ],
    "explanation": "Hors agglomération, l’écart minimal de dépassement d’un cycle est de 1,5 m.",
    "trap": "Attendez une visibilité et un espace suffisants."
  },
  {
    "id": "partage-03",
    "theme": "partage",
    "text": "Un tramway approche d’un arrêt avec des voyageurs.",
    "choices": [
      "Je redouble de prudence et respecte la signalisation et les piétons",
      "Je dépasse toujours par la droite",
      "Je klaxonne pour avertir les voyageurs"
    ],
    "correct": [
      0
    ],
    "explanation": "Les voyageurs peuvent traverser la chaussée ; suivez la signalisation et adaptez votre allure.",
    "trap": "Ne supposez pas qu’ils vous ont vu."
  },
  {
    "id": "partage-04",
    "theme": "partage",
    "text": "Vous circulez près d’un groupe de cyclistes.",
    "choices": [
      "Je dépasse seulement si la visibilité et l’espace sont suffisants",
      "Je me glisse dans le groupe",
      "Je dépasse dans un virage serré"
    ],
    "correct": [
      0
    ],
    "explanation": "Le dépassement doit être réalisé sans danger avec une marge adaptée.",
    "trap": "Ne forcez jamais un dépassement à l’approche d’un sommet ou d’un virage."
  },
  {
    "id": "partage-05",
    "theme": "partage",
    "text": "Dans une rue étroite, un piéton marche sur la chaussée.",
    "choices": [
      "Je ralentis et m’écarte si possible sans danger",
      "Je garde ma trajectoire et klaxonne",
      "Je le dépasse au ras du trottoir"
    ],
    "correct": [
      0
    ],
    "explanation": "Adaptez votre vitesse et laissez une marge aux piétons vulnérables.",
    "trap": "Le klaxon ne dispense pas d’une conduite prudente."
  },
  {
    "id": "partage-06",
    "theme": "partage",
    "text": "En zone de rencontre, que devez-vous anticiper ?",
    "choices": [
      "Piétons et cycles peuvent être présents sur l’espace partagé",
      "Seuls les véhicules motorisés sont prioritaires",
      "La vitesse n’a pas besoin d’être adaptée"
    ],
    "correct": [
      0
    ],
    "explanation": "La zone de rencontre donne une place importante aux piétons et impose une vigilance accrue.",
    "trap": "La cohabitation exige une vitesse adaptée."
  },
  {
    "id": "arret-01",
    "theme": "arret",
    "text": "Vous devez téléphoner en conduisant.",
    "choices": [
      "Je m’arrête dans un lieu adapté avant d’utiliser le téléphone",
      "Je tiens le téléphone à hauteur du volant",
      "Je lis rapidement à un feu rouge"
    ],
    "correct": [
      0
    ],
    "explanation": "L’usage du téléphone tenu en main en circulation est interdit ; arrêtez-vous dans un endroit adapté.",
    "trap": "Un feu rouge ne transforme pas la circulation en stationnement."
  },
  {
    "id": "arret-02",
    "theme": "arret",
    "text": "Vous cherchez une adresse sur votre GPS.",
    "choices": [
      "Je programme l’itinéraire avant de partir ou à l’arrêt sûr",
      "Je saisis l’adresse en roulant lentement",
      "Je consulte l’écran en approche du carrefour"
    ],
    "correct": [
      0
    ],
    "explanation": "Préparez le trajet à l’arrêt afin de garder votre attention sur la route.",
    "trap": "Même quelques secondes de distraction comptent."
  },
  {
    "id": "arret-03",
    "theme": "arret",
    "text": "Vous vous arrêtez sur une voie de circulation pour lire un message.",
    "choices": [
      "Je rejoins un emplacement autorisé et sûr avant de lire",
      "Je reste avec les feux de détresse",
      "Je lis vite puis repars"
    ],
    "correct": [
      0
    ],
    "explanation": "Les feux de détresse ne rendent pas un arrêt dangereux ou interdit acceptable.",
    "trap": "Choisissez un stationnement approprié."
  },
  {
    "id": "arret-04",
    "theme": "arret",
    "text": "Votre téléphone sonne et vous utilisez un kit intégré.",
    "choices": [
      "Je garde mon attention sur la conduite et reporte l’appel si nécessaire",
      "Je regarde l’écran pour lire chaque notification",
      "Je tiens le téléphone pour régler le volume"
    ],
    "correct": [
      0
    ],
    "explanation": "Même sans téléphone tenu en main, une conversation peut distraire ; reportez l’appel si besoin.",
    "trap": "La distraction cognitive existe aussi."
  },
  {
    "id": "arret-05",
    "theme": "arret",
    "text": "Vous êtes arrêté dans un embouteillage.",
    "choices": [
      "Je reste attentif et n’utilise pas le téléphone tenu en main",
      "Je peux envoyer des messages car je ne bouge pas",
      "Je regarde une vidéo"
    ],
    "correct": [
      0
    ],
    "explanation": "Le véhicule est toujours dans la circulation ; le téléphone tenu en main reste interdit.",
    "trap": "Être momentanément immobile dans une file ne signifie pas être stationné."
  },
  {
    "id": "arret-06",
    "theme": "arret",
    "text": "Un passager règle le GPS pendant votre trajet.",
    "choices": [
      "Je reste concentré sur la route et vérifie que cela ne me distrait pas",
      "Je regarde chaque étape sur l’écran",
      "Je retire les yeux de la route pour valider"
    ],
    "correct": [
      0
    ],
    "explanation": "Déléguer peut aider, mais le conducteur doit maintenir son attention et garder le contrôle.",
    "trap": "La distraction peut venir d’un écran ou d’une conversation."
  },
  {
    "id": "eco-01",
    "theme": "eco",
    "text": "Quelle pratique réduit généralement la consommation ?",
    "choices": [
      "Anticiper et conduire avec souplesse",
      "Accélérer puis freiner fortement",
      "Laisser tourner le moteur à l’arrêt longtemps"
    ],
    "correct": [
      0
    ],
    "explanation": "Une conduite anticipative et régulière limite les accélérations et freinages inutiles.",
    "trap": "L’écoconduite ne signifie pas rouler dangereusement lentement."
  },
  {
    "id": "eco-02",
    "theme": "eco",
    "text": "Un coffre de toit est installé mais inutilisé.",
    "choices": [
      "Je l’enlève si je n’en ai plus besoin",
      "Je le garde, il n’a aucun effet aérodynamique",
      "Je roule plus vite pour compenser"
    ],
    "correct": [
      0
    ],
    "explanation": "Un coffre de toit augmente la résistance à l’air et peut accroître la consommation.",
    "trap": "Les accessoires extérieurs influencent l’aérodynamique."
  },
  {
    "id": "eco-03",
    "theme": "eco",
    "text": "Vous approchez d’un feu rouge vu de loin.",
    "choices": [
      "Je relâche tôt l’accélérateur et anticipe",
      "J’accélère jusqu’au feu puis freine",
      "Je passe au point mort sans anticiper"
    ],
    "correct": [
      0
    ],
    "explanation": "Anticiper permet d’éviter une accélération suivie d’un freinage inutile.",
    "trap": "La souplesse améliore aussi le confort."
  },
  {
    "id": "eco-04",
    "theme": "eco",
    "text": "Les pneus sont sous-gonflés.",
    "choices": [
      "La consommation et l’usure peuvent augmenter",
      "La consommation diminue toujours",
      "Cela améliore le freinage"
    ],
    "correct": [
      0
    ],
    "explanation": "Un sous-gonflage accroît la résistance au roulement et dégrade la tenue de route.",
    "trap": "Vérifiez la pression conformément aux indications du constructeur."
  },
  {
    "id": "eco-05",
    "theme": "eco",
    "text": "Vous partez pour un trajet court avec moteur froid.",
    "choices": [
      "Je conduis souplement sans faire chauffer à l’arrêt inutilement",
      "Je fais tourner le moteur longtemps sur place",
      "J’accélère fortement dès le départ"
    ],
    "correct": [
      0
    ],
    "explanation": "Un démarrage suivi d’une conduite modérée évite un ralenti prolongé et limite l’usure.",
    "trap": "Un moteur froid nécessite douceur."
  },
  {
    "id": "eco-06",
    "theme": "eco",
    "text": "Vous pouvez partager votre trajet avec une autre personne.",
    "choices": [
      "Le covoiturage peut réduire le nombre de véhicules utilisés",
      "Cela augmente toujours les émissions par personne",
      "Cela n’a aucun effet collectif"
    ],
    "correct": [
      0
    ],
    "explanation": "Partager un véhicule peut réduire le nombre de trajets automobiles.",
    "trap": "Pensez aussi à la sécurité et aux conditions du trajet."
  }
];
