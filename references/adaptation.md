# Adaptation

Le code et le scénario Make partagent des valeurs. Un changement d'un seul côté ne provoque aucune erreur visible : l'e-mail ne part simplement pas.

| Changement | Code | Make | Google |
|---|---|---|---|
| Nouveau poste | – | – | onglet `Postes` **et** liste du formulaire, avec le même nom |
| Titre d'une colonne | `Config.js` | – | question ou en-tête |
| Nom d'un onglet | `Config.js` | – | onglet |
| Règle de qualification | `qualifyCandidate` dans `Sheets.js` | seulement si le statut est nouveau | – |
| Nouveau statut | `qualifyCandidate`, `countOutcomes`, `writeRunMetrics`, en-têtes dans `Setup.js` | filtres des branches | colonne dans `Exécutions` |
| Nouveau champ envoyé | `Config.js`, `toCandidate`, `processCandidate` (avec `cleanText` pour un texte libre), `createForm` | nouvel apprentissage des champs du webhook | question du formulaire |
| Nouvelle langue | choix dans `createForm` | une branche « reçu », une branche « fermé », et les filtres anglais | choix du formulaire |
| Texte d'un e-mail | – | module Gmail | – |
| Fréquence | `installTrigger` | – | supprimer l'ancien déclencheur |

## Filtres du scénario

| Branche | Condition |
|---|---|
| FR | langue = `FR`, décision ≠ `Poste fermé` et ≠ `Doublon` |
| EN | langue ≠ `FR`, décision ≠ `Poste fermé` et ≠ `Doublon` |
| Fermé FR | décision = `Poste fermé`, langue = `FR` |
| Fermé EN | décision = `Poste fermé`, langue ≠ `FR` |
| Recruteur | décision = `Qualifié` ou `À examiner` |

- Les branches EN acceptent tout ce qui n'est pas `FR`. Avec une troisième langue, change leur condition en langue = `EN`, sinon le candidat reçoit deux e-mails.
- Les branches FR et EN acceptent aussi tout nouveau statut : le candidat recevrait « candidature reçue ». Exclus-le si ce n'est pas voulu.

Pour modifier le scénario, travaille sur une copie du blueprint dans le projet de l'utilisateur, puis vérifie que le JSON reste valide.

## À conserver

- L'écriture du statut juste après chaque envoi, et avant le suivant : elle limite les e-mails en double.
- `En attente d'envoi` pour tout échec d'envoi : un message d'erreur en statut ferait oublier la candidature.
- `Statut` et `Traité le` côte à côte : ils sont écrits ensemble.
- `cleanText` sur tout texte saisi par le candidat : le formulaire est public et ces valeurs partent dans un e-mail HTML.
- `À examiner` pour une expérience illisible : une personne doit la lire.

`parseExperience` ne convertit pas les mois : « 6 mois » lu comme 6 ans qualifierait à tort.

## Autre usage que le recrutement

Pour des prospects, commandes ou tickets, la structure convient (vérification, doublon, décision, envoi, reprise), mais les noms, règles, e-mails et tests sont à changer. Annonce-le comme une vraie adaptation.
