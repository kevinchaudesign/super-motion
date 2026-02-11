-- ============================================================================
-- SUPERMOTION - Make Existing User Admin
-- Transforme l'utilisateur kevinchaudesign@gmail.com en administrateur
-- ============================================================================

-- Mettre à jour les métadonnées de l'utilisateur pour ajouter le rôle admin
UPDATE auth.users
SET raw_user_meta_data = jsonb_set(
    COALESCE(raw_user_meta_data, '{}'::jsonb),
    '{role}',
    '"admin"'::jsonb
)
WHERE email = 'kevinchaudesign@gmail.com';

-- Vérification que la mise à jour a été effectuée
SELECT 
    id,
    email,
    raw_user_meta_data,
    'Utilisateur promu administrateur avec succès !' AS status
FROM auth.users
WHERE email = 'kevinchaudesign@gmail.com';
