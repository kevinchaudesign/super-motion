-- ============================================================================
-- SUPERMOTION - Initial Schema Migration
-- Crée les tables projects et profiles pour le site dynamique
-- ============================================================================

-- Activer l'extension UUID si pas déjà fait
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- TABLE: profiles
-- Stocke les membres de l'équipe (consultants créateurs)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role TEXT,
    bio TEXT,
    linkedin_url TEXT,
    instagram_url TEXT,
    email TEXT,
    is_active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activer Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Supprimer les politiques existantes si elles existent
DROP POLICY IF EXISTS "Allow public read access to active profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow authenticated users to manage profiles" ON public.profiles;

-- Politique: tout le monde peut lire les profils actifs
CREATE POLICY "Allow public read access to active profiles"
    ON public.profiles
    FOR SELECT
    USING (is_active = true);

-- Politique: seuls les utilisateurs authentifiés peuvent modifier
CREATE POLICY "Allow authenticated users to manage profiles"
    ON public.profiles
    FOR ALL
    USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_profiles_is_active ON public.profiles(is_active);
CREATE INDEX IF NOT EXISTS idx_profiles_display_order ON public.profiles(display_order);

-- Trigger pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- TABLE: projects
-- Stocke les réalisations/projets du portfolio
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    client TEXT,
    category TEXT,
    description TEXT,
    thumbnail_url TEXT,
    video_url TEXT,
    is_featured BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT true,
    year INTEGER,
    duration TEXT,
    tags TEXT[],
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activer Row Level Security
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Supprimer les politiques existantes si elles existent
DROP POLICY IF EXISTS "Allow public read access to published projects" ON public.projects;
DROP POLICY IF EXISTS "Allow authenticated users to manage projects" ON public.projects;

-- Politique: tout le monde peut lire les projets publiés
CREATE POLICY "Allow public read access to published projects"
    ON public.projects
    FOR SELECT
    USING (is_published = true);

-- Politique: seuls les utilisateurs authentifiés peuvent modifier
CREATE POLICY "Allow authenticated users to manage projects"
    ON public.projects
    FOR ALL
    USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_projects_is_published ON public.projects(is_published);
CREATE INDEX IF NOT EXISTS idx_projects_is_featured ON public.projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_projects_category ON public.projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_display_order ON public.projects(display_order);

-- Trigger pour mettre à jour updated_at
DROP TRIGGER IF EXISTS update_projects_updated_at ON public.projects;
CREATE TRIGGER update_projects_updated_at
    BEFORE UPDATE ON public.projects
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- DONNÉES DE DÉMONSTRATION - PROJETS
-- ============================================================================
INSERT INTO public.projects (title, client, category, description, thumbnail_url, video_url, is_featured, is_published, year, duration, tags, display_order) VALUES
('L''Essence du Temps', 'LVMH', 'Publicité', 'Une odyssée visuelle explorant la relation entre le temps et le luxe. Filmé en 8K avec des techniques de slow-motion avancées.', 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 2024, '2:45', ARRAY['publicité', 'luxe', 'slow-motion'], 1),
('Horizons Urbains', 'Nike', 'Film Corporate', 'Documentaire immersif sur la culture urbaine et le mouvement. Capturé dans 12 villes à travers le monde.', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 2024, '8:30', ARRAY['corporate', 'documentaire', 'ville'], 2),
('Renaissance', 'Chanel', 'Mode', 'Défilé de mode cinématographique mêlant tradition et innovation digitale.', 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 2023, '5:20', ARRAY['mode', 'défilé', 'luxury'], 3),
('Échos du Futur', 'Renault', 'Publicité', 'Campagne de lancement pour le nouveau véhicule électrique. VFX et motion design innovants.', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, true, 2024, '1:30', ARRAY['automobile', 'VFX', 'publicité'], 4),
('Symphonie Cinétique', 'Philharmonie de Paris', 'Musique', 'Visualisation audiovisuelle de la Symphonie No. 9 de Beethoven.', 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, true, 2023, '12:00', ARRAY['musique', 'culture', 'art'], 5),
('Nordic Tales', 'Visit Norway', 'Tourisme', 'Série de films promotionnels mettant en valeur les paysages nordiques.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, true, 2024, '3:15', ARRAY['tourisme', 'nature', 'drone'], 6),
('Digital Dreams', 'Meta', 'Technologie', 'Exploration des métavers et de la réalité augmentée.', 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, true, 2024, '4:00', ARRAY['technologie', 'VR', 'innovation'], 7),
('Culinary Art', 'Alain Ducasse', 'Gastronomie', 'Portrait intime du chef et de sa philosophie culinaire.', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, true, 2023, '6:45', ARRAY['gastronomie', 'portrait', 'art'], 8);

-- ============================================================================
-- DONNÉES DE DÉMONSTRATION - ÉQUIPE (PROFILES)
-- ============================================================================
INSERT INTO public.profiles (full_name, avatar_url, role, bio, is_active, display_order) VALUES
('Alexandre Dubois', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', 'Directeur Créatif', 'Visionnaire passionné avec 15 ans d''expérience dans la direction artistique. Expert en storytelling visuel et direction de photographie.', true, 1),
('Marie Laurent', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', 'Productrice Exécutive', 'Productrice chevronnée ayant supervisé plus de 200 productions. Maîtrise parfaite de la gestion de projet et des budgets complexes.', true, 2),
('Thomas Moreau', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', 'Directeur de la Photographie', 'DOP primé reconnu pour son approche innovante de la lumière. Spécialiste des formats IMAX et des prises de vue aériennes.', true, 3),
('Sophie Blanc', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80', 'Monteuse Senior', 'Artiste du montage avec un œil unique pour le rythme et la narration. Experte en montage non-linéaire et effets spéciaux.', true, 4),
('Lucas Martin', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', 'Superviseur VFX', 'Magicien des effets visuels ayant travaillé sur des blockbusters hollywoodiens. Expert en composition et animation 3D.', true, 5),
('Emma Petit', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80', 'Directrice Artistique', 'Créative polyvalente alliant sens esthétique et stratégie de marque. Experte en identité visuelle et direction de motion design.', true, 6),
('Nicolas Rousseau', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80', 'Opérateur Drone', 'Pilote professionnel certifié spécialisé dans les prises de vue aériennes cinématographiques. Maîtrise des drones cinéma et FPV.', true, 7),
('Julie Garnier', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80', 'Coloriste', 'Artiste de l''image finissant avec une sensibilité unique pour les palettes colorées. Spécialiste du HDR et du workflow ACES.', true, 8);

-- ============================================================================
-- CONFIGURATION DU BUCKET STORAGE POUR LES MÉDIAS
-- ============================================================================
-- Note: Le bucket doit être créé via l'interface Supabase ou la CLI
-- Instructions:
-- 1. Aller dans Storage > New Bucket
-- 2. Créer un bucket nommé "media"
-- 3. Définir comme public
-- 4. Activer les politiques RLS appropriées

-- ============================================================================
-- COMMENTAIRES POUR DOCUMENTATION
-- ============================================================================
COMMENT ON TABLE public.projects IS 'Table des projets/réalisations du portfolio SuperMotion';
COMMENT ON TABLE public.profiles IS 'Table des membres de l''équipe (consultants créateurs)';
COMMENT ON COLUMN public.projects.thumbnail_url IS 'URL de l''image miniature du projet';
COMMENT ON COLUMN public.projects.video_url IS 'URL de la vidéo (YouTube, Vimeo, ou stockage local)';
COMMENT ON COLUMN public.profiles.avatar_url IS 'URL de la photo de profil';

-- Succès !
SELECT 'Migration 001 terminée avec succès !' AS status;