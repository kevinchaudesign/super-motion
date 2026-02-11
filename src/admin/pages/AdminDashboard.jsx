import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Briefcase, 
  Users, 
  Settings, 
  ArrowRight,
  Activity,
  TrendingUp,
  Clock
} from 'lucide-react';
import { useSupabase } from '../../lib/SupabaseContext';
import { useAuth } from '../../lib/AuthContext';

/**
 * AdminDashboard - Tableau de bord de l'administration
 * Affiche les statistiques et les accès rapides
 */
const AdminDashboard = () => {
  const { projects, profiles, siteContent, loading } = useSupabase();
  const { user } = useAuth();

  const stats = [
    { 
      name: 'Projets', 
      value: projects?.length || 0, 
      icon: Briefcase, 
      color: 'bg-blue-600',
      href: '/admin/projects'
    },
    { 
      name: 'Membres', 
      value: profiles?.length || 0, 
      icon: Users, 
      color: 'bg-green-600',
      href: '/admin/profiles'
    },
    { 
      name: 'Sections', 
      value: Object.keys(siteContent).length, 
      icon: FileText, 
      color: 'bg-purple-600',
      href: '/admin/content'
    },
  ];

  const quickActions = [
    { name: 'Ajouter un projet', href: '/admin/projects', icon: Briefcase, color: 'text-blue-400' },
    { name: 'Ajouter un membre', href: '/admin/profiles', icon: Users, color: 'text-green-400' },
    { name: 'Modifier le hero', href: '/admin/content', icon: FileText, color: 'text-purple-400' },
    { name: 'Paramètres du site', href: '/admin/settings', icon: Settings, color: 'text-orange-400' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Tableau de bord</h1>
        <p className="mt-2 text-zinc-400">
          Bienvenue, {user?.email}. Voici un aperçu de votre site.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.name}
              to={stat.href}
              className="group bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-400">{stat.name}</p>
                  <p className="mt-2 text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`p-3 ${stat.color} rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-zinc-500 group-hover:text-orange-600 transition-colors">
                <span>Gérer</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.name}
                to={action.href}
                className="flex items-center gap-3 p-4 bg-zinc-950 border border-zinc-800 rounded-lg hover:border-zinc-700 transition-colors group"
              >
                <Icon className={`w-5 h-5 ${action.color}`} />
                <span className="text-sm font-medium text-zinc-300 group-hover:text-white">
                  {action.name}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-semibold text-white">Activité récente</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
              <div>
                <p className="text-sm text-zinc-300">Site connecté à Supabase</p>
                <p className="text-xs text-zinc-500">En temps réel</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
              <div>
                <p className="text-sm text-zinc-300">{projects?.length || 0} projets chargés</p>
                <p className="text-xs text-zinc-500">Données synchronisées</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
              <div>
                <p className="text-sm text-zinc-300">{profiles?.length || 0} profils chargés</p>
                <p className="text-xs text-zinc-500">Données synchronisées</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-lg font-semibold text-white">Statut du site</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-zinc-300">Base de données</span>
              </div>
              <span className="text-xs text-green-400">Connectée</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-zinc-300">Temps réel</span>
              </div>
              <span className="text-xs text-green-400">Actif</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-zinc-500" />
                <span className="text-sm text-zinc-300">Dernière mise à jour</span>
              </div>
              <span className="text-xs text-zinc-500">
                {new Date().toLocaleTimeString('fr-FR')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Documentation */}
      <div className="bg-gradient-to-r from-orange-600/20 to-purple-600/20 border border-orange-600/20 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-2">Besoin d'aide ?</h2>
        <p className="text-sm text-zinc-400 mb-4">
          Consultez la documentation pour apprendre à utiliser l'interface d'administration.
        </p>
        <div className="flex gap-4">
          <a
            href="https://supabase.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-orange-600 hover:text-orange-500 transition-colors"
          >
            Documentation Supabase →
          </a>
          <Link
            to="/admin/content"
            className="text-sm text-orange-600 hover:text-orange-500 transition-colors"
          >
            Modifier le contenu →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
