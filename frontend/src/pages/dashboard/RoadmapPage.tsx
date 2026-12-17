import { motion } from 'framer-motion'
import { BookOpen, ExternalLink, Clock, CheckCircle } from 'lucide-react'

const ROADMAP = [
  {
    week: 1, title: 'Data Visualization Fundamentals', focus: 'Tableau basics and chart types',
    skills: ['Tableau', 'Data Visualization'],
    resources: [
      { title: 'Tableau Public Free Training', provider: 'Tableau', url: 'https://public.tableau.com', type: 'course', is_free: true, duration: '6 hrs' },
      { title: 'Data Viz with Python', provider: 'freeCodeCamp', url: 'https://freecodecamp.org', type: 'video', is_free: true, duration: '3 hrs' },
    ],
  },
  {
    week: 2, title: 'Business Intelligence with Power BI', focus: 'Dashboards and DAX basics',
    skills: ['Power BI', 'DAX'],
    resources: [
      { title: 'Power BI for Beginners', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com', type: 'course', is_free: true, duration: '8 hrs' },
      { title: 'Power BI Full Course', provider: 'YouTube', url: 'https://youtube.com', type: 'video', is_free: true, duration: '4 hrs' },
    ],
  },
  {
    week: 3, title: 'Statistics & A/B Testing', focus: 'Hypothesis testing and experiment design',
    skills: ['Statistics', 'A/B Testing'],
    resources: [
      { title: 'Statistics with Python', provider: 'Coursera (free audit)', url: 'https://coursera.org', type: 'course', is_free: true, duration: '10 hrs' },
      { title: 'A/B Testing by Google', provider: 'Udacity', url: 'https://udacity.com', type: 'course', is_free: true, duration: '5 hrs' },
    ],
  },
  {
    week: 4, title: 'Machine Learning Foundations', focus: 'Scikit-learn and model evaluation',
    skills: ['Machine Learning', 'Scikit-learn'],
    resources: [
      { title: 'ML Crash Course', provider: 'Google', url: 'https://developers.google.com/machine-learning', type: 'course', is_free: true, duration: '15 hrs' },
      { title: 'ML with Scikit-learn', provider: 'freeCodeCamp', url: 'https://freecodecamp.org', type: 'video', is_free: true, duration: '6 hrs' },
    ],
  },
]

const weekColors = [
  { bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.25)', num: 'text-violet-400', numBg: 'bg-violet-500/15' },
  { bg: 'rgba(236,72,153,0.1)', border: 'rgba(236,72,153,0.2)', num: 'text-pink-400', numBg: 'bg-pink-500/15' },
  { bg: 'rgba(34,211,238,0.1)', border: 'rgba(34,211,238,0.2)', num: 'text-cyan-400', numBg: 'bg-cyan-500/15' },
  { bg: 'rgba(251,191,36,0.1)', border: 'rgba(251,191,36,0.2)', num: 'text-amber-400', numBg: 'bg-amber-500/15' },
]

export default function RoadmapPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">Your Learning Roadmap</h1>
        <p className="text-slate-500 text-sm mb-8">4-week plan to become job-ready as a Data Analyst. All resources are free.</p>

        <div className="space-y-5">
          {ROADMAP.map(({ week, title, focus, skills, resources }, i) => {
            const c = weekColors[i]
            return (
              <motion.div key={week} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="rounded-2xl p-6" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.numBg}`}>
                    <span className={`text-sm font-bold font-display ${c.num}`}>W{week}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="text-sm text-slate-400 mt-0.5">{focus}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {skills.map(s => (
                    <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-slate-300 border border-white/10">
                      <CheckCircle className="w-3 h-3 text-emerald-400" />{s}
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  {resources.map(r => (
                    <a key={r.title} href={r.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3 rounded-xl group transition-all duration-200"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)')}>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                          <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate group-hover:text-violet-300 transition-colors">{r.title}</p>
                          <p className="text-xs text-slate-500">{r.provider}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {r.duration && <span className="flex items-center gap-1 text-xs text-slate-500"><Clock className="w-3 h-3" />{r.duration}</span>}
                        <span className="badge badge-green">Free</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-violet-400 transition-colors" />
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
