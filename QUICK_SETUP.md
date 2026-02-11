# Configuration Rapide - Bucket Média

## ⚡ Étapes essentielles (5 minutes)

### 1. Créer le bucket
```
Supabase Dashboard → Storage → New bucket
- Name: media
- Public bucket: ✅ (coché)
- Create bucket
```

### 2. Créer les 3 politiques
Dans le bucket `media` → onglet **Policies** → **New Policy**

| # | Policy Name | Operation | Roles | Expression |
|---|-------------|-----------|-------|------------|
| 1 | Allow public read | SELECT | anon, authenticated | `true` |
| 2 | Allow authenticated uploads | INSERT | authenticated | `bucket_id = 'media'` |
| 3 | Allow authenticated delete | DELETE | authenticated | `bucket_id = 'media'` |

### 3. Test
Allez sur `http://localhost:5174/admin/media` et uploadez une image.

---

## ❌ Si ça ne marche pas

Vérifiez que vous êtes bien connecté :
1. `/admin/login` → connectez-vous
2. Retournez sur `/admin/media`
3. Réessayez l'upload

## ❌ Si erreur persiste

Vérifiez dans Supabase :
- Le bucket s'appelle bien **media** (minuscules)
- **Public bucket** est bien activé
- Les 3 politiques sont bien créées
- Vous utilisez bien le projet **rhfpzktffbtzrcppcixd**

---

## 💡 Note sur les CORS

Les CORS sont gérés automatiquement par Supabase Storage. Aucune configuration manuelle nécessaire.
