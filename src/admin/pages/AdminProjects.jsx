import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  MoreVertical,
  Filter,
  Image as ImageIcon,
  Check,
  X
} from 'lucide-react';
import { useSupabase } from '../../lib/SupabaseContext';
import { supabase } from '../../lib/supabaseClient';
import MediaLibrary from '../../components/admin/MediaLibrary';

/**
 * AdminProjects - Page de gestion des projets
 * Permet de créer, modifier, supprimer et publier/dépublier des projets
 */
const AdminProjects = () => {
  const { projects, loading, refresh } = useSupabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const categories = [
    { id: 'all', name: 'Tous' },
    { id: 'Publicité', name: 'Publicité' },
    { id: 'Film Corporate', name: 'Film Corporate' },
    { id: 'Mode', name: 'Mode' },
    { id: 'Musique', name: 'Musique' },
  ];

  const filteredProjects = projects?.filter(project => {
    const matchesSearch = project.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || project.category === filterCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const handleDelete = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return;
    
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      refresh();
    } catch (err) {
      alert('Erreur lors de la suppression : ' + err.message);
    }
  };

  const handleTogglePublish = async (project) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update({ is_published: !project.is_published })
        .eq('id', project.id);
      
      if (error) throw error;
      refresh();
    } catch (err) {
      alert('Erreur : ' + err.message);
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowModal(true);
  };

  const handleCreate = () => {
    setEditingProject(null);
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
          <h1 className="text-3xl font-bold text-white">Projets</h1>
          <p className="mt-2 text-zinc-400">
            {projects?.length || 0} projets au total
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Nouveau projet
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher un projet..."
            className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-orange-600 transition-colors"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 transition-colors"
        >
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors"
          >
            {/* Thumbnail */}
            <div className="aspect-video relative bg-zinc-950">
              {project.thumbnail_url ? (
                <img
                  src={project.thumbnail_url}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-zinc-700" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => handleEdit(project)}
                  className="p-2 bg-white text-black rounded-lg hover:bg-orange-600 hover:text-white transition-colors"
                  title="Modifier"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {!project.is_published && (
                <div className="absolute top-2 left-2 px-2 py-1 bg-yellow-600 text-white text-xs font-medium rounded">
                  Brouillon
                </div>
              )}
              {project.is_featured && (
                <div className="absolute top-2 right-2 px-2 py-1 bg-orange-600 text-white text-xs font-medium rounded">
                  Mis en avant
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-white">{project.title}</h3>
                  <p className="text-sm text-zinc-500">{project.client}</p>
                </div>
                <button
                  onClick={() => handleTogglePublish(project)}
                  className={`p-1 rounded ${project.is_published ? 'text-green-500' : 'text-zinc-500'}`}
                  title={project.is_published ? 'Publié' : 'Brouillon'}
                >
                  <Check className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="px-2 py-1 bg-zinc-800 text-zinc-400 text-xs rounded">
                  {project.category}
                </span>
                <span className="text-xs text-zinc-500">{project.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <ImageIcon className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white">Aucun projet trouvé</h3>
          <p className="text-zinc-500 mt-2">
            {searchTerm ? 'Essayez une autre recherche' : 'Commencez par créer un nouveau projet'}
          </p>
          {!searchTerm && (
            <button
              onClick={handleCreate}
              className="mt-4 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors"
            >
              Créer un projet
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <ProjectModal
          project={editingProject}
          onClose={() => setShowModal(false)}
          onSave={refresh}
        />
      )}
    </div>
  );
};

/**
 * Project Modal - Formulaire de création/édition de projet
 */
const ProjectModal = ({ project, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    client: project?.client || '',
    category: project?.category || 'Publicité',
    description: project?.description || '',
    thumbnail_url: project?.thumbnail_url || '',
    video_url: project?.video_url || '',
    year: project?.year || new Date().getFullYear(),
    is_published: project?.is_published ?? true,
    is_featured: project?.is_featured ?? false,
  });
  const [saving, setSaving] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (project) {
        // Update
        const { error } = await supabase
          .from('projects')
          .update(formData)
          .eq('id', project.id);
        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase
          .from('projects')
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
            {project ? 'Modifier le projet' : 'Nouveau projet'}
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
                Titre *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Client
              </label>
              <input
                type="text"
                value={formData.client}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Catégorie
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              >
                <option value="Publicité">Publicité</option>
                <option value="Film Corporate">Film Corporate</option>
                <option value="Mode">Mode</option>
                <option value="Musique">Musique</option>
                <option value="Tourisme">Tourisme</option>
                <option value="Technologie">Technologie</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">
                Année
              </label>
              <input
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">
              Image du projet (thumbnail)
            </label>
            <div className="flex items-center gap-4">
              {/* Aperçu du thumbnail */}
              <div className="relative w-24 h-16 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950 flex-shrink-0">
                {formData.thumbnail_url ? (
                  <img
                    src={formData.thumbnail_url}
                    alt="Thumbnail"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-6 h-6 text-zinc-600" />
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
                {formData.thumbnail_url ? 'Changer l\'image' : 'Choisir depuis la médiathèque'}
              </button>
              
              {/* Bouton pour supprimer l'image */}
              {formData.thumbnail_url && (
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, thumbnail_url: '' })}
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
              URL de la vidéo
            </label>
            <input
              type="url"
              value={formData.video_url}
              onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
              placeholder="https://youtube.com/... ou https://vimeo.com/..."
              className="w-full px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-orange-600"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-4 h-4 rounded border-zinc-600 text-orange-600 focus:ring-orange-600"
              />
              <span className="text-sm text-zinc-300">Publié</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                className="w-4 h-4 rounded border-zinc-600 text-orange-600 focus:ring-orange-600"
              />
              <span className="text-sm text-zinc-300">Mis en avant</span>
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
              {saving ? 'Sauvegarde...' : (project ? 'Mettre à jour' : 'Créer')}
            </button>
          </div>
        </form>
      </div>

      {/* Media Library Modal */}
      {showMediaLibrary && (
        <MediaLibrary
          onSelect={(url) => {
            setFormData({ ...formData, thumbnail_url: url });
            setShowMediaLibrary(false);
          }}
          onClose={() => setShowMediaLibrary(false)}
          lang="fr"
        />
      )}
    </div>
  );
};

export default AdminProjects;
