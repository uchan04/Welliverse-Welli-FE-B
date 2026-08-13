import { useState } from "react"
import DatePill from "../components/DatePill"
import PrimaryButton from "../components/PrimaryButton"
import TimePickerModal from "../components/TimePickerModal"
import { useRecords } from "../context/RecordsContext"

const MOODS = [
  { key: "bad", label: "나쁨", emoji: "😞" },
  { key: "ok", label: "보통", emoji: "😐" },
  { key: "good", label: "좋음", emoji: "🙂" },
  { key: "great", label: "매우 좋음", emoji: "😄" },
]

function toLabel(t) {
  const period = t.period === 0 ? "오전" : "오후"
  const hour = t.hour + 1
  return `${period} ${String(hour).padStart(2, "0")}:${String(t.minute).padStart(2, "0")}`
}

function toMinutes(t) {
  let h = t.hour + 1
  if (t.period === 0) {
    if (h === 12) h = 0
  } else if (h !== 12) {
    h += 12
  }
  return h * 60 + t.minute
}

export default function Sleep() {
  const { logSleep } = useRecords()
  const [sleepTime, setSleepTime] = useState({ period: 1, hour: 10, minute: 30 })
  const [wakeTime, setWakeTime] = useState({ period: 0, hour: 6, minute: 30 })
  const [mood, setMood] = useState("ok")
  const [modal, setModal] = useState(null)
  const [draft, setDraft] = useState(null)
  const [saved, setSaved] = useState(false)

  const sleepMin = toMinutes(sleepTime)
  const wakeMin = toMinutes(wakeTime)
  const totalMin = ((wakeMin - sleepMin) % 1440 + 1440) % 1440
  const hours = Math.floor(totalMin / 60)
  const minutes = totalMin % 60

  const openModal = (which) => {
    setDraft(which === "sleep" ? sleepTime : wakeTime)
    setModal(which)
  }

  const confirmModal = () => {
    if (modal === "sleep") setSleepTime(draft)
    if (modal === "wake") setWakeTime(draft)
    setModal(null)
  }

  const handleSave = () => {
    logSleep({
      sleepLabel: toLabel(sleepTime),
      wakeLabel: toLabel(wakeTime),
      totalMinutes: totalMin,
      mood,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="px-4 pb-8">
      <DatePill />
      <h1 className="mt-4 text-[19px] font-extrabold text-ink">어젯밤 수면을 기록해요</h1>

      <button
        type="button"
        onClick={() => openModal("sleep")}
        className="mt-5 flex w-full items-center justify-between rounded-2xl border border-line bg-white px-4 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">🌙</span>
          <div>
            <p className="text-[12px] font-semibold text-muted">잠든 시간</p>
            <p className="mt-0.5 text-[18px] font-extrabold text-ink">{toLabel(sleepTime)}</p>
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-faint">
          <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => openModal("wake")}
        className="mt-3 flex w-full items-center justify-between rounded-2xl border border-line bg-white px-4 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">☀️</span>
          <div>
            <p className="text-[12px] font-semibold text-muted">일어난 시간</p>
            <p className="mt-0.5 text-[18px] font-extrabold text-ink">{toLabel(wakeTime)}</p>
          </div>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-faint">
          <path d="M9 5L16 12L9 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="mt-3 rounded-2xl bg-primary-light px-5 py-4 text-center">
        <p className="text-[13px] font-semibold text-primary/80">총 수면</p>
        <p className="mt-1 text-[24px] font-extrabold text-primary">
          {hours}시간 {String(minutes).padStart(2, "0")}분
        </p>
      </div>

      <h2 className="mt-7 text-[14px] font-bold text-ink">수면의 질은 어땠나요?</h2>
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {MOODS.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setMood(m.key)}
            className={`flex flex-col items-center gap-2 rounded-2xl border py-4 text-[12px] font-bold transition ${
              mood === m.key ? "border-primary bg-primary-light text-primary" : "border-line bg-white text-muted"
            }`}
          >
            <span className="text-2xl">{m.emoji}</span>
            {m.label}
          </button>
        ))}
      </div>

      <PrimaryButton className="mt-7" onClick={handleSave}>
        {saved ? "저장 완료 ✓" : "수면 기록 저장"}
      </PrimaryButton>

      <TimePickerModal
        open={modal !== null}
        title={modal === "sleep" ? "잠든 시간" : "일어난 시간"}
        period={draft?.period ?? 0}
        hour={draft?.hour ?? 0}
        minute={draft?.minute ?? 0}
        onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))}
        onClose={() => setModal(null)}
        onConfirm={confirmModal}
        caption={draft ? `${modal === "sleep" ? "🌙" : "☀️"} ${toLabel(draft)}에 ${modal === "sleep" ? "잠들었어요" : "일어났어요"}` : ""}
      />
    </div>
  )
}
