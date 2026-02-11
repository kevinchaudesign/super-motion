# Guide de Création du Premier Administrateur

Ce guide explique en détail comment créer votre premier compte administrateur pour accéder à l'interface d'administration SuperMotion.

## 🔧 Prérequis

- Accès au dashboard Supabase de votre projet
- Les migrations SQL (001 et 002) ont été exécutées avec succès

---

## Méthode 1 : Via l'Interface Supabase (Recommandée)

### Étape 1 : Accéder à l'Authentication

1. Connectez-vous à votre dashboard Supabase : https://supabase.com/dashboard
2. Sélectionnez votre projet
3. Dans le menu de gauche, cliquez sur **"Authentication"**

### Étape 2 : Créer un Utilisateur

1. Cliquez sur l'onglet **"Users"**
2. Cliquez sur le bouton **"Add user"** ou **"Invite user"**
3. Choisissez **"Create new user"**
4. Remplissez les informations :
   - **Email** : admin@super-motion.fr (ou votre email)
   - **Password** : Choisissez un mot de passe fort (min. 6 caractères)
5. Cochez **"Auto-confirm email"** pour confirmer automatiquement l'email
6. Cliquez sur **"Create user"**

### Étape 3 : Ajouter le Rôle Admin

1. Dans la liste des utilisateurs, cliquez sur l'utilisateur créé
2. Cliquez sur l'onglet **"Raw metadata"** ou **"User metadata"**
3. Ajoutez le rôle admin en modifiant les métadonnées :

```json
{
  "role": "admin"
}
```

4. Cliquez sur **"Save"**

---

## Méthode 2 : Via le SQL Editor (Alternative)

### Étape 1 : Ouvrir le SQL Editor

1. Dans le dashboard Supabase, cliquez sur **"SQL Editor"** dans le menu de gauche
2. Créez une nouvelle requête

### Étape 2 : Exécuter la Commande SQL

Copiez et collez la commande suivante :

```sql
-- Créer un utilisateur admin
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_user_meta_data,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'admin@super-motion.fr',
  crypt('VotreMotDePasseFort123!', gen_salt('bf')),
  NOW(),
  '{"role": "admin"}'::jsonb,
  NOW(),
  NOW()
);
```

**Modifiez les valeurs :**
- Remplacez `'admin@super-motion.fr'` par votre email
- Remplacez `'VotreMotDePasseFort123!'` par un mot de passe sécurisé

### Étape 3 : Exécuter la Requête

1. Cliquez sur **"Run"** ou **"Execute"**
2. Vérifiez qu'il n'y a pas d'erreur

---

## Méthode 3 : Via l'API Supabase (Pour les Développeurs)

Si vous avez accès à la clé de service (service_role key), vous pouvez créer un admin via l'API :

```bash
curl -X POST 'https://votre-project-id.supabase.co/auth/v1/admin/users' \
  -H 'Authorization: Bearer VOTRE_SERVICE_ROLE_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "email": "admin@super-motion.fr",
    "password": "VotreMotDePasseFort123!",
    "email_confirm": true,
    "user_metadata": {
      "role": "admin"
    }
  }'
```

---

## ✅ Vérification

### Vérifier que l'utilisateur est créé

1. Allez dans **Authentication > Users**
2. Vous devriez voir votre utilisateur avec :
   - Email confirmé (icône verte)
   - Métadonnées contenant `"role": "admin"`

### Tester la connexion

1. Ouvrez votre site : http://localhost:5173/admin/login
2. Entrez vos identifiants :
   - Email : admin@super-motion.fr
   - Mot de passe : Celui que vous avez choisi
3. Cliquez sur **"Se connecter"**
4. Vous devriez être redirigé vers le tableau de bord admin

---

## 🔐 Sécurité

### Bonnes pratiques

1. **Mot de passe fort** : Minimum 12 caractères, avec majuscules, minuscules, chiffres et symboles
2. **Email unique** : Utilisez une adresse email dédiée à l'administration
3. **2FA** : Activez l'authentification à deux facteurs si possible
4. **Rotation** : Changez le mot de passe régulièrement

### Exemple de mot de passe sécurisé

```
SM-Admin-2024!Secure
```

---

## 🆘 Dépannage

### Problème : "Email ou mot de passe incorrect"

**Solutions :**
1. Vérifiez que l'email est bien confirmé dans Supabase
2. Vérifiez que les métadonnées contiennent bien `"role": "admin"`
3. Réinitialisez le mot de passe si nécessaire

### Problème : "Accès refusé" après connexion

**Solutions :**
1. Vérifiez dans Supabase que `raw_user_meta_data` contient :
   ```json
   {"role": "admin"}
   ```
2. Déconnectez-vous et reconnectez-vous
3. Videz le cache du navigateur

### Problème : La table auth.users n'existe pas

**Solution :**
- Assurez-vous d'avoir activé l'authentification dans Supabase :
  1. Allez dans **Authentication > Settings**
  2. Vérifiez que le provider "Email" est activé

---

## 📚 Informations Complémentaires

### Structure des métadonnées utilisateur

L'interface admin vérifie le rôle dans `user.user_metadata.role` :

```javascript
// Dans AuthContext.jsx
const checkAdminRole = async (user) => {
  const userRole = user.user_metadata?.role;
  setIsAdmin(userRole === 'admin');
};
```

### Rôles possibles

- `"admin"` : Accès complet à toutes les fonctionnalités
- `"editor"` : Peut modifier le contenu (à implémenter si besoin)
- `"viewer"` : Lecture seule (à implémenter si besoin)

---

## 🎥 Récapitulatif Visuel

```
Dashboard Supabase
    │
    ├──► Authentication
    │       │
    │       ├──► Users
    │       │       │
    │       │       └──► Add user
    │       │               │
    │       │               ├── Email: admin@super-motion.fr
    │       │               ├── Password: ************
    │       │               └── Auto-confirm: ✓
    │       │
    │       └──► [Cliquez sur l'utilisateur]
    │               │
    │               └──► Raw metadata
    │                       │
    │                       └── {"role": "admin"}
    │
    └──► SQL Editor (alternative)
            │
            └── INSERT INTO auth.users(...)
```

---

## ✨ Prochaines Étapes

Une fois votre administrateur créé :

1. **Connectez-vous** : http://localhost:5173/admin/login
2. **Explorez le dashboard** : Statistiques et aperçu
3. **Modifiez le contenu** : Hero, Projets, Équipe, etc.
4. **Gérez les projets** : Ajoutez vos réalisations
5. **Personnalisez** : Paramètres, couleurs, SEO

Votre interface d'administration est prête à l'emploi ! 🚀
