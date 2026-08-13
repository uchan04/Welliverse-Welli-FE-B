import { useState } from "react"
import DatePill from "../components/DatePill"
import PrimaryButton from "../components/PrimaryButton"
import { useRecords } from "../context/RecordsContext"

const TYPES = [
  { key: "walk", label: "걷기", emoji: "🚶", rate: 4 },
  { key: "run", label: "달리기", emoji: "🏃", rate: 7.1 },
  { key: "bike", label: "자전거", emoji: "🚴", rate: 6 },
  { key: "weight", label: "웨이트", emoji: "🏋️", rate: 6.5 },
  { key: "yoga", label: "요가", emoji: "🧘", rate: 3 },
  { key: "etc", label: "기타", emoji: "⋯", rate: 5 },
]
const PRESETS = [15, 30, 45, 60]
const INTENSITIES = ["낮음", "보통", "높음"]

export default function Exercise() {
  const { logExercise } = useRecords()
  const [type, setType] = useState("run")
  const [minutes, setMinutes] = useState(45)
  const [intensity, setIntensity] = useState("보통")
  const [saved, setSaved] = useState(false)

  const rate = TYPES.find((t) => t.key === type).rate
  const intensityFactor = intensity === "낮음" ? 0.8 : intensity === "높음" ? 1.2 : 1
  const calories = Math.round(minutes * rate * intensityFactor)

  const handleSave = () => {
    logExercise({ type, minutes, intensity, calories })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="px-4 pb-8">
      <DatePill />
      <h1 className="mt-4 text-[19px] font-extrabold text-ink">오늘 어떤 운동을 했나요?</h1>

      <h2 className="mt-6 text-[14px] font-bold text-ink">운동 종류</h2>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {TYPES.map((t) => {
          const active = t.key === type
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setType(t.key)}
              className={`flex flex-col items-center gap-2 rounded-2xl border py-4 text-[12px] font-bold transition ${
                active ? "border-primary bg-primary text-white" : "border-line bg-white text-muted"
              }`}
            >
              <span className="text-xl">{t.emoji}</span>
              {t.label}
            </button>
          )
        })}
      </div>

      <h2 className="mt-7 text-[14px] font-bold text-ink">운동 시간</h2>
      <div className="mt-3 flex items-center justify-center gap-6 rounded-2xl border border-line bg-white py-5">
        <button
          type="button"
          onClick={() => setMinutes((m) => Math.max(5, m - 5))}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-primary active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
        <p className="text-[26px] font-extrabold text-ink">
          {minutes}
          <span className="text-[15px] font-bold text-muted"> 분</span>
        </p>
        <button
          type="button"
          onClick={() => setMinutes((m) => m + 5)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-light text-primary active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setMinutes(p)}
            className={`rounded-xl border py-2.5 text-[13px] font-bold transition ${
              minutes === p ? "border-primary bg-primary text-white" : "border-line bg-white text-muted"
            }`}
          >
            {p}분
          </button>
        ))}
      </div>

      <h2 className="mt-7 text-[14px] font-bold text-ink">운동 강도</h2>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {INTENSITIES.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIntensity(i)}
            className={`rounded-xl border py-3 text-[13px] font-bold transition ${
              intensity === i ? "border-primary bg-primary-light text-primary" : "border-line bg-white text-muted"
            }`}
          >
            {i}
          </button>
        ))}
      </div>

      <div className="mt-7 flex items-center gap-4 rounded-2xl bg-[#FDEFEC] px-5 py-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FDE0D8] text-2xl">
          🔥
        </div>
        <div>
          <p className="text-[13px] font-semibold text-muted">예상 소모 칼로리</p>
          <p className="mt-0.5 text-[19px] font-extrabold text-ink">
            약 <span className="text-primary">{calories}</span> kcal
          </p>
        </div>
      </div>

      <PrimaryButton className="mt-6" onClick={handleSave}>
        {saved ? "저장 완료 ✓" : "운동 기록 저장"}
      </PrimaryButton>
    </div>
  )
}
