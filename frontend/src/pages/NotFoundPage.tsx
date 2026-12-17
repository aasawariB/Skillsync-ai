import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Logo from '@/components/common/Logo'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] bg-grid-pattern flex flex-col items-center justify-center px-4 text-center">
      <Logo />
      <p className="font-display font-extrabold text-8xl text-gradient mt-8 mb-2">404</p>
      <h1 className="text-xl font-bold text-white mb-2">Page not found</h1>
      <p className="text-slate-500 text-sm mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary">
        <ArrowLeft className="w-4 h-4" />Back to home
      </Link>
    </div>
  )
}
