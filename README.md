# 🏆 SuperMotion Awards 2026

## Neural Dreams - Compétition Créative Mondiale

Une plateforme **FWA Gold Standard** de compétition créative internationale célébrant l'excellence en motion design, VFX, et créations assistées par IA.

![SuperMotion Awards](https://img.shields.io/badge/SuperMotion-Awards-orange)
![FWA Standard](https://img.shields.io/badge/FWA-Gold%20Standard-gold)
![React](https://img.shields.io/badge/React-18-blue)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)

---

## ✨ Spécifications FWA Gold Standard Implémentées

### 🎨 Moteur d'Animation
- **GSAP + ScrollTrigger** : Narration par défilement fluide (Scrollytelling)
- **Lenis Smooth Scroll** : Défilement inertiel premium
- **WebGL Canvas** : Effet de réseau neural en arrière-plan

### 🎯 Interactions
- **Cursor Magnétique** : Curseur custom avec traînée et effet magnétique sur les éléments interactifs
- **Grain Cinématographique** : Overlay de grain filmique animé
- **Page Transitions** : Transitions fluides entre les sections

### 🔊 Expérience Audio
- **Audio Ambiant Adaptatif** : Nappe sonore qui évolue selon la section consultée
- **Toggle Élégant** : Contrôle du son avec design minimaliste

### 🚀 Feature Signature : "The Neural Canvas"
Interface interactive permettant d'explorer les couches de production :
- Concept / Storyboard
- Structure / Wireframe  
- Production / Render
- Enhancement / AI Boosted

### 📝 Micro-copy Impactant
> *"We code emotions"*
> *"La compétition créative mondiale où l'humain et la machine coexistent"*

---

## 🏗️ Architecture

### Stack Technique
- **Frontend** : React 18 + Vite
- **Styling** : Tailwind CSS
- **Animations** : GSAP + ScrollTrigger
- **Smooth Scroll** : Lenis
- **Backend** : Supabase (PostgreSQL)
- **Storage** : Supabase Storage

### Structure de la Base de Données

```sql
├── editions          # Éditions annuelles de la compétition
├── categories        # 8 catégories (Motion, VFX, AI, etc.)
├── submissions       # Œuvres soumises par les participants
├── votes            # Votes du public
├── jury_members     # Membres du jury professionnel
└── site_content     # Contenu éditable
```

---

## 🚀 Démarrage Rapide

### 1. Installation des dépendances

```bash
npm install
```

### 2. Configuration Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Exécutez la migration SQL :
   ```bash
   # Dans le SQL Editor de Supabase, exécutez :
   supabase/migrations/002_competition_schema.sql
   ```
3. Créez un bucket storage "media" (public)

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

---

## 📁 Structure du Projet

```
src/
├── components/
│   ├── CursorMagnetic.jsx      # Curseur custom avec trail
│   ├── GrainOverlay.jsx        # Grain filmique
│   ├── AudioAmbient.jsx        # Nappe sonore adaptative
│   ├── NavigationOrbital.jsx   # Navigation plein écran
│   ├── HeroNeural.jsx          # Hero avec effet WebGL
│   ├── StatsTicker.jsx         # Compteurs animés
│   ├── NeuralCanvas.jsx        # Feature signature
│   ├── CategoriesOrbit.jsx     # Grille des catégories
│   ├── SubmissionGallery.jsx   # Galerie des œuvres
│   ├── JurySection.jsx         # Section jury
│   └── Footer.jsx              # Pied de page
├── lib/
│   └── supabaseClient.js       # Client Supabase
├── App.jsx                      # App principale
└── index.css                    # Styles globaux

supabase/
└── migrations/
    └── 002_competition_schema.sql  # Schéma de la compétition
```

---

## 🎨 Les 8 Catégories

| Catégorie | Prix | Description |
|-----------|------|-------------|
| 🎬 Best Motion Design | 25 000 € | Excellence en design cinétique |
| ⚡ Best VFX | 25 000 € | Effets visuels spectaculaires |
| 🔥 Best Experimental | 20 000 € | Créations avant-gardistes |
| 🎥 Best Brand Film | 20 000 € | Films de marque innovants |
| 🤖 Best AI-Assisted | 15 000 € | Créations avec IA |
| 🎞️ Best Short Film | 30 000 € | Courts-métrages narratifs |
| 🎮 Best Interactive | 20 000 € | Expériences interactives |
| 🏆 Grand Prix | 100 000 € | Meilleure œuvre de l'année |

---

## 🌟 Fonctionnalités Clés

### Pour les Visiteurs
- ✨ Expérience immersive FWA
- 🔍 Exploration des œuvres par catégorie
- 🗳️ Vote pour les œuvres favorites
- 📱 Design responsive premium

### Pour les Participants
- 📤 Soumission de projets
- 📊 Suivi des votes et vues
- 🏅 Classement en temps réel

### Pour l'Administration
- 🎛️ Interface d'administration complète
- ✏️ Contenu éditable via Supabase
- 📈 Statistiques détaillées

---

## 🎭 Édition 2026 : Neural Dreams

**Thème** : L'exploration de la frontière entre créativité humaine et intelligence artificielle.

**Tagline** : *"We Code Emotions"*

**Dates importantes** :
- Ouverture des soumissions : 1er Janvier 2026
- Clôture : 31 Mars 2026
- Cérémonie de remise des prix : Juin 2026

---

## 📄 Licence

Projet créé pour SuperMotion Awards - Tous droits réservés.

---

<p align="center">
  <strong>SM</strong><span style="color:#FF6B00">AWARDS</span> 🏆<br>
  <em>Neural Dreams Edition</em>
</p>