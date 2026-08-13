export default function WaterGlass({ percent }) {
  const pct = Math.max(0, Math.min(100, percent))
  const glassPath = "M22,6 L138,6 L116,208 Q116,214 110,214 L50,214 Q44,214 44,208 Z"
  const fillTop = 6 + (208 - 6) * (1 - pct / 100)

  return (
    <svg width="160" height="220" viewBox="0 0 160 220" className="mx-auto">
      <defs>
        <clipPath id="glassClip">
          <path d={glassPath} />
        </clipPath>
        <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9AD0FF" />
          <stop offset="100%" stopColor="#3E8EF7" />
        </linearGradient>
      </defs>
      <path d={glassPath} fill="#F4F8FD" stroke="#E1E9F5" strokeWidth="3" />
      <g clipPath="url(#glassClip)">
        <rect x="0" y={fillTop} width="160" height="220" fill="url(#waterGrad)" />
        <rect x="0" y={fillTop} width="160" height="4" fill="#CFE8FF" opacity="0.7" />
      </g>
      <path d={glassPath} fill="none" stroke="#D5E1F2" strokeWidth="3" />
    </svg>
  )
}
