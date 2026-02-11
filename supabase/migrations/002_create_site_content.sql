-- ============================================================================
-- SUPERMOTION - Site Content Migration
-- Crée les tables pour le contenu éditable du site
-- ============================================================================

-- ============================================================================
-- TABLE: site_content
-- Stocke tout le contenu textuel éditable du site (hero, sections, footer)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.site_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT NOT NULL UNIQUE,
    content JSONB NOT NULL DEFAULT '{}',
    section TEXT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID REFERENCES auth.users(id)
);

-- Activer Row Level Security
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Supprimer les politiques existantes si elles existent
DROP POLICY IF EXISTS "Allow public read access to active site content" ON public.site_content;
DROP POLICY IF EXISTS "Allow authenticated users to manage site content" ON public.site_content;

-- Politique: tout le monde peut lire le contenu actif
CREATE POLICY "Allow public read access to active site content"
    ON public.site_content
    FOR SELECT
    USING (is_active = true);

-- Politique: seuls les utilisateurs authentifiés peuvent modifier
CREATE POLICY "Allow authenticated users to manage site content"
    ON public.site_content
    FOR ALL
    USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- Index pour les performances
CREATE INDEX IF NOT EXISTS idx_site_content_section ON public.site_content(section);
CREATE INDEX IF NOT EXISTS idx_site_content_key ON public.site_content(key);
CREATE INDEX IF NOT EXISTS idx_site_content_is_active ON public.site_content(is_active);

-- Trigger pour mettre à jour updated_at
DROP TRIGGER IF EXISTS update_site_content_updated_at ON public.site_content;
CREATE TRIGGER update_site_content_updated_at
    BEFORE UPDATE ON public.site_content
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- TABLE: site_settings
-- Stocke les paramètres globaux du site
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT NOT NULL UNIQUE,
    value JSONB NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('text', 'number', 'boolean', 'json', 'array')),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    updated_by UUID REFERENCES auth.users(id)
);

-- Activer Row Level Security
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Supprimer les politiques existantes si elles existent
DROP POLICY IF EXISTS "Allow public read access to site settings" ON public.site_settings;
DROP POLICY IF EXISTS "Allow authenticated users to manage site settings" ON public.site_settings;

-- Politiques
CREATE POLICY "Allow public read access to site settings"
    ON public.site_settings
    FOR SELECT
    USING (true);

CREATE POLICY "Allow authenticated users to manage site settings"
    ON public.site_settings
    FOR ALL
    USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- Trigger pour mettre à jour updated_at
DROP TRIGGER IF EXISTS update_site_settings_updated_at ON public.site_settings;
CREATE TRIGGER update_site_settings_updated_at
    BEFORE UPDATE ON public.site_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- DONNÉES INITIALES - HERO SECTION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('hero', 'hero', '{
  "badge": "Production Augmentée • Paris",
  "badge_en": "Augmented Production • Paris",
  "title": "SUPERMOTION",
  "tagline": "Où la pellicule rencontre le pixel. Un studio de production augmentée fusionnant expertise humaine et puissance de l''IA.",
  "tagline_en": "Where film meets pixel. An augmented production studio merging human expertise with AI power.",
  "cta_primary": "Voir les réalisations",
  "cta_primary_en": "View our work",
  "cta_secondary": "Showreel 2024",
  "cta_secondary_en": "Showreel 2024",
  "stat_productions": "200",
  "stat_productions_label": "Productions",
  "stat_productions_label_en": "Productions",
  "stat_brands": "50",
  "stat_brands_label": "Marques",
  "stat_brands_label_en": "Brands",
  "stat_years": "15",
  "stat_years_label": "Ans",
  "stat_years_label_en": "Years",
  "scroll_indicator": "Défiler",
  "scroll_indicator_en": "Scroll",
  "live_indicator": "Supabase Real-time"
}'::jsonb, 'Contenu de la section Hero');

-- ============================================================================
-- DONNÉES INITIALES - HYBRID LAB SECTION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('lab', 'lab', '{
  "badge": "The Hybrid Lab",
  "title_from": "DE ",
  "title_human": "L''HUMAIN",
  "title_to": " À L''",
  "title_ai": "IA",
  "title_from_en": "FROM ",
  "title_human_en": "HUMAN",
  "title_to_en": " TO ",
  "title_ai_en": "AI",
  "description": "Faites glisser pour découvrir comment nous sublimons chaque tournage avec l''intelligence artificielle. La magie opère entre la pellicule et le pixel.",
  "description_en": "Drag to discover how we enhance every shoot with artificial intelligence. The magic happens between film and pixel.",
  "instructions": "Glissez ou utilisez les flèches ← → pour comparer",
  "instructions_en": "Drag or use arrows ← → to compare",
  "original_label": "Original",
  "augmented_label": "Augmenté",
  "original_label_en": "Original",
  "augmented_label_en": "Augmented",
  "ai_version": "Version IA",
  "ai_version_en": "AI Version",
  "ai_generation": "Génération augmentée",
  "ai_generation_en": "Augmented Generation",
  "real_filming": "Tournage Réel",
  "real_filming_en": "Real Filming",
  "original_film": "Pellicule originale",
  "original_film_en": "Original Film",
  "features": [
    {
      "icon": "Film",
      "title": "Tournage Premium",
      "title_en": "Premium Filming",
      "description": "Équipement cinéma 6K-8K, éclairage professionnel, direction artistique experte.",
      "description_en": "6K-8K cinema equipment, professional lighting, expert art direction."
    },
    {
      "icon": "Cpu",
      "title": "Génération IA",
      "title_en": "AI Generation",
      "description": "Modèles génératifs avancés pour l''upscaling, le compositing et les effets visuels.",
      "description_en": "Advanced generative models for upscaling, compositing and visual effects."
    },
    {
      "icon": "Sparkles",
      "title": "Post-Production",
      "title_en": "Post-Production",
      "description": "Étalonnage cinématographique, VFX, motion design et mastering final.",
      "description_en": "Cinematic color grading, VFX, motion design and final mastering."
    }
  ]
}'::jsonb, 'Contenu de la section Hybrid Lab');

-- ============================================================================
-- DONNÉES INITIALES - FOOTER SECTION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('footer', 'footer', '{
  "cta_title": "CRÉONS",
  "cta_title_en": "LET''S CREATE",
  "cta_subtitle": "L''EXTRAORDINAIRE",
  "cta_subtitle_en": "THE EXTRAORDINARY",
  "cta_description": "Votre projet mérite une production de niveau international. Discutons de votre vision.",
  "cta_description_en": "Your project deserves world-class production. Let''s discuss your vision.",
  "cta_button": "Démarrer un projet",
  "cta_button_en": "Start a project",
  "description": "Studio de production audiovisuelle augmentée. Vision cinématographique premium pour marques de luxe.",
  "description_en": "Augmented audiovisual production studio. Premium cinematic vision for luxury brands.",
  "email": "contact@super-motion.fr",
  "location": "Paris, France",
  "social_links": [
    { "platform": "instagram", "url": "#", "label": "Instagram" },
    { "platform": "twitter", "url": "#", "label": "Twitter" },
    { "platform": "youtube", "url": "#", "label": "YouTube" },
    { "platform": "linkedin", "url": "#", "label": "LinkedIn" }
  ],
  "links_studio_label": "Studio",
  "links_studio_label_en": "Studio",
  "links_studio": [
    { "label": "Notre approche", "label_en": "Our Approach", "href": "#approach" },
    { "label": "L''équipe", "label_en": "The Team", "href": "#team" },
    { "label": "Carrières", "label_en": "Careers", "href": "#careers" },
    { "label": "Contact", "label_en": "Contact", "href": "#contact" }
  ],
  "links_services_label": "Services",
  "links_services_label_en": "Services",
  "links_services": [
    { "label": "Production", "label_en": "Production", "href": "#production" },
    { "label": "Post-production", "label_en": "Post-Production", "href": "#postproduction" },
    { "label": "Direction artistique", "label_en": "Art Direction", "href": "#artdirection" },
    { "label": "Motion Design", "label_en": "Motion Design", "href": "#motion" }
  ],
  "links_legal_label": "Légal",
  "links_legal_label_en": "Legal",
  "links_legal": [
    { "label": "Mentions légales", "label_en": "Legal Notice", "href": "#legal" },
    { "label": "Confidentialité", "label_en": "Privacy", "href": "#privacy" },
    { "label": "Cookies", "label_en": "Cookies", "href": "#cookies" }
  ],
  "copyright": "Tous droits réservés",
  "copyright_en": "All rights reserved"
}'::jsonb, 'Contenu du Footer');

-- ============================================================================
-- DONNÉES INITIALES - NAVIGATION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('navigation', 'navigation', '{
  "items": [
    {
      "id": "home",
      "label": "Accueil",
      "label_en": "Home",
      "subtitle": "Production Augmentée",
      "subtitle_en": "Augmented Production",
      "href": "#hero"
    },
    {
      "id": "work",
      "label": "Réalisations",
      "label_en": "Work",
      "subtitle": "Projets",
      "subtitle_en": "Projects",
      "href": "#work"
    },
    {
      "id": "team",
      "label": "La Maison",
      "label_en": "The House",
      "subtitle": "Talents",
      "subtitle_en": "Talents",
      "href": "#talents"
    },
    {
      "id": "lab",
      "label": "Hybrid Lab",
      "label_en": "Hybrid Lab",
      "subtitle": "IA & Création",
      "subtitle_en": "AI & Creation",
      "href": "#hybrid-lab"
    },
    {
      "id": "contact",
      "label": "Contact",
      "label_en": "Contact",
      "subtitle": "Paris / Monde",
      "subtitle_en": "Paris / Worldwide",
      "href": "#contact"
    }
  ]
}'::jsonb, 'Contenu de la Navigation');

-- ============================================================================
-- DONNÉES INITIALES - PROJECTS SECTION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('projects_section', 'projects', '{
  "title": "RÉALISATIONS",
  "title_en": "SELECTED",
  "subtitle": "SÉLECTIONNÉES",
  "subtitle_en": "WORK",
  "all_filter": "Tous",
  "all_filter_en": "All",
  "category_label": "Production",
  "category_label_en": "Production",
  "no_projects": "Aucun projet dans cette catégorie",
  "no_projects_en": "No projects in this category",
  "view_all": "Voir tous les projets",
  "view_all_en": "View all projects",
  "categories": [
    { "id": "all", "label": "Tous", "label_en": "All" },
    { "id": "commercial", "label": "Commercial", "label_en": "Commercial" },
    { "id": "music", "label": "Music Video", "label_en": "Music Video" },
    { "id": "film", "label": "Film", "label_en": "Film" },
    { "id": "brand", "label": "Brand Content", "label_en": "Brand Content" }
  ]
}'::jsonb, 'Contenu de la section Projets');

-- ============================================================================
-- DONNÉES INITIALES - TEAM SECTION
-- ============================================================================
INSERT INTO public.site_content (key, section, content, description) VALUES
('team_section', 'team', '{
  "title": "LA MAISON",
  "title_en": "THE HOUSE",
  "talents_label": "Talents",
  "talents_label_en": "Talents",
  "loading_text": "Chargement...",
  "loading_text_en": "Loading...",
  "no_team": "Aucun talent à afficher pour le moment",
  "no_team_en": "No talents to display at the moment",
  "art_direction": "Direction Artistique",
  "art_direction_en": "Art Direction",
  "location": "Super Motion Paris",
  "location_en": "Super Motion Paris"
}'::jsonb, 'Contenu de la section Équipe');

-- ============================================================================
-- PARAMÈTRES GLOBAUX
-- ============================================================================
INSERT INTO public.site_settings (key, value, type, description) VALUES
('site_name', '"Super Motion"', 'text', 'Nom du site'),
('site_tagline', '"Production Augmentée"', 'text', 'Slogan du site'),
('primary_color', '"#ea580c"', 'text', 'Couleur primaire (orange)'),
('default_language', '"fr"', 'text', 'Langue par défaut'),
('meta_title_fr', '"Super Motion | Production Augmentée à Paris"', 'text', 'Meta titre FR'),
('meta_title_en', '"Super Motion | Augmented Production Studio"', 'text', 'Meta titre EN'),
('meta_description_fr', '"Studio de production audiovisuelle augmentée. Vision cinématographique premium pour marques de luxe."', 'text', 'Meta description FR'),
('meta_description_en', '"Augmented audiovisual production studio. Premium cinematic vision for luxury brands."', 'text', 'Meta description EN'),
('analytics_enabled', 'true', 'boolean', 'Activer les analytics'),
('maintenance_mode', 'false', 'boolean', 'Mode maintenance');

-- ============================================================================
-- COMMENTAIRES POUR DOCUMENTATION
-- ============================================================================
COMMENT ON TABLE public.site_content IS 'Table du contenu éditable du site (hero, sections, footer)';
COMMENT ON TABLE public.site_settings IS 'Table des paramètres globaux du site';
COMMENT ON COLUMN public.site_content.key IS 'Clé unique identifiant le bloc de contenu';
COMMENT ON COLUMN public.site_content.content IS 'Contenu JSONB multilingue (fr/en)';
COMMENT ON COLUMN public.site_content.section IS 'Section du site concernée';

-- Succès !
SELECT 'Migration 002 terminée avec succès !' AS status;