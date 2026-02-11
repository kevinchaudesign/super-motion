import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';

// Create Supabase client
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    db: {
      schema: 'public',
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  }
);

const SupabaseContext = createContext();

/**
 * SupabaseProvider - Context Provider for FWA-level data management
 * 
 * Provides centralized access to:
 * - profiles: Team members data (full_name, avatar_url)
 * - projects: Portfolio projects with all metadata
 * - siteContent: Editable site content (hero, sections, footer)
 * - siteSettings: Global site settings
 * - loading: Global loading state with skeleton support
 * - error: Error handling for graceful degradation
 * - realtime subscriptions ready for live updates
 */
export const SupabaseProvider = ({ children }) => {
  const [profiles, setProfiles] = useState([]);
  const [projects, setProjects] = useState([]);
  const [siteContent, setSiteContent] = useState({});
  const [siteSettings, setSiteSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRealtime, setIsRealtime] = useState(false);

  /**
   * Fetch all data from Supabase
   * Uses Promise.all for parallel fetching
   */
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [profilesRes, projectsRes, siteContentRes, siteSettingsRes] = await Promise.all([
        supabase
          .from('profiles')
          .select('id, full_name, avatar_url, role, bio, created_at')
          .order('created_at', { ascending: true }),
        supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('site_content')
          .select('*')
          .eq('is_active', true),
        supabase
          .from('site_settings')
          .select('*')
      ]);

      if (profilesRes.error) throw profilesRes.error;
      if (projectsRes.error) throw projectsRes.error;
      if (siteContentRes.error) throw siteContentRes.error;
      if (siteSettingsRes.error) throw siteSettingsRes.error;

      setProfiles(profilesRes.data || []);
      setProjects(projectsRes.data || []);
      
      // Transform site content into key-value object
      const contentMap = {};
      (siteContentRes.data || []).forEach(item => {
        contentMap[item.key] = item.content;
      });
      setSiteContent(contentMap);
      
      // Transform site settings into key-value object
      const settingsMap = {};
      (siteSettingsRes.data || []).forEach(item => {
        settingsMap[item.key] = item.value;
      });
      setSiteSettings(settingsMap);
    } catch (err) {
      console.error('[SupabaseContext] Error fetching data:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Get content by key with language support
   * @param {string} key - Content key
   * @param {string} lang - Language ('fr' or 'en')
   * @returns {any} Content value
   */
  const getContent = useCallback((key, lang = 'fr') => {
    const content = siteContent[key];
    if (!content) return null;
    
    // If content is a string, return it
    if (typeof content === 'string') return content;
    
    // If content is an object, try to get the language-specific version
    if (typeof content === 'object') {
      // Try to get language-specific value for string fields
      const langSuffix = lang === 'en' ? '_en' : '';
      const result = {};
      
      Object.keys(content).forEach(k => {
        if (k.endsWith('_en')) {
          // Skip English-specific keys, they'll be handled by their French counterpart
          return;
        }
        
        const langKey = k + langSuffix;
        if (content[langKey] !== undefined) {
          result[k] = content[langKey];
        } else {
          result[k] = content[k];
        }
      });
      
      return result;
    }
    
    return content;
  }, [siteContent]);

  /**
   * Get setting by key
   * @param {string} key - Setting key
   * @param {any} defaultValue - Default value if not found
   * @returns {any} Setting value
   */
  const getSetting = useCallback((key, defaultValue = null) => {
    return siteSettings[key] !== undefined ? siteSettings[key] : defaultValue;
  }, [siteSettings]);

  /**
   * Update site content (admin only)
   * @param {string} key - Content key
   * @param {object} content - New content
   */
  const updateContent = useCallback(async (key, content) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('site_content')
        .update({ 
          content,
          updated_by: user?.id 
        })
        .eq('key', key)
        .select()
        .single();
      
      if (error) throw error;
      
      // Update local state
      setSiteContent(prev => ({
        ...prev,
        [key]: content
      }));
      
      return { data, error: null };
    } catch (err) {
      console.error('[SupabaseContext] Error updating content:', err);
      return { data: null, error: err };
    }
  }, []);

  /**
   * Update site setting (admin only)
   * @param {string} key - Setting key
   * @param {any} value - New value
   */
  const updateSetting = useCallback(async (key, value) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('site_settings')
        .update({ 
          value,
          updated_by: user?.id 
        })
        .eq('key', key)
        .select()
        .single();
      
      if (error) throw error;
      
      // Update local state
      setSiteSettings(prev => ({
        ...prev,
        [key]: value
      }));
      
      return { data, error: null };
    } catch (err) {
      console.error('[SupabaseContext] Error updating setting:', err);
      return { data: null, error: err };
    }
  }, []);

  /**
   * Setup Real-time subscriptions
   * FWA-level: Instant updates when data changes in Supabase
   */
  const setupRealtime = useCallback(() => {
    // Subscribe to profiles changes
    const profilesChannel = supabase
      .channel('profiles-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'profiles',
        },
        (payload) => {
          console.log('[Realtime] Profiles change:', payload);
          fetchData(); // Refresh all data on change
        }
      )
      .subscribe();

    // Subscribe to projects changes
    const projectsChannel = supabase
      .channel('projects-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'projects',
        },
        (payload) => {
          console.log('[Realtime] Projects change:', payload);
          fetchData(); // Refresh all data on change
        }
      )
      .subscribe();

    // Subscribe to site_content changes
    const siteContentChannel = supabase
      .channel('site-content-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_content',
        },
        (payload) => {
          console.log('[Realtime] Site content change:', payload);
          fetchData(); // Refresh all data on change
        }
      )
      .subscribe();

    // Subscribe to site_settings changes
    const siteSettingsChannel = supabase
      .channel('site-settings-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_settings',
        },
        (payload) => {
          console.log('[Realtime] Site settings change:', payload);
          fetchData(); // Refresh all data on change
        }
      )
      .subscribe();

    setIsRealtime(true);

    // Cleanup function
    return () => {
      supabase.removeChannel(profilesChannel);
      supabase.removeChannel(projectsChannel);
      supabase.removeChannel(siteContentChannel);
      supabase.removeChannel(siteSettingsChannel);
      setIsRealtime(false);
    };
  }, [fetchData]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Setup realtime subscriptions
  useEffect(() => {
    const cleanup = setupRealtime();
    return () => {
      if (cleanup) cleanup();
    };
  }, [setupRealtime]);

  // Memoized context value for performance
  const value = {
    supabase,
    profiles,
    projects,
    siteContent,
    siteSettings,
    loading,
    error,
    isRealtime,
    refresh: fetchData,
    getContent,
    getSetting,
    updateContent,
    updateSetting,
  };

  return (
    <SupabaseContext.Provider value={value}>
      {children}
    </SupabaseContext.Provider>
  );
};

/**
 * Custom hook to access Supabase context
 * @returns {Object} Supabase context value
 */
export const useSupabase = () => {
  const context = useContext(SupabaseContext);
  if (!context) {
    throw new Error('useSupabase must be used within a SupabaseProvider');
  }
  return context;
};

export default SupabaseContext;
