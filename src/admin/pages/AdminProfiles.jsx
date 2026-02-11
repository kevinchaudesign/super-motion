import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  User,
  Check,
  X,
  Mail,
  Linkedin,
  Instagram,
  Image as ImageIcon
} from 'lucide-react';
import { useSupabase } from '../../lib/SupabaseContext';
import { supabase } from '../../lib/supabaseClient';
import MediaLibrary from '../../components/admin/MediaLibrary';

/**
 * AdminProfiles - Page de gestion des membres de l'équipe
 * Permet de créer, modifier, supprimer et activer/désactiver des profils
 */
const AdminProfiles = () => {
  const { profiles, loading, refresh } = useSupabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProfile, setEditingProfile] = useState(null);

  const filteredProfiles = profiles?.filter(profile => {
    return profile.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
           profile.role?.toLowerCase().includes(searchTerm.toLowerCase());
  }) || [];

  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce profil ?')) return;
    
    try {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      refresh();
    } catch (err) {
      alert('Erreur lors de la suppression : ' + err.message);
    }
  };

  const handleToggleActive = async (profile) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ is_active: !profile.is_active })
        .eq('id', profile.id);
      
      if (error) throw error;
      refresh();
    } catch (err) {
      alert('Erreur : ' + err.message);
    }
  };

  const handleEdit = (profile) => {
    setEditingProfile(profile);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingProfile(null);
    setShowModal(true);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Équipe</h1>
          <p className="mt-2 text-zinc-400">
            {profiles?.length || 0} membres au total
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nouveau membre
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Rechercher un membre..."
          className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-orange-600 transition-colors"
        />
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map((profile) => (
          <div
            key={profile.id}
            className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors"
          >
            {/* Avatar */}
            <div className="aspect-square relative bg-zinc-950">
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-20 h-20 text-zinc-700" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => handleEdit(profile)}
                  className="p-2 bg-white text-black rounded-lg hover:bg-orange-600 hover:text-white transition-colors"
                  title="Modifier"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(profile.id)}
                  className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {!profile.is_active && (
                <div className="absolute top-2 left-2 px-2 py-1 bg-zinc-700 text-white text-xs font-medium rounded">
                  Inactif
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-white">{profile.full_name}</h3>
                  <p className="text-sm text-zinc-500">{profile.role}</p>
                </div>
                <button
                  onClick={() => handleToggleActive(profile)}
                  className={`p-1 rounded ${profile.is_active ? 'text-green-500' : 'text-zinc-500'}`}
                  title={profile.is_active ? 'Actif' : 'Inactif'}
                >
                  <Check className="w-5 h-5" />
                </button>
              </div>
              
              {profile.bio && (
                <p className="mt-3 text-sm text-zinc-400 line-clamp-2">
                  {profile.bio}
                </p>
              )}

              <div className="mt-4 flex items-center gap-3">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-zinc-500 hover:text-orange-600 transition-colors"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
                {profile.linkedin_url && (
                  <a
                    href={profile.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-orange-600 transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {profile.instagram_url && (
                  <a
                    href={profile.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-orange-600 transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProfiles.length === 0 && (
        <div className="text-center py-16">
          <User className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white">Aucun membre trouvé</h3>
          <p className="text-zinc-500 mt-2">
            {searchTerm ? 'Essayez une autre recherche' : 'Commencez par ajouter un membre'}
          </p>
          {!searchTerm && (
            <button
              onClick={handleCreate}
              className="mt-4 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors"
            >
              Ajouter un membre
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <ProfileModal
          profile={editingProfile}
          onClose={() => setShowModal(false)}
          onSave={refresh}
        />
      )}
    </div>
  );
};

/**
 * Profile Modal - Formulaire de création/édition de profil
 */
const ProfileModal = ({ profile, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '',
    role: profile?.role || '',
    bio: profile?.bio || '',
    avatar_url: profile?.avatar_url || '',
    email: profile?.email || '',
    linkedin_url: profile?.linkedin_url || '',
    instagram_url: profile?.instagram_url || '',
    is_active: profile?.is_active ?? true,
    display_order: profile?.display_order || 0,
  });
  const [saving, setSaving] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (profile) {
        // Update
        const { error } = await supabase
          .from('profiles')
          .update(formData)
          .eq('id', profile.id);
        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase
          .from('profiles')
          .insert([formData]);
        if (error) throw error;
      }
      
      onSave();
      onClose();
    } catch (err) {
      alert('Erreur : ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-xl">
        <div className="sticky top-0 flex items-center justify-between p-6 bg-zinc-900 border-b border-zinc-800">
          <h2 className="text-xl font-semibold text-white">
            {profile ? 'Modifier le membre' : 'Nouveau membre'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Nom complet *
              </label>
              <input
                type="text"
                required
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Rôle / Fonction
              </label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="Ex: Directeur Créatif"
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Photo de profil
            </label>
            <div className="flex items-center gap-4">
              {/* Aperçu de l'avatar */}
              <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950 flex-shrink-0">
                {formData.avatar_url ? (
                  <img
                    src={formData.avatar_url}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-8 h-8 text-zinc-600" />
                  </div>
                )}
              </div>
              
              {/* Bouton pour ouvrir la médiathèque */}
              <button
                type="button"
                onClick={() => setShowMediaLibrary(true)}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-colors"
              >
                <ImageIcon className="w-4 h-4" />
                {formData.avatar_url ? 'Changer l\'image' : 'Choisir depuis la médiathèque'}
              </button>
              
              {/* Bouton pour supprimer l'image */}
              {formData.avatar_url && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, avatar_url: '' })}
                  className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                  title="Supprimer l'image"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Biographie
            </label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Ordre d'affichage
              </label>
              <input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                LinkedIn
              </label>
              <input
                type="url"
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Instagram
              </label>
              <input
                type="url"
                value={formData.instagram_url}
                onChange={(e) => setFormData({ ...formData, instagram_url: e.target.value })}
                placeholder="https://instagram.com/..."
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="w-4 h-4 rounded border-zinc-600 text-orange-600 focus:ring-orange-600"
              />
              <span className="text-sm text-zinc-300">Actif (visible sur le site)</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-4 pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-zinc-400 hover:text-white transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {saving ? 'Sauvegarde...' : (profile ? 'Mettre à jour' : 'Créer')}
            </button>
          </div>
        </form>
      </div>

      {/* Media Library Modal */}
      {showMediaLibrary && (
        <MediaLibrary
          onSelect={(url) => {
            setFormData({ ...formData, avatar_url: url });
            setShowMediaLibrary(false);
          }}
          onClose={() => setShowMediaLibrary(false)}
          lang="fr"
        />
      )}
    </div>
  );
};

export default AdminProfiles;
