export interface SkillGapResult {
  match_percentage: number
  matched_skills: string[]
  missing_skills: string[]
  target_role: string
  resume_skills: string[]
}

export interface LearningResource {
  title: string
  provider: string
  url: string
  type: 'course' | 'video' | 'article' | 'project'
  is_free: boolean
  duration?: string
}

export interface RoadmapWeek {
  week: number
  title: string
  focus: string
  skills: string[]
  resources: LearningResource[]
}

export interface ProjectRecommendation {
  title: string
  description: string
  skills_covered: string[]
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  estimated_time: string
  dataset_url?: string
}

export interface ResumeAnalysis {
  id: number
  target_role: string
  match_percentage: number
  matched_skills: string[]
  missing_skills: string[]
  resume_skills: string[]
  created_at: string
}
