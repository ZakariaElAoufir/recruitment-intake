# Installation

Les étapes marquées **(utilisateur)** demandent son compte : guide-le, une étape à la fois.

## 1. Préparer le projet

1. Copie `assets/projet/` dans le dossier choisi.
2. Adapte-le si besoin (voir adaptation.md), puis lance `node --test`.
3. Dans `Tests.js`, remplace les adresses `example.com` de `sendTestToMake` par celles de l'utilisateur.
4. Pour un collage à la main, concatène les `.js` de la racine dans `a-coller.txt` : l'utilisateur n'a qu'un seul fichier à copier. Refais-le après chaque modification.

## 2. Envoyer le code

L'utilisateur crée un Google Sheet vide.

**À la main**, le plus simple pour une seule installation (utilisateur) : *Extensions > Apps Script*, remplacer le contenu de `Code.gs` par celui de `a-coller.txt`, enregistrer. Si le Google Sheet a déjà un script, garde son code à part avant de le remplacer.

**Avec clasp**, si l'utilisateur l'a ou le veut : `npm install -g @google/clasp`, activation de l'API Apps Script sur script.google.com/home/usersettings, puis `clasp login` (utilisateur).

- Google Sheet sans script : `clasp create --title "Suivi des candidatures" --parentId <ID du Google Sheet>`, puis `clasp push`.
- Google Sheet avec un script : `clasp push` **remplace tout le code en ligne**. Récupère d'abord l'existant avec `clasp clone <ID du script>` dans un autre dossier, et compare.

Vérifie la liste des fichiers envoyés : aucun ne doit venir de `tests/`. Si une commande a changé, consulte `clasp --help`.

## 3. Onglets et postes (utilisateur)

1. Dans l'éditeur, exécuter `setupSheets` et accepter les autorisations. Google affiche un avertissement « application non validée » : c'est normal pour un script personnel.
2. Remplir l'onglet `Postes` : nom, `Ouvert` ou `Fermé`, un nombre pour `Expérience min`, e-mail du recruteur.

## 4. Formulaire (utilisateur)

**Nouveau formulaire** : exécuter `createForm`. Il crée les questions avec les bons titres et contrôles, propose les postes ouverts, relie le formulaire et prépare l'onglet `Candidatures`. Son lien s'affiche dans le journal d'exécution. Si la fonction s'arrête sur un onglet pas encore visible ou une colonne introuvable, attendre quelques secondes, vérifier que l'onglet des réponses s'appelle `Candidatures`, puis exécuter `setupSheets`.

**Formulaire existant** : le relier au Google Sheet, renommer l'onglet des réponses en `Candidatures`, puis exécuter `setupSheets`. Les titres doivent être `Nom complet`, `Email`, `Poste`, `Langue / Language` et `Années d'expérience`, ou `Config.js` doit être adapté. Les langues doivent être exactement `FR` et `EN` : Make envoie l'e-mail anglais pour toute autre valeur.

## 5. Make (utilisateur)

1. Créer un scénario vide, puis menu à trois points > *Import blueprint* > `assets/make-blueprint.json`.
2. Ouvrir le module webhook, créer un webhook et copier son URL.
3. Choisir une connexion Gmail dans chacun des 5 modules Gmail.
4. Relire les e-mails : signature, délai de 5 jours ouvrables, promesse de conserver la candidature.

L'offre gratuite de Make est limitée en crédits et en scénarios actifs. Vérifie les chiffres actuels sur make.com/en/pricing si le volume compte.

## 6. Propriétés du script (utilisateur)

*Paramètres du projet > Propriétés du script* :

| Propriété | Valeur |
|---|---|
| `MAKE_WEBHOOK_URL` | l'URL du webhook, obligatoire |
| `ALERT_EMAIL` | l'adresse qui reçoit les alertes, facultative |

Pour des alertes par Zapier, laisser `ALERT_EMAIL` vide et créer un Zap *Google Sheets : New Spreadsheet Row* sur `Journal`, relié à Gmail.

## 7. Essai réel (utilisateur)

1. Dans Make, cliquer sur *Run once*, puis exécuter `sendTestToMake` : le webhook apprend ainsi la liste des champs. Vérifier que les modules Gmail utilisent toujours ces champs.
2. Activer le scénario et remplir le formulaire avec ses propres adresses (`adresse+test1@gmail.com` arrive dans la même boîte) : un cas qualifié FR, un EN sous le minimum, un doublon.
3. Lancer *Automatisation > Traiter les candidatures*, puis comparer les statuts, le Journal et les e-mails reçus.
4. Passer un poste à `Fermé`, postuler avec une autre adresse et relancer.
5. Désactiver le scénario, envoyer une candidature, relancer, puis réactiver et relancer. Attendu : `En attente d'envoi`, puis le bon statut. Si Make met la demande en file au lieu de la refuser, le statut est bon tout de suite et l'e-mail part à la réactivation.

## 8. Mise en service

Avec l'accord de l'utilisateur, exécuter une fois `installTrigger()` : traitement toutes les heures.

Rappelle-lui que noms et e-mails passent par Google et Make. Il doit informer les candidats et vérifier ses obligations (RGPD en Europe, loi 09-08 au Maroc).
