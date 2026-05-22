import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../contexts/AuthContext'
import { companyInfo } from '../../data/sampleData'

const AdminLogin = () => {
  const { login, loading } = useContext(AuthContext)
  const [email, setEmail] = useState('admin@sriramtech.com')
  const [password, setPassword] = useState('SecurePass123')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await login(email, password)
      navigate('/admin')
    } catch (err) {
      setError('Invalid credentials, please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <div className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-16 lg:px-8">
        <div className="w-full rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Admin Login</p>
            <h1 className="text-4xl font-semibold text-white">SRIRAM TECHNOLOGIES Dashboard</h1>
            <p className="text-slate-400">Access product management, leads, videos, reviews and site settings.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Email</label>
              <input
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Password</label>
              <input
                className="w-full rounded-3xl border border-white/10 bg-[#081026] px-5 py-4 text-white outline-none transition focus:border-accent"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                required
              />
            </div>
            {error && <p className="text-sm text-rose-400">{error}</p>}
            <button type="submit" disabled={loading} className="w-full rounded-full bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <p className="mt-8 text-center text-slate-500">Contact {companyInfo.name} at {companyInfo.phone} for account support.</p>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
