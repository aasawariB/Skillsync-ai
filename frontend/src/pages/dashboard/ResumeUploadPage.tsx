import { useState, useRef, DragEvent, ChangeEvent, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, CheckCircle, AlertCircle, X, ArrowRight, Loader2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { resumeService } from '@/services/resumeService'
import type { ResumeUploadResponse, ResumeResponse } from '@/types/resume'
import { getErrorMessage } from '@/utils/helpers'

type Status = 'idle' | 'uploading' | 'success' | 'error'

export default function ResumeUploadPage() {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [dragging, setDragging] = useState(false)
  const [result, setResult] = useState<ResumeUploadResponse | null>(null)
  const [existingResume, setExistingResume] = useState<ResumeResponse | null>(null)
  const [loadingExisting, setLoadingExisting] = useState(true)

  // On mount: check if user already has a resume uploaded
  useEffect(() => {
    resumeService.getMyResume()
      .then(setExistingResume)
      .catch(() => setExistingResume(null))
      .finally(() => setLoadingExisting(false))
  }, [])

  const valid = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ]

  const handleFile = (f: File) => {
    setErrorMsg('')
    setStatus('idle')
    setResult(null)
    if (!valid.includes(f.type)) {
      setErrorMsg('Only PDF and DOCX files are supported.')
      return
    }
    if (f.size > 5 * 1024 * 1024) {
      setErrorMsg('File must be under 5MB.')
      return
    }
    setFile(f)
  }

  const handleUpload = async () => {
    if (!file) return
    setStatus('uploading')
    setErrorMsg('')
    try {
      const data = await resumeService.uploadResume(file)
      setResult(data)
      setStatus('success')
      setExistingResume({
        id: data.resume_id,
        filename: data.filename,
        extracted_skills: data.extracted_skills,
        created_at: new Date().toISOString(),
      })
    } catch (err) {
      setErrorMsg(getErrorMessage(err))
      setStatus('error')
    }
  }

  const fmt = (b: number) =>
    b < 1048576 ? `${(b / 1024).toFixed(0)} KB` : `${(b / 1048576).toFixed(1)} MB`

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-white mb-1">Upload your resume</h1>
        <p className="text-slate-500 text-sm mb-8">
          AI will extract your skills automatically. PDF or DOCX, max 5MB.
        </p>

        {/* Existing resume banner */}
        {!loadingExisting && existingResume && !result && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl mb-6 text-sm"
            style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)' }}
          >
            <CheckCircle className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-violet-300 font-medium">
                You already have a resume uploaded: <span className="text-white">{existingResume.filename}</span>
              </p>
              <p className="text-slate-500 text-xs mt-0.5">
                {existingResume.extracted_skills.length} skills extracted. Upload a new one to replace it.
              </p>
            </div>
          </div>
        )}

        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e: DragEvent<HTMLDivElement>) => {
            e.preventDefault()
            setDragging(false)
            if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0])
          }}
          onClick={() => !file && inputRef.current?.click()}
          className="rounded-2xl p-8 transition-all duration-300 cursor-pointer"
          style={{
            background: dragging ? 'rgba(139,92,246,0.1)' : 'rgba(255,255,255,0.03)',
            border: `2px dashed ${dragging
              ? 'rgba(139,92,246,0.6)'
              : file
                ? 'rgba(255,255,255,0.1)'
                : 'rgba(255,255,255,0.1)'}`,
            cursor: file ? 'default' : 'pointer',
          }}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx"
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              e.target.files?.[0] && handleFile(e.target.files[0])
            }
            className="hidden"
          />

          {!file ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center mb-4 animate-float">
                <Upload className="w-8 h-8 text-violet-400" />
              </div>
              <p className="font-semibold text-white mb-1">Drop your resume here</p>
              <p className="text-sm text-slate-500 mb-2">or click to browse your files</p>
              <p className="text-xs text-slate-600">PDF or DOCX · Max 5MB</p>
            </div>
          ) : (
            <div className="flex items-center gap-4 py-1">
              <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6 text-violet-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-white text-sm truncate">{file.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{fmt(file.size)}</p>
              </div>
              {status !== 'uploading' && (
                <button
                  onClick={e => {
                    e.stopPropagation()
                    setFile(null)
                    setStatus('idle')
                    setResult(null)
                    setErrorMsg('')
                  }}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Error */}
        {errorMsg && (
          <div
            className="flex items-center gap-2.5 mt-4 px-4 py-3 rounded-xl text-sm text-red-400"
            style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            {errorMsg}
          </div>
        )}

        {/* Success */}
        {status === 'success' && result && (
          <div
            className="flex items-center gap-2.5 mt-4 px-4 py-3 rounded-xl text-sm text-emerald-400"
            style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
          >
            <CheckCircle className="w-4 h-4 shrink-0" />
            {result.message}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 mt-6">
          {status !== 'success' ? (
            <button
              onClick={handleUpload}
              disabled={!file || status === 'uploading'}
              className="btn-primary"
            >
              {status === 'uploading' ? (
                <><Loader2 className="w-4 h-4 animate-spin" />Extracting skills…</>
              ) : (
                'Upload resume'
              )}
            </button>
          ) : (
            <button onClick={() => navigate('/dashboard/analyze')} className="btn-primary">
              Analyze skill gap <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Extracted skills result */}
        {status === 'success' && result && result.extracted_skills.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-5 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <p className="text-sm font-semibold text-white mb-3">
              {result.skill_count} skills extracted from your resume
            </p>
            <div className="flex flex-wrap gap-2">
              {result.extracted_skills.map(skill => (
                <span key={skill} className="badge badge-violet">{skill}</span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tips */}
        <div
          className="mt-8 p-5 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Tips for best results
          </p>
          <ul className="space-y-2">
            {[
              'Use a single-column text-based resume',
              'Include a dedicated "Skills" section',
              'List tools, frameworks, and languages explicitly',
              'Avoid tables, columns, or images in your resume',
            ].map(t => (
              <li key={t} className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  )
}