interface LogoProps {
  size?: number
  showText?: boolean
}

export default function Logo({ size = 32, showText = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#logoGrad)" />
        <circle cx="16" cy="16" r="5.5" fill="none" stroke="white" strokeWidth="2" />
        <circle cx="16" cy="16" r="2" fill="white" />
        <line x1="16" y1="5.5" x2="16" y2="9.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="16" y1="22.5" x2="16" y2="26.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="5.5" y1="16" x2="9.5" y2="16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="22.5" y1="16" x2="26.5" y2="16" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      {showText && (
        <span className="font-display font-bold text-white text-[15px] tracking-tight">
          SkillSync <span className="text-gradient">AI</span>
        </span>
      )}
    </div>
  )
}
