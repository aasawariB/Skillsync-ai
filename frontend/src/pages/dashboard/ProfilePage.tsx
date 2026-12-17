import { motion } from 'framer-motion'
import { User, Mail, Calendar, Shield } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { formatDate } from '@/utils/helpers'

export default function ProfilePage() {
  const { user } = useAuth()
  if (!user) return null

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">Your Profile</h1>
        <p className="text-slate-500 text-sm mb-8">Your account information.</p>

        {/* Avatar card */}
        <div className="card mb-5 flex items-center gap-5 pb-6 mb-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shrink-0"
            style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }}>
            {user.full_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-white">{user.full_name}</h2>
            <p className="text-slate-500 text-sm mt-0.5">{user.email}</p>
            <span className="badge badge-green mt-2">Active account</span>
          </div>
        </div>

        <div className="card space-y-5">
          {[
            { icon: User, label: 'Full name', value: user.full_name },
            { icon: Mail, label: 'Email address', value: user.email },
            { icon: Calendar, label: 'Member since', value: formatDate(user.created_at) },
            { icon: Shield, label: 'Account status', value: user.is_active ? 'Active' : 'Inactive' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">{label}</p>
                <p className="text-sm font-semibold text-white mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 p-4 rounded-xl text-sm text-amber-300"
          style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.15)' }}>
          Profile editing coming in a future update.
        </div>
      </motion.div>
    </div>
  )
}
