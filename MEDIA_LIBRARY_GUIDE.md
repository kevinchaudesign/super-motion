# Guide d'utilisation - Médiathèque AVIF

## Vue d'ensemble

La médiathèque intelligente avec pipeline AVIF est un composant centralisé qui permet :
- **Upload et conversion automatique** des images en format AVIF
- **Optimisation des performances** (LCP - Largest Contentful Paint)
- **Gestion centralisée** des assets médias
- **Interface bilingue** (FR/EN)

---

## 📦 Dépendances installées

```bash
npm install browser-image-compression
```

Déjà présentes :
- `lucide-react` (icônes)
- `@supabase/supabase-js` (storage)

---

## 🔧 Configuration Supabase

### 1. Créer le bucket "media"

Dans votre dashboard Supabase :

```sql
-- Créer le bucket via l'interface Storage
-- Nom : media
-- Type : Public (pour les URLs publiques)
```

### 2. Politiques de sécurité (RLS)

Ajoutez ces politiques pour le bucket `media` :

```sql
-- Politique pour lire les fichiers (public)
CREATE POLICY "Allow public read access" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');

-- Politique pour uploader (utilisateurs authentifiés)
CREATE POLICY "Allow authenticated uploads" ON storage.objects
  FOR INSERT TO authenticated WITH CHECK (bucket_id = 'media');

-- Politique pour supprimer (utilisateurs authentifiés)
CREATE POLICY "Allow authenticated delete" ON storage.objects
  FOR DELETE TO authenticated USING (bucket_id = 'media');
```

---

## 🚀 Utilisation du composant

### Import

```jsx
import MediaLibrary from '../components/admin/MediaLibrary';
```

### Intégration de base

```jsx
const [showMediaLibrary, setShowMediaLibrary] = useState(false);
const [imageUrl, setImageUrl] = useState('');

// ...

<button onClick={() => setShowMediaLibrary(true)}>
  Choisir une image
</button>

{showMediaLibrary && (
  <MediaLibrary
    onSelect={(url) => {
      setImageUrl(url);
      setShowMediaLibrary(false);
    }}
    onClose={() => setShowMediaLibrary(false)}
    lang="fr"  // ou "en"
  />
)}
```

### Props du composant

| Prop | Type | Requis | Description |
|------|------|--------|-------------|
| `onSelect` | Function | ✅ | Callback avec l'URL de l'image sélectionnée |
| `onClose` | Function | ✅ | Callback pour fermer la modale |
| `lang` | String | ❌ | Langue ('fr' ou 'en'), défaut: 'fr' |

---

## 📁 Structure des fichiers

```
src/
├── components/
│   └── admin/
│       └── MediaLibrary.jsx    # Composant principal
├── admin/
│   └── pages/
│       ├── AdminProfiles.jsx   # Intégration avatar_url
│       └── AdminProjects.jsx   # Intégration thumbnail_url
```

---

## ⚙️ Spécifications techniques de conversion

### Configuration AVIF

```javascript
const options = {
  maxSizeMB: 1,              // Taille max 1MB
  maxWidthOrHeight: 1920,    // Dimensions max
  useWebWorker: true,        // Web worker pour performance
  fileType: 'image/avif',    // Format de sortie
  initialQuality: 0.8,       // Qualité 0.8 (optimal LCP)
  preserveExif: false        // Sans métadonnées
};
```

### Formats supportés en upload

- JPG/JPEG
- PNG
- WebP

### Sortie

- **AVIF uniquement** - Tous les fichiers sont convertis
- Nom de fichier : `{timestamp}-{nom-original}.avif`

---

## 🎨 UI/UX Features

### Interface
- Grille responsive (2 à 6 colonnes selon la taille d'écran)
- Drag & drop support
- Aperçu en temps réel
- Badge AVIF sur les images converties

### Actions
- Upload avec conversion automatique
- Sélection d'image
- Suppression (avec confirmation)
- Footer de confirmation

### États de chargement
- Spinner pendant l'upload/conversion
- Animation de sélection
- Messages d'erreur traduits

---

## 🌐 Internationalisation

Les textes sont disponibles en français et anglais :

```javascript
const t = {
  fr: {
    title: 'Médiathèque AVIF',
    upload: 'Upload',
    converting: 'Conversion...',
    // ...
  },
  en: {
    title: 'AVIF Media Library',
    upload: 'Upload',
    converting: 'Converting...',
    // ...
  }
};
```

---

## 🔄 Intégration existante

### AdminProfiles (avatar_url)

Le champ URL texte a été remplacé par :
- Aperçu de l'avatar (64x64px)
- Bouton "Choisir depuis la médiathèque"
- Bouton de suppression

### AdminProjects (thumbnail_url)

Le champ URL texte a été remplacé par :
- Aperçu du thumbnail (96x64px)
- Bouton "Choisir depuis la médiathèque"
- Bouton de suppression

---

## 📊 Avantages performances

### AVIF vs autres formats

| Format | Taille relative | Qualité |
|--------|-----------------|---------|
| AVIF   | ~50%           | Excellente |
| WebP   | ~70%           | Très bonne |
| JPEG   | 100%           | Bonne |
| PNG    | 150-300%       | Sans perte |

### Impact LCP (Largest Contentful Paint)

- Images plus légères = chargement plus rapide
- Meilleur score Core Web Vitals
- Avantage pour le référencement (SEO)

---

## 🛠️ Dépannage

### Problème : "Erreur lors de la conversion/upload"

**Solutions :**
1. Vérifier que le bucket "media" existe dans Supabase
2. Vérifier les politiques RLS
3. Vérifier les variables d'environnement Supabase

### Problème : L'image ne s'affiche pas

**Solutions :**
1. Vérifier que le bucket est en mode "Public"
2. Vérifier l'URL dans la console navigateur
3. Vérifier les CORS dans Supabase Storage

### Problème : Conversion lente

**Solutions :**
1. Réduire `maxWidthOrHeight` dans les options
2. Vérifier que `useWebWorker: true` est activé
3. Limiter la taille des fichiers uploadés

---

## 🔮 Améliorations futures possibles

- [ ] Pagination pour les grandes bibliothèques
- [ ] Recherche par nom de fichier
- [ ] Filtres par date/format
- [ ] Upload multiple
- [ ] Génération de thumbnails
- [ ] Intégration avec d'autres composants admin

---

## 📞 Support

Pour toute question ou problème :
1. Vérifier ce guide
2. Consulter les logs de la console navigateur
3. Vérifier la configuration Supabase
