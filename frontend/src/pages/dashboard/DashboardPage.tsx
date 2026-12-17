import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Upload, Target, BookOpen, FolderKanban, ArrowRight, Sparkles, TrendingUp, Zap } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'

const quickActions = [
  { icon: Upload, label: 'Upload Resume', desc: 'AI extracts your skills', to: '/dashboard/resume', grad: 'from-violet-500/20 to-purple-500/10', border: 'rgba(139,92,246,0.3)', iconColor: 'text-violet-400', iconBg: 'bg-violet-500/15' },
  { icon: Target, label: 'Analyze Gap', desc: 'Compare with target role', to: '/dashboard/analyze', grad: 'from-pink-500/20 to-rose-500/10', border: 'rgba(236,72,153,0.3)', iconColor: 'text-pink-400', iconBg: 'bg-pink-500/15' },
  { icon: BookOpen, label: 'View Roadmap', desc: 'Week-by-week plan', to: '/dashboard/roadmap', grad: 'from-cyan-500/20 to-blue-500/10', border: 'rgba(34,211,238,0.3)', iconColor: 'text-cyan-400', iconBg: 'bg-cyan-500/15' },
  { icon: FolderKanban, label: 'Projects', desc: 'Build to fill the gap', to: '/dashboard/projects', grad: 'from-amber-500/20 to-orange-500/10', border: 'rgba(251,191,36,0.3)', iconColor: 'text-amber-400', iconBg: 'bg-amber-500/15' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.4, delay: i * 0.08 } }),
}

export default function DashboardPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const firstName = user?.full_name?.split(' ')[0] ?? 'there'

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">👋</span>
          <h1 className="font-display text-2xl font-bold text-white">
            Good to see you, {firstName}
          </h1>
        </div>
        <p className="text-slate-500 text-sm ml-9">Let's figure out what you need to learn next.</p>
      </motion.div>

      {/* Hero banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="relative rounded-2xl p-7 mb-8 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.4) 0%, rgba(99,102,241,0.3) 50%, rgba(236,72,153,0.25) 100%)', border: '1px solid rgba(139,92,246,0.3)' }}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full opacity-20 blur-2xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-violet-300 text-sm font-semibold">Getting started</span>
            </div>
            <h2 className="font-display text-xl font-bold text-white mb-1.5">Complete your first analysis</h2>
            <p className="text-slate-300 text-sm max-w-sm leading-relaxed opacity-80">
              Upload your resume and pick a target role to see exactly what skills you need to land the job.
            </p>
          </div>
          <button onClick={() => navigate('/dashboard/resume')}
            className="shrink-0 inline-flex items-center gap-2 bg-white text-violet-700 font-bold text-sm px-6 py-3 rounded-xl hover:bg-violet-50 transition-colors shadow-glow-sm">
            Start now <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex flex-wrap gap-6 mt-6 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          {[
            { n: 1, label: 'Upload your resume', to: '/dashboard/resume' },
            { n: 2, label: 'Run skill gap analysis', to: '/dashboard/analyze' },
            { n: 3, label: 'Get learning roadmap', to: '/dashboard/roadmap' },
          ].map(({ n, label, to }) => (
            <button key={n} onClick={() => navigate(to)} className="flex items-center gap-2.5 hover:opacity-80 transition-opacity">
              <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold text-white">{n}</span>
              <span className="text-sm font-medium text-slate-200">{label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="section-title mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4 text-violet-400" />Quick actions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map(({ icon: Icon, label, desc, to, grad, border, iconColor, iconBg }, i) => (
            <motion.button
              key={label}
              custom={i} variants={fadeUp} initial="hidden" animate="show"
              onClick={() => navigate(to)}
              className={`text-left p-5 rounded-2xl bg-gradient-to-br ${grad} border transition-all duration-300 group`}
              style={{ borderColor: border }}
              whileHover={{ y: -3, scale: 1.01 }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${iconBg}`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <p className="font-semibold text-white text-sm group-hover:text-violet-200 transition-colors">{label}</p>
              <p className="text-xs text-slate-500 mt-1">{desc}</p>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Recent analyses empty state */}
      <div>
        <h2 className="section-title mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-violet-400" />Recent analyses
        </h2>
        <div className="rounded-2xl p-12 text-center" style={{ background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)' }}>
          <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4">
            <Target className="w-7 h-7 text-violet-400" />
          </div>
          <p className="font-semibold text-white mb-1.5">No analyses yet</p>
          <p className="text-sm text-slate-500 mb-6 max-w-xs mx-auto">Upload your resume and run your first skill gap analysis to see results here.</p>
          <button onClick={() => navigate('/dashboard/resume')} className="btn-primary">
            Upload resume
          </button>
        </div>
      </div>
    </div>
  )
}
