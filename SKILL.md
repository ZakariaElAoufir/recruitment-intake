---
name: recruitment-intake
description: Installe, adapte ou dépanne un suivi automatique de candidatures avec Google Forms, Google Sheets, Apps Script et Make (vérification, doublons, qualification selon l'expérience, réponses FR/EN aux candidats, avis au recruteur). À utiliser dès que l'utilisateur veut automatiser la réception ou le tri de candidatures ou de CV reçus par formulaire, répondre automatiquement aux candidats, modifier les règles, statuts, colonnes ou e-mails d'un tel suivi, ou comprendre pourquoi une candidature est bloquée, en double ou sans réponse, même s'il ne nomme ni Make ni Apps Script. Ne pas utiliser pour rédiger un CV, une lettre de motivation ou chercher un emploi.
---

# Suivi automatique des candidatures

Ce skill part d'un projet qui fonctionne et le copie. Ne réécris pas le code depuis zéro : ses tests couvrent des pièges faciles à oublier (panne de Make, e-mails en double, arrêt au bout de 6 minutes).

```
Google Forms → Google Sheet → Apps Script → webhook Make → Gmail (candidat, recruteur)
                                   └→ onglet Journal → e-mail d'alerte
```

Une fois installé, tout tourne sans agent. Ton rôle est d'installer, d'adapter et de dépanner, pas de trier les candidatures toi-même.

## Choisir le parcours

| Demande | À lire |
|---|---|
| Nouvelle installation | [references/installation.md](references/installation.md), et adaptation.md si les règles changent |
| Changer règles, colonnes, langues, statuts, e-mails | [references/adaptation.md](references/adaptation.md) |
| Candidature bloquée, erreur, e-mail absent ou en double | [references/depannage.md](references/depannage.md) |

Si un projet existe déjà, travaille sur ses fichiers. Ne les remplace pas par ceux du modèle : tu effacerais ses réglages.

## Ressources

- `assets/projet/` : le projet Apps Script complet, avec ses tests locaux. Copie tout le dossier, fichiers cachés compris, vers le dossier de l'utilisateur. Ne modifie pas le modèle dans le skill.
- `assets/make-blueprint.json` : le scénario Make à importer, sans compte ni webhook.

## Avant de commencer

Si la demande ne dit pas quoi faire, demande s'il s'agit d'installer, de modifier ou de dépanner. Pour une installation, pose en une fois les questions dont la réponse manque, et propose ces valeurs par défaut pour que l'utilisateur puisse répondre « par défaut » :

| Question | Par défaut |
|---|---|
| Postes : nom, ouvert ou fermé, expérience minimum, e-mail du recruteur | deux postes fictifs, avec une adresse de l'utilisateur comme recruteur (la demander, ne pas la deviner) |
| Règles, langues, colonnes | celles du modèle, en FR et EN |
| Adresse des alertes | celle du recruteur |
| Formulaire et Google Sheet | nouveaux |

Fais toi-même tout ce qui est local. Pour les étapes dans Google et Make, donne-les une à la fois et attends le résultat : une erreur au début fausse toutes les suivantes.

Le modèle classe ainsi : `Poste fermé` si le poste est fermé, `Doublon` si même e-mail et même poste, `Qualifié` si l'expérience atteint le minimum, sinon `À examiner`. Il ne refuse jamais un candidat seul. Si l'utilisateur veut un refus automatique, signale-lui que cela demande une vérification juridique et garde une relecture humaine par défaut.

## Règles de sécurité

- **Le script envoie de vrais e-mails.** Fais les essais sur une copie du Google Sheet, avec des adresses de l'utilisateur. Demande son accord avant de lancer `processApplications` ou `installTrigger` sur de vraies candidatures.
- **L'URL du webhook est un secret** : qui la connaît peut faire envoyer des e-mails. L'utilisateur la colle lui-même dans les propriétés du script. Ne la demande pas dans la discussion et ne l'écris dans aucun fichier.
- **Les candidatures sont des données personnelles.** Pour dépanner, demande le statut, le numéro de ligne et le message du Journal plutôt que la feuille entière.
- Les connexions Google, Gmail et Make sont faites par l'utilisateur.

## Vérifier avant de livrer

Dans le dossier du projet, avec Node.js 20 ou plus :

```
node --test
```

Après un changement de règle, ajoute d'abord un test qui échoue, puis modifie le code. Ces tests simulent Google et Make : ils ne prouvent pas que l'installation réelle marche. Dis clairement ce qui a été testé localement, ce qui l'a été en réel, et ce qui reste à faire par l'utilisateur.
