
const SUPABASE_URL = 'https://yhehmpezzmswuomcagji.supabase.co';
const SUPABASE_KEY = 'sb_publishable_w6_UQlFetyHWdj0P9QKpSA_6XjiaMlM';

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);


window.supabase = client;
if (typeof window !== 'undefined') {
  const globalSupabase = window.supabase;
  if (globalSupabase && typeof globalSupabase.createClient === 'function') {
    if (!globalSupabase._isSupabaseClient) {

      window.supabase = globalSupabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      
      window.supabase._isSupabaseClient = true;
    }
  } else {
    console.error("Supabase client library not found. Please include the CDN before this file, for example:\n<script src=\"https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2\"></script>");
  }
}
