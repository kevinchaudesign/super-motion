-- Migration: Configuration du bucket média pour la médiathèque AVIF
-- Date: 2026-02-11

-- Note: Le bucket doit être créé via l'interface Supabase Storage
-- Cette migration configure les politiques de sécurité (RLS)

-- Activer RLS sur la table storage.objects si ce n'est pas déjà fait
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Supprimer les anciennes politiques si elles existent (pour éviter les doublons)
DROP POLICY IF EXISTS "Allow public read access" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated delete" ON storage.objects;

-- Politique 1: Lecture publique (tout le monde peut voir les images)
CREATE POLICY "Allow public read access"
ON storage.objects
FOR SELECT
USING (bucket_id = 'media');

-- Politique 2: Upload authentifié (utilisateurs connectés)
CREATE POLICY "Allow authenticated uploads"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'media'
  AND (storage.extension(name) = 'avif' 
       OR storage.extension(name) = 'jpg' 
       OR storage.extension(name) = 'jpeg' 
       OR storage.extension(name) = 'png' 
       OR storage.extension(name) = 'webp')
);

-- Politique 3: Suppression authentifiée (utilisateurs connectés)
CREATE POLICY "Allow authenticated delete"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'media');

-- Note: Après avoir exécuté cette migration, assurez-vous que:
-- 1. Le bucket 'media' existe dans Supabase Storage
-- 2. Le bucket est configuré en mode "Public" pour les URLs publiques
-- 3. Les variables d'environnement Supabase sont configurées côté client
