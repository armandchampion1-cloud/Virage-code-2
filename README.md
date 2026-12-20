# Virage — révision du Code de la route

PWA hors-framework, HTML/CSS/JavaScript natifs. Ouvrir `index.html` ou servir ce dossier en HTTPS (ou localhost) pour l’installation et le cache hors ligne. Tous les chemins applicatifs sont relatifs au dossier ; déployer le dossier entier sous `/virage-code/` convient.

## Fonctionnalités
- Profils locaux indépendants, pseudo et identifiant non secret, carnet d’erreurs, statistiques, progression, badges et préférences. Export/import JSON contrôlés ; la restauration demande explicitement créer, écraser avec confirmation ou annuler. Import legacy compatible sans suppression de l’ancienne clé.
- Diagnostic, entraînement thématique, révision espacée, carnet d’erreurs, examen blanc et ressources. La banque contient 60 questions originales d’entraînement, non officielles.
- Thème clair/sombre, réglage sonore (désactivé par défaut), animations réduites selon la préférence système.

## Données et limites
Les profils sont stockés dans le localStorage de ce navigateur, sans compte, chiffrement ni synchronisation. L’identifiant n’est pas une authentification. Effacer les données du navigateur efface les profils ; utilisez l’export JSON pour une sauvegarde. En environnement où le stockage est bloqué, les données restent uniquement en mémoire pour la session, avec avertissement. Aucune donnée n’est envoyée par l’application. Les Google Fonts dans la feuille de style sont facultatives et constituent un chargement externe ; la mise en page conserve des polices de secours hors ligne.

## Épreuve et références (vérifiées le 20 décembre 2026)
La Sécurité routière indique pour son module d’entraînement « Je repasse le code » un test de 40 questions et la réussite à 5 fautes ou moins : [module en ligne](https://modules.securite-routiere.gouv.fr/quizz/code/) et [notice officielle 2026](https://www.securite-routiere.gouv.fr/sites/default/files/2026-05/mode_emploi_module_je_repasse_le_code-2026.pdf). Ces chiffres concernent le module officiel consulté et ne font pas de Virage un examen officiel. La durée réglementaire « 35 minutes » n’a pas été confirmée dans les sources consultées et est signalée à vérifier dans l’application. Les règles peuvent évoluer.

Sources utiles : [Code de la route sur Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074228/LEGISCTA000006129092/), [arrêté signalisation routière](https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006075080), [préparation et objectifs de l’épreuve — Sécurité routière](https://www.securite-routiere.gouv.fr/passer-son-permis-de-conduire/preparation-de-lexamen-du-code-de-la-route/objectifs-et), [quiz officiel d’entraînement](https://modules.securite-routiere.gouv.fr/quizz/code/).

## Développement
Pas de framework, CDN, compilation ou dépendance de production. Cache service worker versionné `virage-cache-*`; l’installation précache atomiquement et active immédiatement les nouveaux fichiers, l’activation supprime seulement les anciens caches Virage. Le service worker ne touche pas aux profils localStorage.
