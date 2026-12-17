import Logo from './Logo'
import Spinner from './Spinner'

export default function PageLoader() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center gap-6">
      <Logo />
      <Spinner size="lg" />
    </div>
  )
}
