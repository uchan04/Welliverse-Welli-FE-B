import DatePill from "../components/DatePill"
import WaterGlass from "../components/WaterGlass"
import { useRecords } from "../context/RecordsContext"

const SCALE = [2000, 1500, 1000, 500, 0]
const QUICK_ADDS = [
  { label: "물 반 컵", amount: 100, emoji: "🥤" },
  { label: "물 한 컵", amount: 250, emoji: "🧊" },
  { label: "생수 한 병", amount: 500, emoji: "🧴" },
]

export default function Water() {
  const { records, addWater } = useRecords()
  const { amount, goal } = records.water
  const percent = (amount / goal) * 100

  return (
    <div className="px-4 pb-8">
      <DatePill />

      <div className="mt-4">
        <p className="text-[32px] font-extrabold leading-none text-ink">
          {amount.toLocaleString()} <span className="text-[16px] font-bold text-muted">ml</span>
        </p>
        <p className="mt-1 text-[14px] font-semibold text-faint">/ {goal.toLocaleString()}ml</p>
      </div>

      <div className="mt-6 flex items-center justify-center gap-8">
        <WaterGlass percent={percent} />
        <div className="flex flex-col items-end gap-[26px] text-[12px] font-semibold text-faint">
          {SCALE.map((v) => {
            const closest = SCALE.reduce((a, b) => (Math.abs(amount - b) < Math.abs(amount - a) ? b : a))
            return (
              <span key={v} className={v === closest ? "text-ink" : ""}>
                {v.toLocaleString()}ml
              </span>
            )
          })}
        </div>
      </div>

      <h2 className="mt-8 text-[15px] font-bold text-ink">빠르게 추가</h2>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {QUICK_ADDS.map((q) => (
          <div key={q.label} className="flex flex-col items-center rounded-2xl border border-line bg-white px-2 py-4">
            <span className="text-2xl">{q.emoji}</span>
            <p className="mt-2 text-[12px] font-bold text-ink">{q.label}</p>
            <p className="text-[11px] font-medium text-faint">{q.amount}ml</p>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => addWater(-q.amount)}
                aria-label={`${q.label} 빼기`}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-page text-muted active:scale-95"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => addWater(q.amount)}
                aria-label={`${q.label} 추가`}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-light text-primary active:scale-95"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
