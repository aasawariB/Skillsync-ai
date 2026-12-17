import { motion } from 'framer-motion'
import { FolderKanban, ExternalLink, Clock } from 'lucide-react'

const PROJECTS = [
  {
    title: 'Netflix Content Dashboard',
    description: 'Build an interactive Tableau/Power BI dashboard analyzing Netflix content trends, genre distribution, and release patterns over time.',
    skills: ['Tableau', 'Power BI', 'Data Visualization', 'SQL'],
    difficulty: 'Beginner',
    time: '2–3 days',
    url: 'https://www.kaggle.com/datasets/shivamb/netflix-shows',
    grad: 'from-red-500/15 to-orange-500/10',
    border: 'rgba(239,68,68,0.2)',
  },
  {
    title: 'Sales Performance Tracker',
    description: 'Create a Python pipeline that cleans sales data, detects trends, and generates automated weekly reports with charts.',
    skills: ['Python', 'Pandas', 'Excel', 'Data Cleaning'],
    difficulty: 'Beginner',
    time: '3–4 days',
    url: 'https://www.kaggle.com/datasets',
    grad: 'from-blue-500/15 to-cyan-500/10',
    border: 'rgba(59,130,246,0.2)',
  },
  {
    title: 'Customer Churn Predictor',
    description: 'Build and evaluate a classification model to predict which customers are likely to cancel. Compare multiple ML algorithms.',
    skills: ['Machine Learning', 'Scikit-learn', 'Python', 'Statistics'],
    difficulty: 'Intermediate',
    time: '5–7 days',
    url: 'https://www.kaggle.com/datasets/blastchar/telco-customer-churn',
    grad: 'from-violet-500/15 to-purple-500/10',
    border: 'rgba(139,92,246,0.2)',
  },
  {
    title: 'HR Analytics Dashboard',
    description: 'Analyze employee attrition, satisfaction scores, and department metrics. Use A/B testing to find significant drivers of churn.',
    skills: ['Power BI', 'Python', 'SQL', 'A/B Testing'],
    difficulty: 'Intermediate',
    time: '4–5 days',
    url: 'https://www.kaggle.com/datasets/pavansubhasht/ibm-hr-analytics-attrition-dataset',
    grad: 'from-emerald-500/15 to-teal-500/10',
    border: 'rgba(16,185,129,0.2)',
  },
]

const diffColors: Record<string, string> = {
  Beginner: 'badge-green',
  Intermediate: 'badge-amber',
  Advanced: 'badge-red',
}

export default function ProjectsPage() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">Recommended Projects</h1>
        <p className="text-slate-500 text-sm mb-8">Build these to fill your skill gaps and impress recruiters with real work.</p>

        <div className="space-y-4">
          {PROJECTS.map(({ title, description, skills, difficulty, time, url, grad, border }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className={`rounded-2xl p-6 bg-gradient-to-br ${grad} transition-all duration-300 card-hover`}
              style={{ border: `1px solid ${border}` }}>
              <div className="flex items-start gap-4 mb-3">
                <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <FolderKanban className="w-5 h-5 text-slate-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-white mb-1.5">{title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={diffColors[difficulty]}>{difficulty}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" />{time}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed mb-4">{description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {skills.map(s => <span key={s} className="badge badge-violet">{s}</span>)}
              </div>

              <a href={url} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                Get dataset <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
