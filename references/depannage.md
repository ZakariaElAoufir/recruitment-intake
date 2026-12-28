# Dépannage

Pars du **statut** de la ligne, puis du **Journal**, puis de l'historique du scénario dans Make.

| Symptôme | Cause probable | Action |
|---|---|---|
| `En attente d'envoi` | Make en panne, scénario inactif ou webhook supprimé | Lire le code HTTP au Journal, corriger Make. L'envoi repart au passage suivant |
| Message `MAKE_WEBHOOK_URL manquante` | Propriété absente | L'ajouter. Aucune candidature n'a été modifiée |
| `Poste inconnu (…)` | Nom absent de l'onglet `Postes` | Corriger le nom ou l'onglet, puis vider le statut |
| `Email manquant` ou `Email invalide` | Saisie du candidat | Corriger la case, puis vider le statut |
| `À examiner` et « Expérience illisible » au Journal | Texte non numérique | Lire la réponse. Le candidat a déjà reçu son accusé de réception |
| `Colonne introuvable : …` | En-tête ou question renommée | Rétablir le titre ou changer `Config.js` |
| `Sheet not found: …` | Onglet renommé ou supprimé | Pour `Candidatures`, renommer l'onglet des réponses ou exécuter `createForm`. Sinon `setupSheets`, ou corriger `Config.js` |
| Statut correct, mais aucun e-mail | Le script sait que Make a reçu, pas que Gmail a envoyé | Historique Make : erreur Gmail, filtre, crédits épuisés |
| E-mail anglais pour un francophone | Langue différente de `FR` | Corriger les choix du formulaire |
| E-mail en double | Script coupé entre l'envoi et l'écriture, ou réponse de Make perdue | Cas rare. S'il se répète, chercher un second déclencheur ou une autre copie du script |
| Rien ne se passe | Déclencheur absent ou autorisation expirée | Voir *Exécutions* et *Déclencheurs* dans Apps Script |
| Lignes restées vides après un passage | Arrêt volontaire à 4 min 30 | Attendre le passage suivant |
| `Envoi Make échoué…` ou `refusé…` comme statut | Ancienne version du script | Mettre à jour, puis vider le statut des lignes à renvoyer |

**Vider un statut fait repartir la ligne** : si le candidat avait déjà reçu un e-mail, il en recevra un second. Vérifie l'historique Make et demande l'accord de l'utilisateur, surtout pour plusieurs lignes.

`CAND-012` désigne la ligne 12 au moment du traitement. Si la feuille a été triée depuis, l'identifiant ne correspond plus.

Pour un défaut du code, reproduis-le d'abord dans `tests/simulation.test.js`, avec des données inventées.
