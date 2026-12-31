import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../config/env';

export const supabaseConfigured =
  environment.supabaseUrl.length > 0 &&
  environment.supabaseAnonKey.length > 0 &&
  !environment.supabaseUrl.includes('your-project');

export const supabase: SupabaseClient | null = supabaseConfigured
  ? createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    })
  : null;
