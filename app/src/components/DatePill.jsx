import { todayLabel } from "../utils/date"

export default function DatePill({ label }) {
  return (
    <div className="flex justify-center">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3.5 py-1.5 text-[13px] font-semibold text-primary">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d="M3 9H21" stroke="currentColor" strokeWidth="2" />
          <path d="M8 3V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 3V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {label ?? todayLabel()}
      </div>
    </div>
  )
}
