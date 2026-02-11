import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  db: {
    schema: 'public',
  },
});

/**
 * Fetches all profiles from the profiles table
 * @returns {Promise<{data: Array|null, error: Error|null}>}
 */
export async function fetchProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: true });

  return { data, error };
}

/**
 * Fetches a single profile by ID
 * @param {string} id - Profile ID
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function fetchProfileById(id) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

  return { data, error };
}

/**
 * Fetches all projects from the projects table
 * @param {Object} options - Query options
 * @param {boolean} options.featuredOnly - Only fetch featured projects
 * @param {string} options.category - Filter by category
 * @returns {Promise<{data: Array|null, error: Error|null}>}
 */
export async function fetchProjects(options = {}) {
  let query = supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (options.featuredOnly) {
    query = query.eq('is_featured', true);
  }

  if (options.category) {
    query = query.eq('category', options.category);
  }

  const { data, error } = await query;
  return { data, error };
}

/**
 * Fetches a single project by ID
 * @param {string} id - Project ID
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function fetchProjectById(id) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();

  return { data, error };
}

/**
 * Uploads a file to Supabase Storage
 * @param {string} bucket - Storage bucket name
 * @param {string} path - File path in storage
 * @param {File} file - File to upload
 * @returns {Promise<{data: Object|null, error: Error|null}>}
 */
export async function uploadFile(bucket, path, file) {
  const { data, error } = await supabase
    .storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });

  return { data, error };
}

/**
 * Gets a public URL for a file in storage
 * @param {string} bucket - Storage bucket name
 * @param {string} path - File path in storage
 * @returns {string} - Public URL
 */
export function getPublicUrl(bucket, path) {
  const { data } = supabase
    .storage
    .from(bucket)
    .getPublicUrl(path);

  return data.publicUrl;
}