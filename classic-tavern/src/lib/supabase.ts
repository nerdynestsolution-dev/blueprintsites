import { createClient, SupabaseClient } from '@supabase/supabase-js';

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawSupabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured: boolean = Boolean(
  rawSupabaseUrl &&
    rawSupabaseAnonKey &&
    !rawSupabaseUrl.includes('YOUR_PROJECT_ID') &&
    !rawSupabaseAnonKey.includes('YOUR_SUPABASE_ANON')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawSupabaseUrl!, rawSupabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const STORAGE_BUCKET = 'tavern-media';

/**
 * Uploads an image to the `tavern-media` Supabase Storage bucket when Supabase
 * is configured and an administrator is authenticated.
 * In local preview mode (before Supabase `.env` credentials are configured),
 * converts the uploaded file into a persistent browser Data URL so the owner
 * can test photo uploads in the Admin Dashboard immediately.
 */
export async function uploadImageAsset(
  file: File,
  subfolder: 'menu' | 'specials' | 'events' | 'gallery' | 'logo'
): Promise<{ publicUrl: string; error: string | null }> {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/svg+xml',
  ];
  if (!allowedTypes.includes(file.type)) {
    return {
      publicUrl: '',
      error: 'Unsupported image format. Please use WebP, AVIF, JPG, PNG, or SVG.',
    };
  }

  if (file.size > 5 * 1024 * 1024) {
    return {
      publicUrl: '',
      error: 'File exceeds the 5 MB maximum upload size.',
    };
  }

  if (supabase && isSupabaseConfigured) {
    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, '-')
      .replace(/-+/g, '-');
    const filePath = `${subfolder}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      return {
        publicUrl: '',
        error: `Supabase Storage upload failed: ${uploadError.message}`,
      };
    }

    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
    return { publicUrl: data.publicUrl, error: null };
  }

  // Fallback for local preview before Supabase credentials are added to .env
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        publicUrl: typeof reader.result === 'string' ? reader.result : '',
        error: null,
      });
    };
    reader.onerror = () => {
      resolve({
        publicUrl: '',
        error: 'Failed to read image file in browser.',
      });
    };
    reader.readAsDataURL(file);
  });
}
