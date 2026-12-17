import api from './api'
import type { ResumeUploadResponse, ResumeResponse } from '@/types/resume'

export const resumeService = {
  async uploadResume(file: File): Promise<ResumeUploadResponse> {
    const formData = new FormData()
    formData.append('file', file)
    const res = await api.post<ResumeUploadResponse>('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return res.data
  },

  async getMyResume(): Promise<ResumeResponse> {
    const res = await api.get<ResumeResponse>('/resume/me')
    return res.data
  },
}