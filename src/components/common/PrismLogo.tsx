export function PrismLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 512" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="prism-bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1E1B4B" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#prism-bg)" />
      <path d="M60 292 L196 262" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
      <path d="M300 250 L462 196 L462 226 Z" fill="#F43F5E" />
      <path d="M300 252 L462 226 L462 256 Z" fill="#F59E0B" />
      <path d="M300 254 L462 256 L462 286 Z" fill="#22C55E" />
      <path d="M300 256 L462 286 L462 316 Z" fill="#06B6D4" />
      <path d="M300 258 L462 316 L462 346 Z" fill="#8B5CF6" />
      <path d="M256 104 L370 382 L142 382 Z" fill="#E0E7FF" />
      <path d="M256 104 L256 382 L142 382 Z" fill="#FFFFFF" fillOpacity="0.45" />
      <path d="M256 104 L370 382 L142 382 Z" stroke="#FFFFFF" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  )
}

/** 品牌光谱条 */
export function PrismSpectrum({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-[3px] w-full bg-gradient-to-r from-rose-500 via-amber-400 via-emerald-500 via-cyan-500 to-violet-500 ${className}`}
    />
  )
}
