type AppEnvironment = {
  apiUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
};

const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();

export const environment: AppEnvironment = {
  apiUrl: apiUrl || 'http://localhost:8000',
  supabaseUrl: supabaseUrl || '',
  supabaseAnonKey: supabaseAnonKey || '',
};
