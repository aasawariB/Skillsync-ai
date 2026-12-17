import { motion } from 'framer-motion'
import { Bell, Shield, Trash2, Settings } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-slate-500 text-sm mb-8">Manage your preferences and account.</p>

        <div className="space-y-4">
          {/* Notifications */}
          <div className="card">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-violet-500/15 flex items-center justify-center">
                <Bell className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white text-sm">Notifications</h2>
                <p className="text-xs text-slate-500">Control what emails you receive</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Analysis complete', desc: 'When your skill gap analysis is ready' },
                { label: 'Roadmap updates', desc: 'When new learning resources are added' },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">{label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-10 h-5 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-4 after:h-4 after:transition-all"
                      style={{ background: 'rgba(255,255,255,0.1)' }}
                      onMouseEnter={e => {}}
                    />
                    <style>{`.peer:checked + div { background: linear-gradient(135deg,#7c3aed,#6366f1); }`}</style>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                <Shield className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white text-sm">Security</h2>
                <p className="text-xs text-slate-500">Manage your password</p>
              </div>
            </div>
            <button className="btn-secondary text-sm">
              <Settings className="w-3.5 h-3.5" />Change password
            </button>
          </div>

          {/* Danger zone */}
          <div className="card" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-red-500/15 flex items-center justify-center">
                <Trash2 className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <h2 className="font-semibold text-white text-sm">Danger zone</h2>
                <p className="text-xs text-slate-500">Irreversible actions</p>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-400 rounded-xl transition-colors"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <Trash2 className="w-3.5 h-3.5" />Delete account
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
