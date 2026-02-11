# Guide d'Administration - SuperMotion

## 🎛️ Interface d'Administration

L'interface d'administration permet de gérer entièrement le contenu du site SuperMotion sans toucher au code.

### Accès

- **URL** : `/admin`
- **Login** : `/admin/login`

### Fonctionnalités

#### 📊 Tableau de bord (`/admin`)
- Vue d'ensemble des statistiques
- Nombre de projets, membres, sections
- Actions rapides
- Statut du site en temps réel

#### 📝 Contenu du site (`/admin/content`)
Édition du contenu textuel de toutes les sections :

| Section | Description |
|---------|-------------|
| **Hero** | Badge, tagline, CTAs, statistiques |
| **Hybrid Lab** | Titre, description, labels |
| **Footer** | CTA, description, email, liens sociaux |
| **Navigation** | Items du menu (interface avancée à venir) |
| **Projets** | Titres et labels de la section |
| **Équipe** | Titres et labels de la section |

Tous les champs sont disponibles en **Français** et **Anglais**.

#### 🎬 Projets (`/admin/projects`)
Gestion complète du portfolio :
- ✅ Créer un nouveau projet
- ✏️ Modifier un projet existant
- 🗑️ Supprimer un projet
- 👁️ Publier/Dépublier
- ⭐ Mettre en avant

**Champs disponibles :**
- Titre
- Client
- Catégorie (Publicité, Film Corporate, Mode, Musique, Tourisme, Technologie)
- Description
- URL de l'image (thumbnail)
- URL de la vidéo
- Année
- Statut (Publié/Brouillon)
- Mise en avant

#### 👥 Équipe (`/admin/profiles`)
Gestion des membres de l'équipe :
- ✅ Ajouter un membre
- ✏️ Modifier un profil
- 🗑️ Supprimer un profil
- 👁️ Activer/Désactiver

**Champs disponibles :**
- Nom complet
- Rôle / Fonction
- Photo (URL)
- Biographie
- Email
- LinkedIn
- Instagram
- Ordre d'affichage
- Statut (Actif/Inactif)

#### ⚙️ Paramètres (`/admin/settings`)
Configuration globale du site :

**Général :**
- Nom du site
- Slogan
- Langue par défaut
- Analytics
- Mode maintenance

**Apparence :**
- Couleur primaire (avec aperçu en direct)

**SEO & Métadonnées :**
- Meta titre (FR/EN)
- Meta description (FR/EN)

---

## 🗄️ Structure de la Base de Données

### Tables Supabase

#### `profiles`
```sql
- id (uuid, primary key)
- full_name (text)
- avatar_url (text)
- role (text)
- bio (text)
- linkedin_url (text)
- instagram_url (text)
- email (text)
- is_active (boolean)
- display_order (integer)
- created_at (timestamp)
- updated_at (timestamp)
```

#### `projects`
```sql
- id (uuid, primary key)
- title (text)
- client (text)
- category (text)
- description (text)
- thumbnail_url (text)
- video_url (text)
- is_featured (boolean)
- is_published (boolean)
- year (integer)
- duration (text)
- tags (text[])
- display_order (integer)
- created_at (timestamp)
- updated_at (timestamp)
```

#### `site_content`
```sql
- id (uuid, primary key)
- key (text, unique)
- content (jsonb)
- section (text)
- description (text)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)
- updated_by (uuid, references auth.users)
```

#### `site_settings`
```sql
- id (uuid, primary key)
- key (text, unique)
- value (jsonb)
- type (text: 'text', 'number', 'boolean', 'json', 'array')
- description (text)
- created_at (timestamp)
- updated_at (timestamp)
- updated_by (uuid, references auth.users)
```

---

## 🔐 Authentification

L'interface d'administration utilise l'authentification Supabase Auth.

### Configuration requise dans Supabase :

1. **Activer l'authentification par email** dans Supabase Dashboard
2. **Créer un utilisateur admin** avec le rôle dans les métadonnées :

```sql
-- Exemple d'insertion via SQL Editor
INSERT INTO auth.users (
  email,
  encrypted_password,
  email_confirmed_at,
  raw_user_meta_data
) VALUES (
  'admin@super-motion.fr',
  crypt('votre-mot-de-passe', gen_salt('bf')),
  NOW(),
  '{"role": "admin"}'::jsonb
);
```

### Rôles
- `admin` : Accès complet à l'interface d'administration
- `user` : Accès limité (à définir selon les besoins)

---

## 🚀 Déploiement

### Étapes pour activer l'admin :

1. **Exécuter les migrations SQL** :
   ```bash
   # Via Supabase Dashboard > SQL Editor
   # Copier-coller le contenu de :
   # - supabase/migrations/001_create_projects_and_profiles.sql
   # - supabase/migrations/002_create_site_content.sql
   ```

2. **Créer un utilisateur admin** (voir section Authentification)

3. **Accéder à l'admin** :
   ```
   http://localhost:5173/admin/login
   ```

---

## 📱 Utilisation Mobile

L'interface d'administration est entièrement responsive :
- Menu latéral rétractable sur mobile
- Formulaires adaptés aux petits écrans
- Actions rapides accessibles

---

## 🔄 Synchronisation Temps Réel

Toutes les modifications sont synchronisées en temps réel :
- Les changements sont visibles instantanément sur le site public
- Plusieurs admins peuvent travailler simultanément
- Les conflits sont gérés automatiquement par Supabase

---

## 🆘 Support

En cas de problème :
1. Vérifier la connexion à Supabase
2. Vérifier les permissions RLS
3. Consulter la console du navigateur
4. Vérifier les logs Supabase

---

## 📝 Notes

- **Sauvegarde** : Les données sont stockées dans Supabase. Pensez à configurer des backups réguliers.
- **Images** : Les URLs d'images doivent être accessibles publiquement (Unsplash, Cloudinary, Supabase Storage, etc.)
- **Cache** : Le site public récupère les données à chaque chargement, mais les navigateurs peuvent mettre en cache certaines ressources.
