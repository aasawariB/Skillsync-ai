export interface AnalyzeRequest {
  target_role: string
}

export interface AnalysisResult {
  analysis_id: number
  target_role: string
  match_percentage: number
  matched_skills: string[]
  missing_skills: string[]
  resume_skills: string[]
  created_at: string
}

export interface AnalysisHistoryItem {
  analysis_id: number
  target_role: string
  match_percentage: number
  created_at: string
}