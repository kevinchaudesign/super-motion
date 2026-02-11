# SuperMotion 2026

---

## ✨ Spécifications Qualité FWA Gold Implémentées

### 🎨 Moteur d'Animation

- **GSAP + ScrollTrigger** : Narration par défilement fluide (Scrollytelling)
- **Lenis Smooth Scroll** : Défilement inertiel premium
- **Framer Motion** : Animations React fluides et performantes

### 🎯 Interactions

- **Cursor Magnétique** : Curseur custom avec traînée et effet magnétique sur les éléments interactifs
- **Grain Cinématographique** : Overlay de grain filmique animé
- **Navigation Orbital** : Navigation immersive en plein écran

### 🔊 Expérience Audio

- **Audio Ambiant Adaptatif** : Nappe sonore qui évolue selon la section consultée
- **Toggle Élégant** : Contrôle du son avec design minimaliste

### 📝 Micro-copy Impactant

> _"We code emotions"_
> _"La compétition créative mondiale où l'humain et la machine coexistent"_

---

## 🏗️ Architecture

### Stack Technique

- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS + CSS personnalisé
- **Animations** : GSAP + ScrollTrigger, Framer Motion
- **Smooth Scroll** : Lenis
- **3D/WebGL** : React Three Fiber / Three.js
- **Backend** : Supabase (PostgreSQL)
- **Storage** : Supabase Storage
- **Auth** : Supabase Auth

### Structure de la Base de Données

```sql
├── profiles          # Profils utilisateurs
├── projects          # Projets/œuvres soumises
├── site_content      # Contenu éditable du site
├── media             # Bibliothèque média (Supabase Storage)
└── auth.users        # Authentification Supabase
```

---

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+
- npm ou yarn
- Compte Supabase

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Exécutez les migrations SQL dans l'ordre :
   ```bash
   # Dans le SQL Editor de Supabase, exécutez :
   supabase/migrations/001_create_projects_and_profiles.sql
   supabase/migrations/002_create_site_content.sql
   supabase/migrations/004_create_media_bucket.sql
   ```
3. Créez un utilisateur admin (voir [ADMIN_SETUP_GUIDE.md](./ADMIN_SETUP_GUIDE.md))

### 3. Variables d'environnement

```bash
cp .env.example .env
```

Remplissez vos credentials Supabase :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-cle-anon
```

### 4. Lancement

```bash
npm run dev
```

Accédez au site : http://localhost:5173
Accédez à l'admin : http://localhost:5173/admin

---

## 📁 Structure du Projet

```
src/
├── components/           # Composants de l'interface
│   ├── AudioAmbient.jsx           # Nappe sonore adaptative
│   ├── CursorMagnetic.jsx         # Curseur personnalisé avec effet magnétique
│   ├── Footer.jsx                 # Pied de page
│   ├── GrainOverlay.jsx           # Effet grain filmique
│   ├── HeroSection.jsx            # Section hero principale avec parallax
│   ├── HybridLab.jsx              # Section Hybrid Lab
│   ├── KineticText.jsx            # Texte cinétique animé
│   ├── LanguageSwitcher.jsx       # Switcher de langue (FR/EN)
│   ├── NavigationOrbital.jsx      # Navigation orbitale plein écran
│   ├── ProjectShowcase.jsx        # Vitrine des projets
│   └── TalentGrid.jsx             # Grille des talents
│
├── admin/                # Interface d'administration
│   ├── AdminLayout.jsx            # Layout principal admin
│   ├── components/
│   │   └── ProtectedRoute.jsx     # Protection des routes admin
│   └── pages/
│       ├── AdminContent.jsx       # Gestion du contenu éditable
│       ├── AdminDashboard.jsx     # Tableau de bord
│       ├── AdminLogin.jsx         # Connexion admin
│       ├── AdminMediaLibrary.jsx  # Bibliothèque média AVIF
│       ├── AdminProfiles.jsx      # Gestion des profils
│       ├── AdminProjects.jsx      # Gestion des projets
│       └── AdminSettings.jsx      # Paramètres
│
├── hooks/                # Hooks personnalisés
│   ├── useInView.js               # Détection visibilité éléments
│   ├── useMousePosition.js        # Position souris pour parallax
│   └── useSmoothScroll.js         # Scroll fluide Lenis
│
├── lib/                  # Utilitaires et contextes
│   ├── AuthContext.jsx            # Contexte authentification
│   ├── LanguageContext.jsx        # Contexte internationalisation
│   ├── SupabaseContext.jsx        # Contexte Supabase
│   ├── supabaseClient.js          # Client Supabase configuré
│   ├── translations.js            # Traductions FR/EN
│   └── utils.js                   # Fonctions utilitaires (cn, etc.)
│
├── pages/                # Pages de l'application (si routing additionnel)
├── App.jsx               # Composant racine avec routing
├── main.jsx              # Point d'entrée React
└── index.css             # Styles globaux Tailwind + custom

supabase/
├── migrations/           # Migrations SQL
│   ├── 001_create_projects_and_profiles.sql
│   ├── 002_create_site_content.sql
│   ├── 003_make_user_admin.sql
│   └── 004_create_media_bucket.sql
└── README.md

public/                   # Assets statiques
```

---

## 👨‍💼 Interface d'Administration

Le projet inclut une interface d'administration complète accessible à `/admin` :

### Fonctionnalités Admin

- 🔐 **Authentification sécurisée** via Supabase Auth
- 📊 **Tableau de bord** avec statistiques en temps réel
- 📝 **Gestion du contenu** éditable du site (textes, metadata)
- 🖼️ **Bibliothèque média AVIF** - Upload intelligent avec conversion automatique
- 👥 **Gestion des profils** utilisateurs
- 📁 **Gestion des projets** soumis
- ⚙️ **Paramètres** du site

### Guides d'Administration

- 📖 [Guide de Configuration](./ADMIN_SETUP_GUIDE.md) - Installation et configuration initiale
- 📋 [Guide Administrateur](./ADMIN_GUIDE.md) - Guide d'utilisation complet
- 🖼️ [Guide Bibliothèque Média](./MEDIA_LIBRARY_GUIDE.md) - Gestion des médias avec conversion AVIF
- ⚡ [Guide Rapide](./QUICK_SETUP.md) - Setup express

---

## 🌟 Fonctionnalités Clés

### Pour les Visiteurs

- ✨ Expérience immersive avec animations premium
- 🌐 Internationalisation complète (FR/EN)
- 🔊 Contrôle audio ambiant adaptatif
- 🖱️ Curseur personnalisé avec effet magnétique
- 📱 Design responsive premium

### Pour les Participants

- 👤 Profil personnalisable (avatar, nom complet)
- 📤 Soumission de projets
- 📊 Suivi des statistiques

### Pour l'Administration

- 🎛️ Interface d'administration complète
- ✏️ Contenu éditable en temps réel
- 🖼️ Upload média intelligent (conversion AVIF automatique)
- 🔒 Authentification sécurisée

---

## 🛠️ Développement

### Commandes disponibles

```bash
npm run dev       # Démarrage du serveur de développement
npm run build     # Build de production
npm run preview   # Prévisualisation du build
npm run lint      # Vérification ESLint
```

### Configuration

- **Tailwind** : `tailwind.config.js`
- **Vite** : `vite.config.js`
- **PostCSS** : `postcss.config.js`

---

## 🎭 Édition 2026 : Neural Dreams

**Thème** : L'exploration de la frontière entre créativité humaine et intelligence artificielle.

**Tagline** : _"We Code Emotions"_

---

## 📝 Ressources

- [Guide de Configuration](./ADMIN_SETUP_GUIDE.md)
- [Guide Administrateur](./ADMIN_GUIDE.md)
- [Guide Bibliothèque Média](./MEDIA_LIBRARY_GUIDE.md)
- [Guide de Configuration Rapide](./QUICK_SETUP.md)

---

## 📄 Licence

Projet créé pour SuperMotion - Tous droits réservés.

---

<p align="center">
  <span style="color:#FF6B00">KEVIN CHAU</span>
</p>
