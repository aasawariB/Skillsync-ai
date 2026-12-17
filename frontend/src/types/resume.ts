export interface ResumeUploadResponse {
  resume_id: number
  filename: string
  extracted_skills: string[]
  skill_count: number
  message: string
}

export interface ResumeResponse {
  id: number
  filename: string
  extracted_skills: string[]
  created_at: string
}