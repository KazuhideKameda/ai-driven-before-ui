import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables');
}

// Service role keyを使用してサーバーサイドでSupabaseクライアントを作成
export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// ユーザー情報の型定義
export interface SupabaseUser {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  image_url?: string;
  created_at?: string;
  updated_at?: string;
}
