import { CheckCircle, XCircle } from 'lucide-react'

interface SkillBadgeProps { skill: string; type: 'matched' | 'missing' }

export default function SkillBadge({ skill, type }: SkillBadgeProps) {
  if (type === 'matched') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <CheckCircle className="w-3.5 h-3.5" />{skill}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
      <XCircle className="w-3.5 h-3.5" />{skill}
    </span>
  )
}
