import Card from "../components/Card"

const menu = [
  { label: "내 기록 히스토리", emoji: "📅" },
  { label: "목표 설정", emoji: "🎯" },
  { label: "알림 설정", emoji: "🔔" },
  { label: "앱 설정", emoji: "⚙️" },
]

export default function My() {
  return (
    <div className="px-4 pb-6 pt-6">
      <h1 className="text-[20px] font-extrabold text-ink">마이</h1>

      <Card className="mt-4 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-light text-2xl">
          🙂
        </div>
        <div>
          <p className="text-[15px] font-bold text-ink">건강한 사용자님</p>
          <p className="mt-0.5 text-[12px] font-medium text-muted">Welli와 함께한 지 12일째</p>
        </div>
      </Card>

      <div className="mt-5 space-y-2">
        {menu.map((m) => (
          <button
            key={m.label}
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-left active:bg-page"
          >
            <span className="text-lg">{m.emoji}</span>
            <span className="flex-1 text-[14px] font-semibold text-ink">{m.label}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-faint">
              <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
