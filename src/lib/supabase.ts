import { createClient } from '@supabase/supabase-js';

// 注意：在实际项目中，这些值应该从环境变量中获取
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://example.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'example-key';

// 创建Supabase客户端（即使配置无效也不崩溃）
let supabase;
try {
  supabase = createClient(supabaseUrl, supabaseKey);
} catch (error) {
  console.warn('Supabase 配置无效，将使用模拟客户端');
  // 创建一个简单的模拟客户端
  supabase = {
    auth: {
      signIn: async () => ({ error: new Error('请配置真实的 Supabase') }),
      signUp: async () => ({ error: new Error('请配置真实的 Supabase') }),
      signOut: async () => ({}),
      getUser: async () => ({ data: null, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
    }
  } as any;
}

export default supabase;