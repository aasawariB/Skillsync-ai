import api from './api'
import type { AnalysisResult, AnalysisHistoryItem } from '@/types/analysis'

export const analysisService = {
  async analyze(target_role: string): Promise<AnalysisResult> {
    const res = await api.post<AnalysisResult>('/analysis/analyze', { target_role })
    return res.data
  },

  async getLatest(): Promise<AnalysisResult> {
    const res = await api.get<AnalysisResult>('/analysis/latest')
    return res.data
  },

  async getHistory(): Promise<AnalysisHistoryItem[]> {
    const res = await api.get<AnalysisHistoryItem[]>('/analysis/history')
    return res.data
  },
}