export function getErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const e = error as { response?: { data?: { detail?: string } } }
    if (e.response?.data?.detail) return e.response.data.detail
  }
  return 'Something went wrong. Please try again.'
}

export function getScoreColor(score: number): string {
  if (score >= 75) return 'text-emerald-400'
  if (score >= 50) return 'text-amber-400'
  return 'text-red-400'
}

export function getScoreGradient(score: number): string {
  if (score >= 75) return 'from-emerald-500 to-teal-400'
  if (score >= 50) return 'from-amber-500 to-orange-400'
  return 'from-red-500 to-pink-400'
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
}
