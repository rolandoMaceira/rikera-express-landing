import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

// TODO: Remove this guard once env vars are configured
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[ToPaquete] Supabase env vars not set. ' +
    'Copy .env.example → .env.local and fill in your project credentials.'
  )
}

// TODO: Connect to Supabase — add database types via `npx supabase gen types typescript`
export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')
