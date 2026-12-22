import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient'

const AdminLogin = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: 'loading', message: '' })

    if (!isSupabaseConfigured || !supabase) {
      setStatus({ type: 'error', message: 'Admin access is not configured yet.' })
      return
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setStatus({ type: 'error', message: error.message })
      return
    }

    const destination = location.state?.from || '/admin'
    navigate(destination, { replace: true })
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md border border-white/20 bg-black p-8">
        <p className="text-xs tracking-[0.3em] text-[#bfeaf7] uppercase mb-4">Admin Access</p>
        <h1 className="text-3xl font-black mb-8">Sign in</h1>

        <label className="block text-sm mb-2" htmlFor="admin-email">Email</label>
        <input
          id="admin-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full bg-transparent border border-white/30 px-3 py-3 mb-5 text-white outline-none focus:border-[#bfeaf7]"
        />

        <label className="block text-sm mb-2" htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full bg-transparent border border-white/30 px-3 py-3 mb-6 text-white outline-none focus:border-[#bfeaf7]"
        />

        {status.message && (
          <p role="alert" className="text-sm text-red-300 mb-5">{status.message}</p>
        )}

        <button
          type="submit"
          disabled={status.type === 'loading'}
          className="w-full bg-[#bfeaf7] text-[#063b57] px-4 py-3 font-bold disabled:opacity-50"
        >
          {status.type === 'loading' ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}

export default AdminLogin
