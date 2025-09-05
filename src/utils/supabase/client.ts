import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Skip Supabase in development mode or if not configured
  if (process.env.NEXT_PUBLIC_APP_MODE === 'development' || 
      !process.env.NEXT_PUBLIC_SUPABASE_URL || 
      !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    // Return a mock client for development mode
    return null
  }
  
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}