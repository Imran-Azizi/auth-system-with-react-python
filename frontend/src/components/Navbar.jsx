import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const onLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="text-lg font-semibold text-slate-900">
          Auth System
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              {(user.role === 'ADMIN' || user.role === 'MANAGER') && <Link to="/users">Users</Link>}
              {user.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
              <span className="rounded bg-slate-100 px-2 py-1">{user.role}</span>
              <button onClick={onLogout} className="rounded bg-red-600 px-3 py-1 text-white">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
