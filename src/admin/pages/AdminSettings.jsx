import React, { useState } from 'react';
import { 
  Globe, 
  Palette, 
  Bell, 
  Shield, 
  Save, 
  RotateCcw,
  Check,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { useSupabase } from '../../lib/SupabaseContext';

/**
 * AdminSettings - Page de gestion des paramètres du site
 * Permet de configurer les paramètres globaux
 */
const AdminSettings = () => {
  const { siteSettings, updateSetting, loading } = useSupabase();
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const tabs = [
    { id: 'general', name: 'Général', icon: Globe },
    { id: 'appearance', name: 'Apparence', icon: Palette },
    { id: 'seo', name: 'SEO & Métadonnées', icon: ExternalLink },
  ];

  const handleSettingChange = async (key, value) => {
    setSaving(true);
    setSaveSuccess(false);
    setSaveError('');

    try {
      const { error } = await updateSetting(key, value);
      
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Paramètres</h1>
        <p className="mt-2 text-zinc-400">
          Configurez les paramètres globaux de votre site
        </p>
      </div>

      {/* Status messages */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
          <Check className="w-5 h-5 text-green-500" />
          <span className="text-green-400">Paramètres sauvegardés avec succès !</span>
        </div>
      )}
      
      {saveError && (
        <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <span className="text-red-400">{saveError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            <nav className="p-2 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors
                      ${isActive 
                        ? 'bg-orange-600 text-white' 
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            {activeTab === 'general' && (
              <GeneralSettings 
                settings={siteSettings} 
                onChange={handleSettingChange}
                saving={saving}
              />
            )}
            {activeTab === 'appearance' && (
              <AppearanceSettings 
                settings={siteSettings} 
                onChange={handleSettingChange}
                saving={saving}
              />
            )}
            {activeTab === 'seo' && (
              <SEOSettings 
                settings={siteSettings} 
                onChange={handleSettingChange}
                saving={saving}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// General Settings
const GeneralSettings = ({ settings, onChange, saving }) => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-lg font-semibold text-white mb-6">Paramètres généraux</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Nom du site
          </label>
          <input
            type="text"
            defaultValue={settings.site_name}
            onBlur={(e) => onChange('site_name', e.target.value)}
            className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
          />
          <p className="mt-1 text-xs text-zinc-500">
            Le nom affiché dans l'onglet du navigateur et les partages
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Slogan
          </label>
          <input
            type="text"
            defaultValue={settings.site_tagline}
            onBlur={(e) => onChange('site_tagline', e.target.value)}
            className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Langue par défaut
          </label>
          <select
            defaultValue={settings.default_language || 'fr'}
            onChange={(e) => onChange('default_language', e.target.value)}
            className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-zinc-800">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={settings.analytics_enabled}
              onChange={(e) => onChange('analytics_enabled', e.target.checked)}
              className="w-4 h-4 rounded border-zinc-600 text-orange-600 focus:ring-orange-600"
            />
            <span className="text-sm text-zinc-300">Activer les analytics</span>
          </label>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              defaultChecked={settings.maintenance_mode}
              onChange={(e) => onChange('maintenance_mode', e.target.checked)}
              className="w-4 h-4 rounded border-zinc-600 text-orange-600 focus:ring-orange-600"
            />
            <span className="text-sm text-zinc-300">Mode maintenance</span>
          </label>
          <span className="text-xs text-zinc-500">
            (Affiche une page de maintenance sur le site public)
          </span>
        </div>
      </div>
    </div>
  );
};

// Appearance Settings
const AppearanceSettings = ({ settings, onChange, saving }) => {
  const [color, setColor] = useState(settings.primary_color || '#ea580c');

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-lg font-semibold text-white mb-6">Apparence</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">
            Couleur primaire
          </label>
          <div className="flex items-center gap-4">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-16 h-10 rounded-lg bg-zinc-950 border border-zinc-800 cursor-pointer"
            />
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="flex-1 px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white font-mono text-sm focus:outline-none focus:border-orange-600 transition-colors"
            />
            <button
              onClick={() => onChange('primary_color', color)}
              disabled={saving}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              Appliquer
            </button>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Cette couleur est utilisée pour les boutons, liens et éléments d'accent
          </p>
        </div>

        <div className="p-4 bg-zinc-950 rounded-lg">
          <p className="text-sm text-zinc-400 mb-4">Aperçu</p>
          <div className="flex items-center gap-4">
            <button 
              className="px-4 py-2 text-white font-medium rounded-lg transition-colors"
              style={{ backgroundColor: color }}
            >
              Bouton primaire
            </button>
            <button 
              className="px-4 py-2 border-2 font-medium rounded-lg transition-colors"
              style={{ borderColor: color, color: color }}
            >
              Bouton outline
            </button>
            <a 
              href="#" 
              className="font-medium hover:underline"
              style={{ color: color }}
            >
              Lien
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// SEO Settings
const SEOSettings = ({ settings, onChange, saving }) => {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-lg font-semibold text-white mb-6">SEO & Métadonnées</h2>
      
      <div className="space-y-6">
        <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
          <h3 className="font-medium text-white mb-4">Français</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Meta titre
              </label>
              <input
                type="text"
                defaultValue={settings.meta_title_fr}
                onBlur={(e) => onChange('meta_title_fr', e.target.value)}
                className="w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
              />
              <p className="mt-1 text-xs text-zinc-500">
                Recommandé: 50-60 caractères
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Meta description
              </label>
              <textarea
                rows={3}
                defaultValue={settings.meta_description_fr}
                onBlur={(e) => onChange('meta_description_fr', e.target.value)}
                className="w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors resize-none"
              />
              <p className="mt-1 text-xs text-zinc-500">
                Recommandé: 150-160 caractères
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-zinc-950 rounded-lg border border-zinc-800">
          <h3 className="font-medium text-white mb-4">English</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Meta titre
              </label>
              <input
                type="text"
                defaultValue={settings.meta_title_en}
                onBlur={(e) => onChange('meta_title_en', e.target.value)}
                className="w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Meta description
              </label>
              <textarea
                rows={3}
                defaultValue={settings.meta_description_en}
                onBlur={(e) => onChange('meta_description_en', e.target.value)}
                className="w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors resize-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
