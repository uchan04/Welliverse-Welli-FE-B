import { useNavigate } from "react-router-dom"
import Card from "../components/Card"
import { todayLabel } from "../utils/date"
import { useRecords } from "../context/RecordsContext"
import { computeAnalysis } from "../lib/analysis"

export default function Home() {
  const navigate = useNavigate()
  const { records } = useRecords()
  const { water, meal, exercise, sleep, skin } = records
  const { total } = computeAnalysis(records)

  const cards = [
    {
      to: "/water",
      label: "물 섭취",
      value: `${water.amount.toLocaleString()}ml`,
      sub: `목표 ${water.goal.toLocaleString()}ml`,
      emoji: "💧",
      bg: "bg-[#EAF3FE]",
    },
    {
      to: "/meal",
      label: "식사 기록",
      value: meal.count > 0 ? `${meal.count}식 기록` : "아직 기록 없음",
      sub: "사진으로 분석하기",
      emoji: "🍽️",
      bg: "bg-[#FFF1EA]",
    },
    {
      to: "/exercise",
      label: "운동 기록",
      value: exercise.logged ? `${exercise.minutes}분` : "아직 기록 없음",
      sub: exercise.logged ? `약 ${exercise.calories}kcal` : "탭해서 기록하기",
      emoji: "🏃",
      bg: "bg-primary-light",
    },
    {
      to: "/sleep",
      label: "수면 기록",
      value: sleep.logged
        ? `${Math.floor(sleep.totalMinutes / 60)}시간 ${String(sleep.totalMinutes % 60).padStart(2, "0")}분`
        : "아직 기록 없음",
      sub: sleep.logged ? `${sleep.sleepLabel} ~ ${sleep.wakeLabel}` : "탭해서 기록하기",
      emoji: "🌙",
      bg: "bg-[#EFEFFB]",
    },
    {
      to: "/skin",
      label: "피부 상태",
      value: skin.logged ? "오늘 기록됨" : "아직 기록 없음",
      sub: skin.logged ? "AI 분석 완료" : "사진을 찍어보세요",
      emoji: "✨",
      bg: "bg-[#FDEFF6]",
    },
  ]

  return (
    <div className="px-4 pb-6 pt-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold text-muted">{todayLabel()}</p>
          <h1 className="mt-1 text-[22px] font-extrabold text-ink">안녕하세요 👋</h1>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-light text-lg font-bold text-primary">
          W
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigate("/analysis")}
        className="mt-5 flex w-full items-center gap-4 rounded-2xl bg-ink px-5 py-4 text-left active:opacity-90"
      >
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl">
          🧭
        </div>
        <div className="flex-1">
          <p className="text-[13px] font-semibold text-white/60">AI 종합 건강 점수</p>
          <p className="mt-0.5 text-[20px] font-extrabold text-white">
            {total}
            <span className="text-[13px] font-medium text-white/50"> / 100</span>
          </p>
        </div>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-white/50">
          <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <h2 className="mt-7 text-[15px] font-bold text-ink">오늘의 기록</h2>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {cards.map((r) => (
          <Card key={r.to} className="cursor-pointer p-4 transition active:scale-[0.98]">
            <button type="button" onClick={() => navigate(r.to)} className="flex w-full flex-col text-left">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${r.bg}`}>
                {r.emoji}
              </div>
              <p className="mt-3 text-[13px] font-semibold text-muted">{r.label}</p>
              <p className="mt-0.5 text-[16px] font-extrabold text-ink">{r.value}</p>
              <p className="mt-0.5 text-[11px] font-medium text-faint">{r.sub}</p>
            </button>
          </Card>
        ))}
      </div>
    </div>
  )
}
