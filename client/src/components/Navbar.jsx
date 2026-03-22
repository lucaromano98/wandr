import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Navbar() {
  const { user, signOut } = useAuth()

  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-border">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-accent" />
        <span className="font-display text-lg tracking-widest">WANDR</span>
      </Link>

      <div className="flex items-center gap-6 text-sm text-muted">
        <Link to="/" className="hover:text-text transition-colors">Esplora</Link>
        <Link to="/destinazioni" className="hover:text-text transition-colors">Destinazioni</Link>
        <Link to="/offerte" className="hover:text-text transition-colors">Offerte</Link>
      </div>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <div className="flex items-center gap-2">
              {user.user_metadata?.avatar_url || user.user_metadata?.picture ? (
                <img
                  src={user.user_metadata?.avatar_url || user.user_metadata?.picture}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover border border-border"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-surface2 border border-border flex items-center justify-center text-xs text-accent font-medium">
                  {(user.user_metadata?.full_name || user.user_metadata?.name || user.email)?.[0]?.toUpperCase()}
                </div>
              )}
              <span className="text-sm text-muted">
                {user.user_metadata?.full_name || user.user_metadata?.name || user.email}
              </span>
            </div>
            <button
              onClick={() => signOut()}
              className="text-sm text-muted hover:text-text transition-colors"
            >
              Esci
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm text-muted hover:text-text transition-colors">
              Accedi
            </Link>
            <Link
              to="/registrati"
              className="bg-accent text-bg text-sm font-medium px-5 py-2 rounded-lg hover:bg-accent-dim transition-colors"
            >
              Registrati
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}