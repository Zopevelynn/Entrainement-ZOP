# ZOP+ · Guide de la version 28

## Les quatre séances

| Séance | Priorités | Exercices | Séries habituelles |
|---|---|---:|---:|
| A | Poitrine, dos, épaules et bras, curl classique | 9 | 20 |
| B | Cuisses, fessiers, mollets et abdominaux | 7 | 19 |
| C | Dos, épaules, poitrine à la Smith et curl marteau | 8 | 18 |
| D | Jambes, chaîne postérieure et abdominaux | 7 | 18 |

La rotation proposée est A → B → C → D. Depuis **Accueil**, touche **Voir** pour consulter une séance. Si tu en choisis une autre, la prochaine proposition sera la première séance restante. Aucun jour de la semaine n’est imposé.

Le calendrier suit six mois de quatre semaines chacun, soit 24 semaines libres de quatre séances, soit 96 séances. Il se remplit à la clôture. Le programme utilise trois cycles de huit semaines. Les semaines 1, 9 et 17 démarrent à deux séries par défaut. Les semaines 5, 13 et 21 sont allégées. Un choix manuel de séries reste prioritaire jusqu’au retour au réglage par défaut avec ↺.

La séance B associe le Pallof press (2 × 8–12 par côté) au crunch machine (3 × 10–15). En D, le crunch à la poulie haute (3 × 10–15) possède son propre historique et son propre réglage. Les charges des deux appareils restent indépendantes.

## À la salle

1. Lance la séance dès ton arrivée si tu veux inclure l’échauffement dans les 75 minutes. Le chrono passe à l’orange à 65 minutes, puis au rouge à 75. Il continue si tu quittes l’application. Il ne clôture jamais la séance à ta place.
2. Choisis l’exercice dans la liste. Touche sa vignette pour gérer ta photo, ou ▶ pour une démo quand elle est disponible. Les vidéos IA sont indicatives. Les réglages de siège ne sont pertinents que sur la même machine.
3. Choisis 2, 3 ou 4 séries. Chaque choix est propre à l’exercice et à la séance. Si tu modifies une série déjà cochée, décoche-la avant de corriger les valeurs. Une série renseignée ne peut pas être retirée par erreur.
4. Saisis les kg et les répétitions. Le RIR est le nombre de répétitions propres que tu aurais encore pu faire. Par exemple, 10 répétitions et 2 RIR signifient que tu estimais pouvoir en faire 12. L’absence de RIR reste distincte d’un zéro.
5. Coche la série pour démarrer le repos. Quand toutes les séries sont validées, l’exercice devient vert. Tu peux changer de mouvement dans la liste sans terminer la séance.
6. Appuie sur **Terminer et enregistrer**, puis **Clôturer et voir mon bilan**. Après au moins une série validée, une séance partielle compte aussi dans le calendrier. Abandonner la séance enlève la séance en cours sans ajouter de coche.

## Comment lire les chiffres

- Haltères : indique le poids d’un seul haltère. Pour deux haltères de 10 kg, saisis 10.
- Développé incliné à la Smith : additionne les disques des deux côtés sans la barre. Tractions : note uniquement le lest. Zéro signifie poids du corps.
- Le programme préremplit la dernière série validée. **Progrès** trace la charge la plus lourde validée à chaque séance. Ces deux chiffres peuvent donc différer. Le graphique ne mesure pas un maximum théorique sur une répétition.
- Le bilan attribue chaque série à un muscle principal, sans doubler les muscles secondaires. Les mouvements unilatéraux sont comptés selon la valeur par côté saisie.
- Une case verte ouvre son bilan. **Journal** donne accès aux séances précédentes. Compare le même exercice, avec le même appareil et la même amplitude. À charge identique, davantage de répétitions avec la même réserve est un indicateur utile.

## Données et export

Dans **Accueil → Mon carnet**, utilise **Exporter ma progression**. Le JSON contient les séances, les réglages, les notes, les mesures déjà enregistrées et les analyses. Les séries non validées et la séance en cours restent hors des statistiques. Les photos et vidéos ne sont pas incluses. Garde ce fichier privé.

Les données sont enregistrées dans le navigateur, sur cet appareil et pour cette adresse. Le fichier local et le site GitHub ont des stockages séparés. Le site public ne contient pas ton ancien journal ni les charges privées du fichier local. Les réglages de machine par défaut et les illustrations intégrées sont inclus dans le ZIP. Les modifications personnelles restent locales. L’export sert à analyser les données. Cette version ne propose pas de restauration par bouton. Conserve le navigateur et son stockage, et évite la navigation privée.

## Mise en ligne à côté de l’application A/B

1. Décompresse l’archive. Garde le dossier `zop-plus` avec tous les fichiers qu’il contient.
2. Sur [Entrainement-ZOP](https://github.com/Zopevelynn/Entrainement-ZOP), ouvre la racine de la branche publiée par Pages. Si ton site utilise la branche main et le dossier racine, reste sur main.
3. Dans **Add file → Upload files**, fais glisser le dossier `zop-plus`. Vérifie que le chemin du nouveau fichier est bien `zop-plus/index.html`. Conserve les fichiers existants à la racine. Valide les changements.
4. Après le déploiement, ouvre [ZOP+](https://zopevelynn.github.io/Entrainement-ZOP/zop-plus/). Si besoin, vérifie [la source de publication Pages](https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Si la publication passe par une action personnalisée, inclus le dossier dans le contenu publié.
5. Pour installer ZOP+, ouvre cette nouvelle adresse sur ton téléphone puis ajoute-la à l’écran d’accueil. Vérifie le chargement une première fois en ligne puis en mode avion.

Le fichier index.html est aussi consultable directement sur ordinateur. L’installation et le mode hors ligne par service worker nécessitent HTTPS ou localhost. Une saisie dans une copie locale ne se transfère pas automatiquement au site publié.

