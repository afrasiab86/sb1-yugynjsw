import { createClient } from '@supabase/supabase-js'

// Fallback configuration - will work even without env vars
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://bdgndykyphrkkvswdsql.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkZ25keWt5cGhya2t2c3dkc3FsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ2NzI2NzEsImV4cCI6MjA1MDI0ODY3MX0.VQzNpHQqtJjuUOtlXJmOQOmkVOHGkwJOQOQOQOQOQOQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Test connection
export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1)
    return !error
  } catch {
    return false
  }
}