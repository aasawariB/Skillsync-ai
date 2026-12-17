import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, CheckCircle, Upload, Target, BookOpen,
  Sparkles, TrendingUp, Code2, BarChart3, Brain, Shield,
  Star, Zap, Globe, Award,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
}

const steps = [
  { icon: Upload, step: '01', title: 'Upload resume', desc: 'PDF or DOCX. AI extracts every skill automatically.', color: 'from-violet-500/20 to-purple-500/10', border: 'border-violet-500/20', iconBg: 'bg-violet-500/20 text-violet-300' },
  { icon: Target, step: '02', title: 'Pick target role', desc: 'Choose from 8+ career tracks. We benchmark against real requirements.', color: 'from-pink-500/20 to-rose-500/10', border: 'border-pink-500/20', iconBg: 'bg-pink-500/20 text-pink-300' },
  { icon: BookOpen, step: '03', title: 'Get your roadmap', desc: 'Week-by-week AI plan with free courses and real projects.', color: 'from-cyan-500/20 to-blue-500/10', border: 'border-cyan-500/20', iconBg: 'bg-cyan-500/20 text-cyan-300' },
]

const roles = [
  { label: 'Data Analyst', icon: BarChart3, grad: 'from-blue-500/20 to-cyan-500/10 border-blue-500/20 text-blue-300' },
  { label: 'ML Engineer', icon: Brain, grad: 'from-violet-500/20 to-purple-500/10 border-violet-500/20 text-violet-300' },
  { label: 'Full Stack Dev', icon: Code2, grad: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/20 text-emerald-300' },
  { label: 'AI Engineer', icon: Sparkles, grad: 'from-pink-500/20 to-rose-500/10 border-pink-500/20 text-pink-300' },
  { label: 'DevOps Engineer', icon: Shield, grad: 'from-amber-500/20 to-orange-500/10 border-amber-500/20 text-amber-300' },
  { label: 'Data Scientist', icon: TrendingUp, grad: 'from-indigo-500/20 to-violet-500/10 border-indigo-500/20 text-indigo-300' },
]

const testimonials = [
  { name: 'Priya S.', role: 'Now at TCS', text: 'I had no idea I was missing Power BI. SkillSync told me in 2 minutes. Got the job in 6 weeks.', avatar: 'P' },
  { name: 'Rahul M.', role: 'Now at Infosys', text: 'The roadmap was exactly what I needed. Week-by-week, everything free. Actually landed my first dev role.', avatar: 'R' },
  { name: 'Ananya K.', role: 'Data Analyst Intern', text: 'My resume had more skills than I thought — but also gaps I completely missed. This tool is incredible.', avatar: 'A' },
]

const stats = [
  { value: '8+', label: 'Career tracks', icon: Globe },
  { value: '100%', label: 'Free resources', icon: Award },
  { value: 'AI', label: 'Powered analysis', icon: Zap },
  { value: '4-week', label: 'Avg roadmap', icon: TrendingUp },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-x-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-28 px-4 overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, #7c3aed 0%, #6366f1 40%, transparent 70%)' }} />
        <div className="absolute top-40 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, #ec4899 0%, transparent 70%)' }} />

        <div className="bg-grid-pattern absolute inset-0 opacity-40 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
              style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', color: '#c4b5fd' }}>
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Skill Gap Analysis for Students
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight mb-6"
          >
            Know exactly what{' '}
            <span className="text-gradient">skills you're missing</span>
            <br />to land your dream job
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            Upload your resume, pick your target role, and receive a personalized
            AI roadmap that tells you exactly what to learn — week by week, all free.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
          >
            <Link to="/register" className="btn-primary text-base px-8 py-3.5">
              Analyze my resume free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary text-base px-8 py-3.5">
              Sign in
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500"
          >
            {['No credit card needed', 'Takes 2 minutes', 'Free forever'].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-500" />{t}
              </span>
            ))}
          </motion.div>

          {/* Floating preview card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 animate-float"
          >
            <div className="glass-card mx-auto max-w-2xl overflow-hidden shadow-glow-md">
              <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                <span className="ml-2 text-xs text-slate-500 font-mono">skillsync.ai / analyze</span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Target role</p>
                    <p className="font-display font-bold text-white text-lg">Data Analyst</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500 mb-1">Skill match</p>
                    <p className="font-display font-bold text-3xl text-amber-400">62%</p>
                  </div>
                </div>
                <div className="h-2 rounded-full mb-5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full w-[62%] rounded-full" style={{ background: 'linear-gradient(90deg,#f59e0b,#fbbf24)' }} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-2 font-medium">✅ You have</p>
                    {['Python', 'SQL', 'Pandas', 'Excel'].map(s => (
                      <div key={s} className="flex items-center gap-1.5 mb-1.5 text-xs text-emerald-400">
                        <CheckCircle className="w-3 h-3" />{s}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-2 font-medium">🎯 You need</p>
                    {['Tableau', 'Power BI', 'A/B Testing'].map(s => (
                      <div key={s} className="flex items-center gap-1.5 mb-1.5 text-xs text-red-400">
                        <span className="w-3 h-3 text-center leading-none font-bold">×</span>{s}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 px-4 py-3 rounded-xl text-sm text-violet-300 font-medium"
                  style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}>
                  🗓️ Your 4-week roadmap starts with Tableau fundamentals →
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map(({ value, label, icon: Icon }, i) => (
            <motion.div
              key={label}
              custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="card card-hover text-center"
            >
              <Icon className="w-5 h-5 text-violet-400 mx-auto mb-2" />
              <p className="font-display font-extrabold text-2xl text-gradient mb-1">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3">How it works</p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
              Resume to roadmap
              <br /><span className="text-gradient">in 3 steps</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {steps.map(({ icon: Icon, step, title, desc, color, border, iconBg }, i) => (
              <motion.div
                key={step}
                custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className={`card-hover rounded-2xl p-6 bg-gradient-to-br ${color} border ${border}`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display font-black text-5xl text-white/5">{step}</span>
                </div>
                <h3 className="font-display font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Career Tracks ── */}
      <section className="py-20 px-4" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-10"
          >
            <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3">Career tracks</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Built for every tech role
            </h2>
            <p className="text-slate-500 mt-3">Industry-curated skill maps for each career path.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {roles.map(({ label, icon: Icon, grad }, i) => (
              <motion.div
                key={label}
                custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl border bg-gradient-to-r card-hover cursor-default ${grad}`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="font-semibold text-sm">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Students who closed the gap
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {testimonials.map(({ name, role, text, avatar }, i) => (
              <motion.div
                key={name}
                custom={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="card card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">"{text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0"
                    style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }}>
                    {avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{name}</p>
                    <p className="text-xs text-emerald-400">{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative rounded-3xl p-12 text-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.3) 0%, rgba(99,102,241,0.2) 50%, rgba(236,72,153,0.2) 100%)', border: '1px solid rgba(139,92,246,0.3)' }}
          >
            <div className="absolute inset-0 opacity-5 bg-grid-pattern pointer-events-none" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center animate-glow"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-4 tracking-tight">
                Ready to get hired?
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Join students who are closing their skill gaps and landing jobs faster with AI-powered guidance.
              </p>
              <Link to="/register" className="btn-primary text-base px-10 py-3.5">
                Get started for free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }}>
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-white text-sm">SkillSync AI</span>
          </div>
          <p className="text-sm text-slate-600">Built for students. Powered by AI.</p>
        </div>
      </footer>
    </div>
  )
}
