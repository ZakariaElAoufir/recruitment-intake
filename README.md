# recruitment-intake

Skill pour Claude Code : il installe, adapte et dépanne un suivi automatique de candidatures avec Google Forms, Google Sheets, Apps Script et Make.

## Installation

Le dossier doit se trouver dans `~/.claude/skills/recruitment-intake`. Ouvrez ensuite une nouvelle session Claude Code.

## Utilisation

Décrivez votre besoin, ou tapez `/recruitment-intake` :

- « Installe-moi un suivi de candidatures pour 3 postes »
- « Ajoute l'espagnol à mon suivi de candidatures »
- « Une candidature reste En attente d'envoi, pourquoi ? »

## Limites

- Les connexions Google, Gmail et Make se font à la main.
- Les tests fournis simulent Google et Make : un essai réel reste nécessaire.
- Les textes des e-mails se modifient dans Make.
- Un nouveau poste s'ajoute dans l'onglet `Postes` et dans la liste du formulaire.
- Prévu pour Claude Code, avec Node.js 20 ou plus pour les tests.

## Origine

Code issu de [recruitment-workflow-automation](https://github.com/ZakariaElAoufir/recruitment-workflow-automation), commit `74821a7`. Ajouts propres au skill : création des onglets et du formulaire (`Setup.js`), alerte sans Zapier (`Alert.js`), avis au recruteur aussi pour `À examiner`.

Une correction du code commun se fait d'abord dans ce projet, puis se reporte dans `assets/projet/`.
