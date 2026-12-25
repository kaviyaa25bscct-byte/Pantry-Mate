import Constants from 'expo-constants';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const extra = Constants.expoConfig?.extra as
  | { supabaseUrl?: string; supabaseAnonKey?: string }
  | undefined;

export const supabase: SupabaseClient | null =
  extra?.supabaseUrl && extra?.supabaseAnonKey
    ? createClient(extra.supabaseUrl, extra.supabaseAnonKey)
    : null;

export const isSupabaseConfigured = supabase !== null;
