import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Target, ChevronDown, ArrowRight, Loader2, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ScoreRing from '@/components/common/ScoreRing'
import SkillBadge from '@/components/common/SkillBadge'
import { analysisService } from '@/services/analysisService'
import type { AnalysisResult } from '@/types/analysis'
import { getErrorMessage, formatDate } from '@/utils/helpers'

const JOB_ROLES = [
  'Data Analyst', 'Data Scientist', 'ML Engineer', 'AI Engineer',
  'Full Stack Developer', 'Frontend Developer', 'Backend Developer',
  'DevOps Engineer', 'Cloud Engineer', 'UI/UX Designer',
]

type State = 'idle' | 'loading' | 'done' | 'error'

export default function AnalyzePage() {
  const navigate = useNavigate()
  const [role, setRole] = useState('')
  const [state, setState] = useState<State>('idle')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [loadingPrevious, setLoadingPrevious] = useState(true)

  // Load the most recent analysis on mount if one exists
  useEffect(() => {
    analysisService.getLatest()
      .then(data => {
        setResult(data)
        setRole(data.target_role)
        setState('done')
      })
      .catch(() => {
        // No previous analysis — that is fine
      })
      .finally(() => setLoadingPrevious(false))
  }, [])

  const analyze = async () => {
    if (!role) return
    setState('loading')
    setErrorMsg('')
    try {
      const data = await analysisService.analyze(role)
      setResult(data)
      setState('done')
    } catch (err) {
      setErrorMsg(getErrorMessage(err))
      setState('error')
    }
  }

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">
          Skill Gap Analysis
        </h1>
        <p className="text-slate-500 text-sm mb-8">
          Select your target role and see how your skills compare against industry requirements.
        </p>

        {/* Role selector card */}
        <div className="card mb-6">
          <label className="label text-base font-semibold text-white mb-3 block">
            Target job role
          </label>
          <div className="relative mb-4">
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="input-field appearance-none pr-10 cursor-pointer"
              style={{ colorScheme: 'dark' }}
            >
              <option value="" style={{ background: '#1a1a2e', color: 'white' }}>
                Select a role…
              </option>
              {JOB_ROLES.map(r => (
                <option
                  key={r}
                  value={r}
                  style={{ background: '#1a1a2e', color: 'white' }}
                >
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
          </div>

          <button
            onClick={analyze}
            disabled={!role || state === 'loading'}
            className="btn-primary w-full py-3"
          >
            {state === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing with AI…
              </>
            ) : (
              <>
                <Target className="w-4 h-4" />
                Analyze skill gap
              </>
            )}
          </button>

          {/* No resume warning */}
          {state === 'error' && errorMsg.toLowerCase().includes('resume') && (
            <div
              className="flex items-center gap-2.5 mt-4 px-4 py-3 rounded-xl text-sm text-amber-400"
              style={{ background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.2)' }}
            >
              <span>⚠️</span>
              <span>
                {errorMsg}{' '}
                <button
                  onClick={() => navigate('/dashboard/resume')}
                  className="underline hover:text-amber-300 transition-colors"
                >
                  Upload resume →
                </button>
              </span>
            </div>
          )}

          {/* Generic error */}
          {state === 'error' && !errorMsg.toLowerCase().includes('resume') && (
            <div
              className="flex items-center gap-2.5 mt-4 px-4 py-3 rounded-xl text-sm text-red-400"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
            >
              {errorMsg}
            </div>
          )}
        </div>

        {/* Loading skeleton */}
        {loadingPrevious && (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="card h-32 shimmer" />
            ))}
          </div>
        )}

        {/* Results */}
        {!loadingPrevious && state === 'done' && result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-5"
          >
            {/* Previous analysis label */}
            {result.created_at && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                Last analyzed: {formatDate(result.created_at)}
              </div>
            )}

            {/* Score card */}
            <div
              className="card flex flex-col sm:flex-row items-center gap-6"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(99,102,241,0.1))',
                borderColor: 'rgba(139,92,246,0.25)',
              }}
            >
              <ScoreRing score={Math.round(result.match_percentage)} />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-display text-lg font-bold text-white mb-2">
                  {result.target_role} — Skill Match
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  You match{' '}
                  <span className="text-white font-semibold">
                    {result.matched_skills.length}
                  </span>{' '}
                  of {result.matched_skills.length + result.missing_skills.length} required skills.{' '}
                  You need{' '}
                  <span className="text-red-400 font-semibold">
                    {result.missing_skills.length}
                  </span>{' '}
                  more to be job-ready.
                </p>
                <button
                  onClick={() => navigate('/dashboard/roadmap')}
                  className="btn-primary text-sm"
                >
                  View learning roadmap
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Matched skills */}
            <div className="card">
              <h3 className="section-title mb-1">
                ✅ Skills you already have ({result.matched_skills.length})
              </h3>
              <p className="section-subtitle mb-4">
                These match the {result.target_role} requirements.
              </p>
              <div className="flex flex-wrap gap-2">
                {result.matched_skills.map(s => (
                  <SkillBadge key={s} skill={s} type="matched" />
                ))}
              </div>
            </div>

            {/* Missing skills */}
            <div
              className="card"
              style={{ borderColor: 'rgba(239,68,68,0.15)' }}
            >
              <h3 className="section-title mb-1">
                🎯 Skills you need to learn ({result.missing_skills.length})
              </h3>
              <p className="section-subtitle mb-4">
                Focus on these to become job-ready.
              </p>
              <div className="flex flex-wrap gap-2">
                {result.missing_skills.map(s => (
                  <SkillBadge key={s} skill={s} type="missing" />
                ))}
              </div>
            </div>

            {/* Resume skills */}
            <div className="card">
              <h3 className="section-title mb-1">
                📄 All skills from your resume ({result.resume_skills.length})
              </h3>
              <p className="section-subtitle mb-4">
                Extracted by AI from your uploaded resume.
              </p>
              <div className="flex flex-wrap gap-2">
                {result.resume_skills.map(s => (
                  <span key={s} className="badge badge-violet">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Idle empty state */}
        {!loadingPrevious && state === 'idle' && (
          <div
            className="rounded-2xl p-12 text-center"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px dashed rgba(255,255,255,0.08)',
            }}
          >
            <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-violet-400" />
            </div>
            <p className="text-sm font-medium text-white mb-1">No analysis yet</p>
            <p className="text-xs text-slate-500">
              Select a role above and click Analyze.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}