# Entraînement ZOP — carnet de salle

Site statique hébergé sur GitHub Pages, données synchronisées via Supabase.
Fonctionne hors ligne une fois chargé, s'installe sur l'écran d'accueil du téléphone.

---

## 1. Base de données (Supabase) — 10 minutes

1. Créer un compte sur `supabase.com`, puis un projet (région : Europe, `eu-west-3` ou `eu-central-1`).
2. Menu **SQL Editor** → **New query** → coller le contenu de `schema.sql` → **Run**.
3. Menu **Project Settings** → **Data API** → copier **Project URL** et **anon public key**.
4. Coller ces deux valeurs dans `config.js`.

La clé `anon` est publique par conception. Ce qui protège les données, c'est la
Row Level Security activée par `schema.sql`. Ne jamais mettre la clé `service_role`
dans ce fichier — elle contourne toutes les règles.

## 2. Connexion par e-mail

Menu **Authentication** → **URL Configuration** :

- **Site URL** : `https://<ton-pseudo>.github.io/<nom-du-repo>/`
- **Redirect URLs** : ajouter la même adresse.

Sans cette étape, le lien reçu par e-mail renvoie vers `localhost` et ne fonctionne pas.

## 3. Mise en ligne (GitHub Pages) — 5 minutes

1. Créer un dépôt **public** sur GitHub, par exemple `entrainement-zop`.
2. Déposer tous les fichiers de ce dossier à la racine du dépôt.
3. **Settings** → **Pages** → Source : `Deploy from a branch`, Branch : `main`, dossier `/ (root)` → **Save**.
4. Attendre une à deux minutes. Le site est à `https://<ton-pseudo>.github.io/entrainement-zop/`.

Un dépôt public ne rend publiques que les pages, pas les données : celles-ci sont
dans Supabase, protégées par le compte.

## 4. Installation sur le téléphone

- **Android / Chrome** : ouvrir le site → menu → *Ajouter à l'écran d'accueil*.
- **iPhone / Safari** : bouton Partager → *Sur l'écran d'accueil*.

L'application s'ouvre alors en plein écran, sans barre de navigateur.

---

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique, charge tout le reste |
| `config.js` | **À remplir** — URL et clé Supabase |
| `app.js` | Application compilée (programme, séances, progression) |
| `photos.js` | Photos des machines en base64 |
| `sync.js` | Stockage local + synchronisation différée |
| `auth.js` | Écran de connexion par lien e-mail |
| `sw.js` | Service worker — fonctionnement hors ligne |
| `manifest.json` | Installation sur l'écran d'accueil |
| `schema.sql` | Table et règles de sécurité Supabase |

## Mettre à jour le site

Remplacer les fichiers modifiés dans le dépôt, **et incrémenter `VERSION` dans `sw.js`**
(`zop-v1` → `zop-v2`). Sans ça, les téléphones continuent de servir l'ancienne version
depuis leur cache.

## Sauvegarde

Les données vivent à deux endroits : le navigateur (immédiat) et Supabase (synchronisé).
L'écran Progression propose en plus un export JSON — à faire avant tout changement
de téléphone, par précaution.

## Fonctionnement hors ligne

Toute écriture part d'abord dans le navigateur, puis rejoint une file d'attente.
Dès qu'une connexion revient, la file est vidée vers Supabase. En cas de conflit
entre deux appareils, la modification la plus récente l'emporte, clé par clé.
