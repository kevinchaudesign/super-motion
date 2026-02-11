# Configuration Supabase - SuperMotion

## 🚀 Installation Rapide

### 1. Exécuter la Migration SQL

1. Connectez-vous à votre [Dashboard Supabase](https://app.supabase.com)
2. Sélectionnez votre projet
3. Allez dans **SQL Editor** (icône `< >` dans le menu latéral)
4. Cliquez sur **New Query**
5. Copiez le contenu du fichier `migrations/001_create_projects_and_profiles.sql`
6. Cliquez sur **Run**

### 2. Configurer le Bucket Storage

Pour stocker les images des projets et les photos de l'équipe :

1. Dans le dashboard Supabase, allez dans **Storage**
2. Cliquez sur **New Bucket**
3. Nommez-le : `media`
4. Cochez **Public bucket** (pour que les images soient accessibles publiquement)
5. Cliquez sur **Create bucket**

#### Politiques de sécurité du bucket (RLS)

Dans votre bucket `media`, créez ces politiques :

**Politique 1 : Lecture publique**
- Name: `Allow public read`
- Allowed operation: `SELECT`
- Target roles: `anon`, `authenticated`
- Policy definition: `true`

**Politique 2 : Upload authentifié**
- Name: `Allow authenticated uploads`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- Policy definition: `true`

### 3. Configuration des Variables d'Environnement

Copiez le fichier `.env.example` vers `.env` et remplissez vos informations Supabase :

```bash
cp .env.example .env
```

Éditez le fichier `.env` :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anon-publique
```

> Trouvez ces valeurs dans **Project Settings** > **API** de votre dashboard Supabase.

## 📊 Structure de la Base de Données

### Table `projects`

| Colonne | Type | Description |
|---------|------|-------------|
| `id` | UUID | Identifiant unique |
| `title` | TEXT | Titre du projet |
| `client` | TEXT | Nom du client |
| `category` | TEXT | Catégorie (Publicité, Film Corporate, Mode, etc.) |
| `description` | TEXT | Description du projet |
| `thumbnail_url` | TEXT | URL de l'image miniature |
| `video_url` | TEXT | URL de la vidéo (YouTube, Vimeo, etc.) |
| `is_featured` | BOOLEAN | Projet mis en avant |
| `is_published` | BOOLEAN | Projet publié/visible |
| `year` | INTEGER | Année de réalisation |
| `duration` | TEXT | Durée de la vidéo |
| `tags` | TEXT[] | Tags/étiquettes |
| `display_order` | INTEGER | Ordre d'affichage |

### Table `profiles`

| Colonne | Type | Description |
|---------|------|-------------|
| `id` | UUID | Identifiant unique |
| `full_name` | TEXT | Nom complet |
| `avatar_url` | TEXT | URL de la photo |
| `role` | TEXT | Poste/Rôle |
| `bio` | TEXT | Biographie |
| `is_active` | BOOLEAN | Profil actif/inactif |
| `display_order` | INTEGER | Ordre d'affichage |

## 🎨 Interface Administrateur

Le site est entièrement éditable via une interface d'administration. Pour l'utiliser :

1. Activez l'**Authentication** dans Supabase
2. Créez un utilisateur administrateur
3. Connectez-vous via `/admin`

## 🔧 Commandes Utiles

### Redémarrer le serveur de développement

```bash
npm run dev
```

### Accéder au site

```bash
open http://localhost:5173
```

## 📝 Notes

- Les données de démonstration sont automatiquement insérées lors de la migration
- Les images utilisées sont des placeholders Unsplash
- Pour utiliser vos propres images, uploadez-les dans le bucket `media` et mettez à jour les URLs dans la base de données

## 🆘 Dépannage

### Erreur "Could not find the table 'public.projects'"

→ La migration SQL n'a pas été exécutée. Suivez les étapes de la section **1. Exécuter la Migration SQL**.

### Erreur "Invalid API key"

→ Vérifiez que vos variables d'environnement sont correctement définies dans le fichier `.env`.

### Les images ne s'affichent pas

→ Vérifiez que le bucket `media` est créé et configuré comme **Public**.
