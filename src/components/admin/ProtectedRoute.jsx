import { useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient'

const ProtectedRoute = () => {
  const location = useLocation()
  const [state, setState] = useState({ status: 'checking', message: '' })

  useEffect(() => {
    let active = true

    const checkAccess = async () => {
      if (!isSupabaseConfigured || !supabase) {
        setState({
          status: 'error',
          message: 'Admin access is not configured. Add the Supabase environment variables first.',
        })
        return
      }

      const { data: sessionData, error: sessionError } = await supabase.auth.getSession()
      if (sessionError) {
        setState({ status: 'error', message: sessionError.message })
        return
      }

      if (!sessionData.session) {
        setState({ status: 'unauthenticated', message: '' })
        return
      }

      const { data: admin, error: adminError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', sessionData.session.user.id)
        .maybeSingle()

      if (!active) return

      if (adminError) {
        setState({ status: 'error', message: `Authorization check failed: ${adminError.message}` })
        return
      }

      setState(admin ? { status: 'authorized', message: '' } : { status: 'unauthorized', message: '' })
    }

    checkAccess()
    const { data: listener } = supabase?.auth.onAuthStateChange(() => checkAccess()) ?? { data: null }

    return () => {
      active = false
      listener?.subscription.unsubscribe()
    }
  }, [])

  if (state.status === 'checking') {
    return <main className="min-h-screen bg-black text-white p-8">Checking admin access...</main>
  }

  if (state.status === 'error') {
    return <main className="min-h-screen bg-black text-white p-8">{state.message}</main>
  }

  if (state.status === 'unauthenticated') {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  if (state.status === 'unauthorized') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
