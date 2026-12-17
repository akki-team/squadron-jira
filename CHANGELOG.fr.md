# Journal des modifications

## 0.27.1 · 2026-12-17

- Les nombres de non lus correspondent aux lignes affichées : plusieurs événements d’une même personne sur un ticket en quelques minutes forment une seule ligne et comptent une fois

## 0.27.0 · 2026-12-15

- Écrivez un nouveau commentaire sur un ticket et modifiez sa description, dans le même éditeur que les réponses
- Collez, déposez ou choisissez des images et des fichiers dans un commentaire, une réponse ou la description : les images s’affichent dans le texte, les autres fichiers en vignette, comme dans Jira
- Les fichiers des commentaires et descriptions s’affichent en vignette qui les ouvre
- Nécessite Squadron 0.94.0

## 0.26.0 · 2026-12-14

- Un bouton « Ouvrir dans Jira » sur un ticket l’ouvre dans le navigateur

## 0.25.0 · 2026-12-14

- Le statut d’un ticket se change depuis son détail : cliquez dessus pour choisir l’un des statuts que Jira permet depuis celui-ci

## 0.24.1 · 2026-12-08

- Enregistrer dans la liste des projets Jira d’un projet fonctionne de nouveau avec tous les projets désactivés, ce qui retire son bouton Jira

## 0.24.0 · 2026-12-08

- Le bouton Jira n’apparaît que dans les projets liés à un projet Jira, nouveaux projets compris, sans rien masquer à la main
- Les boutons Masquer Jira quittent le panneau et la page de réglages : retirez le dernier projet Jira d’un projet pour enlever son bouton

## 0.23.0 · 2026-12-08

- Afficher dans la vue d’ensemble et Notification système quittent les options générales : Squadron les règle désormais dans Réglages › Extensions › Jira › « Où elle s’affiche ». Un « désactivé » général que vous aviez choisi n’est pas repris : désactivez de nouveau cet endroit là-bas
- Chaque projet peut toujours désactiver Afficher dans la vue d’ensemble ou Notification système pour lui seul
- Le bouton Jira d’un projet compte les événements non lus de ses projets Jira
- Correction : la partie Projets et sites de la page de réglages restait vide
- Nécessite Squadron 0.84

## 0.22.0 · 2026-12-08

- Les descriptions et commentaires des tickets affichent leurs listes, cases à cocher, blocs de code, citations, tableaux, liens et séparateurs comme dans Jira
- Le champ de réponse aux commentaires devient un éditeur de texte riche : gras, italique, barré, code, listes à puces et numérotées, citation et bloc de code, avec Ctrl+B et Ctrl+I
- Un bouton lien (Ctrl+K) dans l’éditeur de réponse ajoute, modifie ou retire un lien ; les liens tapés ou collés deviennent des liens dans Jira
- Raccourcis Markdown pendant la frappe d’une réponse : `- ` ou `* ` démarre une liste à puces, `1. ` une liste numérotée, `> ` une citation, ` ``` ` un bloc de code, et `**gras**`, `*italique*`, `~~barré~~` et `` `code` `` se mettent en forme à la fermeture

## 0.21.0 · 2026-12-08

- Le bouton Jira n’apparaît que dans les projets Squadron liés à un projet Jira : liez-en un et il apparaît, déliez-le et il disparaît
- Réglages : chaque projet lié liste ses projets Jira, ajoutés avec un champ de recherche et retirés avec ×
- Réglages : une recherche trouve un projet Jira ou Squadron, et affiche un projet Jira dans plusieurs projets d’un coup, tout un dossier avec Tout ajouter
- Réglages : Masquer le bouton Jira le retire d’un clic de tous les projets sans Jira

## 0.20.0 · 2026-12-08

- Le champ de réponse à un commentaire s’agrandit à mesure que vous écrivez, jusqu’à 60 % de la hauteur du panneau

## 0.19.0 · 2026-12-07

- Mentionnez quelqu’un dans une réponse à un commentaire : tapez @ pour choisir un membre du projet Jira du ticket, que Jira prévient

## 0.18.1 · 2026-12-07

- Répondre à une réponse n’échoue plus avec « Jira answered 400 » : elle va dans le fil du commentaire, et le message de Jira s’affiche quand Jira refuse

## 0.18.0 · 2026-12-07

- Répondre à un commentaire depuis le ticket : le bouton ↩ d’un commentaire ou d’une réponse ouvre une zone à la fin de son fil
- Un bouton sur un événement lu de Pour vous le remet en non lu

## 0.17.0 · 2026-12-07

- Une option des réglages désactive le critère de fin que Haiku écrit pour un nouvel agent et dans En faire une consigne

## 0.16.0 · 2026-12-04

- La liste Pour vous se lit comme un fil par jour : la photo de la personne, des badges Assigné, Mentionné et Commentaire, la clé du ticket en bleu Jira et le commentaire dans une bulle, et les événements d’une même personne sur un même ticket à quelques minutes d’écart sont réunis

## 0.15.1 · 2026-12-04

- La page Jira ouverte depuis Extensions rouvre aussi sur le ticket ou l’onglet que vous aviez quitté

## 0.15.0 · 2026-12-04

- Les images collées dans les commentaires et la description s’affichent ; un clic l’ouvre
- Les mentions de personnes s’affichent en étiquettes, et le *gras* et l’_italique_ de Jira sont interprétés
- Le panneau Jira rouvre sur la page que vous aviez quittée : le ticket que vous lisiez ou l’onglet Pour vous

## 0.14.0 · 2026-12-04

- Les commentaires s’affichent en une carte par fil avec la photo des personnes, les messages longs repliés derrière Afficher plus
- Les réponses se lisent dans l’ordre, chaque réponse à une réponse cite le message auquel elle répond ; les longs fils replient leurs réponses du milieu
- La recherche dans les commentaires surligne chaque résultat, les compte et passe de l’un à l’autre avec Entrée et Maj+Entrée
- La colonne d’informations du ticket présente ses champs sur deux colonnes, avec les photos, des dates lisibles et les champs personnalisés derrière un bouton

## 0.13.0 · 2026-12-03

- Sur le tableau, glissez un ticket vers une autre colonne pour le déplacer dans Jira
- Le tableau affiche toutes les colonnes du tableau Jira, vides comprises
- Les colonnes gardent l’ordre de Jira quand un projet suit plusieurs tableaux Jira dont les noms de colonnes ne diffèrent que par la casse ou les accents
- Pendant le chargement du sprint, le tableau, la liste et les filtres montrent la forme de leurs tickets au lieu d’un indicateur de chargement

## 0.12.0 · 2026-12-02

- Masquer Jira pour ce projet, en bas de la page des projets Jira du panneau (⚙) et sur l’écran d’accueil d’un projet non lié à Jira, retire le bouton Jira de ce seul projet
- Réglages › Extensions › Jira liste les projets où Jira est masqué, chacun avec Afficher
- Nécessite Squadron 0.75

## 0.11.0 · 2026-12-02

- Un projet Squadron qui n’est pas lié à Jira ouvre le panneau Jira sur un écran d’accueil qui mène à ses projets Jira
- La page Jira a un onglet Projets : chaque projet Squadron avec ses projets Jira, à lier ou modifier sur place
- Réglages › Extensions › Jira liste aussi chaque projet Squadron, avec Lier et Modifier
- Les projets Jira se choisissent avec des interrupteurs
- Un indicateur de chargement et ce qui charge remplacent « Chargement… »
- Nécessite Squadron 0.74

## 0.10.0 · 2026-12-01

- Depuis la page Jira du menu Extensions, un ticket lance un nouvel agent dans son projet Squadron, ou part vers l’un de ses agents ouverts avec ▾
- Quand il n’y a rien à afficher, Pour vous et la page Jira le disent au milieu de la page, avec un lien de Non lus vers les 14 derniers jours

## 0.9.0 · 2026-12-01

- Ce qui vous arrive dans Jira : assignations, mentions, commentaires et changements de statut sur vos tickets, consultés toutes les 2 minutes. Nécessite Squadron 0.73
- Une page Jira dans le menu Extensions du header liste les événements non lus de tous les projets, groupés par projet Squadron
- L’onglet Pour vous du panneau liste ceux du projet de l’agent
- Un événement ouvert reste dans la liste jusqu’à ce que vous quittiez la page ou fermiez le panneau
- Le nombre de non-lus s’affiche dans la vue d’ensemble et sur l’onglet du projet, ou seulement dans le menu Extensions si vous coupez Afficher dans la vue d’ensemble
- Une notification système pour les mentions et les assignations
- Les réglages choisissent quoi suivre, à quelle fréquence, la vue d’ensemble et la notification ; chaque projet peut surcharger une option, et chaque site peut être exclu
- Envoyer à cet agent met le ticket dans votre message ; sa flèche l’envoie à un autre agent ouvert du projet ou en ouvre un nouveau

## 0.8.0 · 2026-11-26

- `jira_attachment` donne directement les captures d’écran et les PDF à l’agent : plus de permission à accorder pour lire un fichier hors du projet. Nécessite Squadron 0.66

## 0.7.0 · 2026-11-26

- Les agents peuvent ouvrir les pièces jointes d’un ticket : `jira_ticket` donne l’id de chacune, et le nouvel outil `jira_attachment` la télécharge pour que l’agent lise les captures d’écran et les PDF

## 0.6.1 · 2026-11-26

- Quand « Lancer un agent » échoue depuis une carte du tableau du sprint, l’erreur s’affiche au-dessus du tableau au lieu de rien

## 0.6.0 · 2026-11-25

- Le sprint en cours affiche tous ses tickets, plus seulement les 500 premiers
- Un projet lié que votre compte Jira ne voit pas affiche un badge « pas d’accès » et un avertissement, avec un moyen de choisir d’autres projets
- Les agents qui cherchent dans Jira obtiennent jusqu’à 200 tickets par site, et sont prévenus quand il y en a d’autres
- Le tableau vide n’affiche plus « false » sous son message

## 0.5.0 · 2026-11-24

- Dès qu’un ticket a des agents, Lancer un agent devient Agent ▾ : lancez un nouvel agent ou reprenez un agent du ticket, et survolez-le pour voir son état, sa branche et quand il a été lancé
- Demande Squadron 0.52.0 et l’accès à vos agents pour les afficher

## 0.4.2 · 2026-11-20

- Le sprint en cours affiche les tickets des projets dont la clé est un mot réservé du JQL, comme MAX

## 0.4.1 · 2026-11-19

- Les filtres du panneau restent tels que vous les avez réglés quand vous changez de conversation ou rouvrez le panneau

## 0.4.0 · 2026-11-16

- Testez la connexion avant d’enregistrer un site Jira, et voyez dans la liste si chacun marche : connecté en tant que qui et combien de projets, ou pourquoi il échoue
- Les barres de défilement du panneau prennent leur propre place au lieu de couvrir les compteurs des filtres

## 0.3.0 · 2026-11-16

- Le tableau et la liste suivent les colonnes de votre board Jira, dans son ordre, avec les statuts que chaque colonne regroupe
- Glissez l’en-tête d’une colonne pour la déplacer ; Ordre de Jira les remet en place
- Les filtres à gauche du tableau se replient et reviennent avec le bouton à côté de la recherche
- Lancer un agent, sur une carte, est un bouton à contour avec une étincelle, plus une flèche

## 0.2.0 · 2026-11-16

- Le logo Jira sur l’extension et sur le bouton Jira de chaque agent
- Tableau : le sprint en cours en une colonne par statut, avec des filtres par projet, assigné, statut, type, priorité et epic
- Lancer un agent ouvre la fenêtre Nouvel agent remplie par Haiku à partir du ticket, avec les champs qu’il lit à cocher ou décocher
- Le ticket montre ses champs à côté de sa description quand le panneau est large, et ses commentaires se cherchent et se trient

## 0.1.1 · 2026-11-16

- Le champ du jeton d’API mène à la page Atlassian qui le crée, et indique de prendre le jeton sans portées

## 0.1.0 · 2026-11-13

- Le sprint en cours des projets Jira d’un projet Squadron, dans un panneau à côté de l’agent
- Un ticket va dans votre message, ou Haiku en fait une consigne
- Les pièces jointes s’ouvrent dans leur application
- Les agents disposent de jira_ticket, jira_sprint et jira_search
