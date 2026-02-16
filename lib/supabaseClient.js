import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const createSupabaseClient = () => {
    // Check if URL is missing, is the placeholder, or doesn't start with http
    if (!supabaseUrl || supabaseUrl === 'YOUR_SUPABASE_URL' || !supabaseUrl.startsWith('http') || !supabaseAnonKey) {
        console.warn('Supabase URL or Anon Key is missing or invalid. Authentication will not work.')

        const mockChain = () => {
            return {
                select: mockChain,
                order: mockChain,
                eq: mockChain,
                single: mockChain,
                insert: mockChain,
                update: mockChain,
                then: (resolve) => resolve({ data: [], error: { message: 'Supabase keys missing or invalid' } })
            }
        }

        return {
            auth: {
                getSession: async () => ({ data: { session: null }, error: null }),
                getUser: async () => ({ data: { user: null }, error: { message: 'Supabase keys missing or invalid' } }),
                signInWithPassword: async () => ({ data: null, error: { message: 'Supabase keys missing or invalid' } }),
                signUp: async () => ({ data: null, error: { message: 'Supabase keys missing or invalid' } }),
                signOut: async () => ({ error: null }),
                onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
            },
            from: mockChain
        }
    }
    return createClient(supabaseUrl, supabaseAnonKey)
}

export const supabase = createSupabaseClient()
