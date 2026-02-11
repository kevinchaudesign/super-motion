import React, { useState } from 'react';
import { 
  Layout, 
  Type, 
  Image, 
  Navigation, 
  Save, 
  RotateCcw,
  Check,
  AlertCircle
} from 'lucide-react';
import { useSupabase } from '../../lib/SupabaseContext';

/**
 * AdminContent - Page de gestion du contenu du site
 * Permet d'éditer le Hero, le Lab, le Footer, la Navigation, etc.
 */
const AdminContent = () => {
  const { siteContent, updateContent, loading } = useSupabase();
  const [activeSection, setActiveSection] = useState('hero');
  const [editingContent, setEditingContent] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const sections = [
    { id: 'hero', name: 'Hero', icon: Layout, description: 'Section principale d\'accueil' },
    { id: 'lab', name: 'Hybrid Lab', icon: Image, description: 'Section IA et création' },
    { id: 'footer', name: 'Footer', icon: Layout, description: 'Pied de page et liens' },
    { id: 'navigation', name: 'Navigation', icon: Navigation, description: 'Menu de navigation' },
    { id: 'projects_section', name: 'Projets', icon: Layout, description: 'Section réalisations' },
    { id: 'team_section', name: 'Équipe', icon: Layout, description: 'Section talents' },
  ];

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    setEditingContent(siteContent[sectionId] || {});
    setSaveSuccess(false);
    setSaveError('');
  };

  const handleInputChange = (key, value) => {
    setEditingContent(prev => ({
      ...prev,
      [key]: value
    }));
    setSaveSuccess(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveSuccess(false);
    setSaveError('');

    try {
      const { error } = await updateContent(activeSection, editingContent);
      
      if (error) {
        setSaveError('Erreur lors de la sauvegarde : ' + error.message);
      } else {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      setSaveError('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setEditingContent(siteContent[activeSection] || {});
    setSaveSuccess(false);
    setSaveError('');
  };

  // Initialiser le contenu au chargement
  React.useEffect(() => {
    if (siteContent[activeSection]) {
      setEditingContent(siteContent[activeSection]);
    }
  }, [siteContent, activeSection]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const currentSection = sections.find(s => s.id === activeSection);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Contenu du site</h1>
          <p className="mt-2 text-zinc-400">
            Modifiez le contenu textuel et les paramètres de chaque section
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-zinc-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Réinitialiser
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Sauvegarder
          </button>
        </div>
      </div>

      {/* Status messages */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-green-400">Modifications sauvegardées avec succès !</span>
        </div>
      )}
      
      {saveError && (
        <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-red-400">{saveError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Sections */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-zinc-800">
              <h2 className="font-semibold text-white">Sections</h2>
            </div>
            <nav className="p-2 space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                
                return (
                  <button
                    key={section.id}
                    onClick={() => handleSectionChange(section.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                      ${isActive 
                        ? 'bg-orange-600 text-white' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <p className="font-medium">{section.name}</p>
                      <p className={`text-xs ${isActive ? 'text-orange-200' : 'text-zinc-500'}`}>
                        {section.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content Editor */}
        <div className="lg:col-span-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800">
              <h2 className="text-lg font-semibold text-white">
                {currentSection?.name}
              </h2>
              <p className="text-sm text-zinc-500">
                {currentSection?.description}
              </p>
            </div>

            <div className="p-6 space-y-6">
              {activeSection === 'hero' && (
                <HeroEditor content={editingContent} onChange={handleInputChange} />
              )}
              {activeSection === 'lab' && (
                <LabEditor content={editingContent} onChange={handleInputChange} />
              )}
              {activeSection === 'footer' && (
                <FooterEditor content={editingContent} onChange={handleInputChange} />
              )}
              {activeSection === 'navigation' && (
                <NavigationEditor content={editingContent} onChange={handleInputChange} />
              )}
              {activeSection === 'projects_section' && (
                <ProjectsSectionEditor content={editingContent} onChange={handleInputChange} />
              )}
              {activeSection === 'team_section' && (
                <TeamSectionEditor content={editingContent} onChange={handleInputChange} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Hero Editor Component
const HeroEditor = ({ content, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Badge (FR)"
          value={content.badge || ''}
          onChange={(v) => onChange('badge', v)}
        />
        <TextField
          label="Badge (EN)"
          value={content.badge_en || ''}
          onChange={(v) => onChange('badge_en', v)}
        />
      </div>

      <TextAreaField
        label="Tagline (FR)"
        value={content.tagline || ''}
        onChange={(v) => onChange('tagline', v)}
        rows={3}
      />
      <TextAreaField
        label="Tagline (EN)"
        value={content.tagline_en || ''}
        onChange={(v) => onChange('tagline_en', v)}
        rows={3}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="CTA Principal (FR)"
          value={content.cta_primary || ''}
          onChange={(v) => onChange('cta_primary', v)}
        />
        <TextField
          label="CTA Principal (EN)"
          value={content.cta_primary_en || ''}
          onChange={(v) => onChange('cta_primary_en', v)}
        />
        <TextField
          label="CTA Secondaire (FR)"
          value={content.cta_secondary || ''}
          onChange={(v) => onChange('cta_secondary', v)}
        />
        <TextField
          label="CTA Secondaire (EN)"
          value={content.cta_secondary_en || ''}
          onChange={(v) => onChange('cta_secondary_en', v)}
        />
      </div>

      <h3 className="text-white font-medium pt-4 border-t border-zinc-800">Statistiques</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NumberField
          label="Productions"
          value={content.stat_productions || ''}
          onChange={(v) => onChange('stat_productions', v)}
        />
        <NumberField
          label="Marques"
          value={content.stat_brands || ''}
          onChange={(v) => onChange('stat_brands', v)}
        />
        <NumberField
          label="Années"
          value={content.stat_years || ''}
          onChange={(v) => onChange('stat_years', v)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TextField
          label="Label Productions (FR)"
          value={content.stat_productions_label || ''}
          onChange={(v) => onChange('stat_productions_label', v)}
        />
        <TextField
          label="Label Marques (FR)"
          value={content.stat_brands_label || ''}
          onChange={(v) => onChange('stat_brands_label', v)}
        />
        <TextField
          label="Label Années (FR)"
          value={content.stat_years_label || ''}
          onChange={(v) => onChange('stat_years_label', v)}
        />
      </div>
    </div>
  );
};

// Lab Editor Component
const LabEditor = ({ content, onChange }) => {
  return (
    <div className="space-y-6">
      <TextField
        label="Badge"
        value={content.badge || ''}
        onChange={(v) => onChange('badge', v)}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Titre - De (FR)"
          value={content.title_from || ''}
          onChange={(v) => onChange('title_from', v)}
        />
        <TextField
          label="Titre - De (EN)"
          value={content.title_from_en || ''}
          onChange={(v) => onChange('title_from_en', v)}
        />
        <TextField
          label="Titre - Humain (FR)"
          value={content.title_human || ''}
          onChange={(v) => onChange('title_human', v)}
        />
        <TextField
          label="Titre - Humain (EN)"
          value={content.title_human_en || ''}
          onChange={(v) => onChange('title_human_en', v)}
        />
      </div>

      <TextAreaField
        label="Description (FR)"
        value={content.description || ''}
        onChange={(v) => onChange('description', v)}
        rows={3}
      />
      <TextAreaField
        label="Description (EN)"
        value={content.description_en || ''}
        onChange={(v) => onChange('description_en', v)}
        rows={3}
      />
    </div>
  );
};

// Footer Editor Component
const FooterEditor = ({ content, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="CTA Titre (FR)"
          value={content.cta_title || ''}
          onChange={(v) => onChange('cta_title', v)}
        />
        <TextField
          label="CTA Titre (EN)"
          value={content.cta_title_en || ''}
          onChange={(v) => onChange('cta_title_en', v)}
        />
        <TextField
          label="CTA Sous-titre (FR)"
          value={content.cta_subtitle || ''}
          onChange={(v) => onChange('cta_subtitle', v)}
        />
        <TextField
          label="CTA Sous-titre (EN)"
          value={content.cta_subtitle_en || ''}
          onChange={(v) => onChange('cta_subtitle_en', v)}
        />
      </div>

      <TextAreaField
        label="Description (FR)"
        value={content.description || ''}
        onChange={(v) => onChange('description', v)}
        rows={2}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Email"
          value={content.email || ''}
          onChange={(v) => onChange('email', v)}
          type="email"
        />
        <TextField
          label="Localisation"
          value={content.location || ''}
          onChange={(v) => onChange('location', v)}
        />
      </div>
    </div>
  );
};

// Navigation Editor Component
const NavigationEditor = ({ content, onChange }) => {
  // Simplifié - affiche un message
  return (
    <div className="p-8 text-center">
      <Navigation className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
      <p className="text-zinc-400">
        La navigation est gérée via un tableau d'items. 
        Cette interface avancée sera disponible dans une prochaine mise à jour.
      </p>
    </div>
  );
};

// Projects Section Editor Component
const ProjectsSectionEditor = ({ content, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Titre (FR)"
          value={content.title || ''}
          onChange={(v) => onChange('title', v)}
        />
        <TextField
          label="Titre (EN)"
          value={content.title_en || ''}
          onChange={(v) => onChange('title_en', v)}
        />
        <TextField
          label="Sous-titre (FR)"
          value={content.subtitle || ''}
          onChange={(v) => onChange('subtitle', v)}
        />
        <TextField
          label="Sous-titre (EN)"
          value={content.subtitle_en || ''}
          onChange={(v) => onChange('subtitle_en', v)}
        />
      </div>

      <TextField
        label={'Filtre "Tous" (FR)'}
        value={content.all_filter || ''}
        onChange={(v) => onChange('all_filter', v)}
      />
    </div>
  );
};

// Team Section Editor Component
const TeamSectionEditor = ({ content, onChange }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Titre (FR)"
          value={content.title || ''}
          onChange={(v) => onChange('title', v)}
        />
        <TextField
          label="Titre (EN)"
          value={content.title_en || ''}
          onChange={(v) => onChange('title_en', v)}
        />
      </div>

      <TextField
        label="Label Talents"
        value={content.talents_label || ''}
        onChange={(v) => onChange('talents_label', v)}
      />
    </div>
  );
};

// Form Field Components
const TextField = ({ label, value, onChange, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium text-zinc-300 mb-2">
      {label}
    </label>
    <input
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600 transition-colors"
    />
  </div>
);

const NumberField = ({ label, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-zinc-300 mb-2">
      {label}
    </label>
    <input
      type="number"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600 transition-colors"
    />
  </div>
);

const TextAreaField = ({ label, value, onChange, rows = 4 }) => (
  <div>
    <label className="block text-sm font-medium text-zinc-300 mb-2">
      {label}
    </label>
    <textarea
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-orange-600 focus:ring-1 focus:ring-orange-600 transition-colors resize-none"
    />
  </div>
);

export default AdminContent;
