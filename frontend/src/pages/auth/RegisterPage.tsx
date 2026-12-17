import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Loader2, Eye, EyeOff, CheckCircle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { getErrorMessage } from '@/utils/helpers'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const strong = password.length >= 8

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!strong) { setError('Password must be at least 8 characters.'); return }
    setLoading(true)
    try {
      await register({ full_name: fullName, email, password })
      navigate('/dashboard')
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="font-display text-2xl font-bold text-white mb-1.5">Create your account</h1>
        <p className="text-slate-500 text-sm">Start analyzing your skill gaps — free forever</p>
      </div>

      <div className="glass-card p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Full name</label>
            <input type="text" required autoComplete="name" placeholder="Jane Doe"
              value={fullName} onChange={e => setFullName(e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="label">Email address</label>
            <input type="email" required autoComplete="email" placeholder="you@example.com"
              value={email} onChange={e => setEmail(e.target.value)} className="input-field" />
          </div>

          <div>
            <label className="label">Password</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} required autoComplete="new-password"
                placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)}
                className="input-field pr-10" />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {password.length > 0 && (
              <p className={`flex items-center gap-1.5 text-xs mt-2 ${strong ? 'text-emerald-400' : 'text-slate-500'}`}>
                <CheckCircle className="w-3.5 h-3.5" />
                {strong ? 'Password looks good' : 'At least 8 characters required'}
              </p>
            )}
          </div>

          {error && (
            <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl text-sm text-red-400"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
            {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Creating account…</> : 'Create account'}
          </button>
        </form>
      </div>

      <p className="text-center text-sm text-slate-500 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-violet-400 hover:text-violet-300 font-semibold transition-colors">
          Sign in
        </Link>
      </p>
    </div>
  )
}
