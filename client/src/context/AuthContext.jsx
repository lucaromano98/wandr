import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(!!supabase)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = (email, password, fullName) =>
    supabase ? supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } }) : Promise.reject(new Error('Supabase non configurato'))

  const signIn = (email, password) =>
    supabase ? supabase.auth.signInWithPassword({ email, password }) : Promise.reject(new Error('Supabase non configurato'))

  const signOut = () =>
    supabase ? supabase.auth.signOut() : Promise.resolve()

  const value = useMemo(
    () => ({ user, loading, signUp, signIn, signOut }),
    [user, loading]
  )

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}