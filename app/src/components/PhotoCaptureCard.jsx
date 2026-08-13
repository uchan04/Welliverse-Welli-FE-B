import { useRef, useState } from "react"
import PrimaryButton from "./PrimaryButton"

const CORNERS = [
  "top-3 left-3 border-t-2 border-l-2 rounded-tl-md",
  "top-3 right-3 border-t-2 border-r-2 rounded-tr-md",
  "bottom-3 left-3 border-b-2 border-l-2 rounded-bl-md",
  "bottom-3 right-3 border-b-2 border-r-2 rounded-br-md",
]

export default function PhotoCaptureCard({ placeholderEmoji, placeholderBg, recent, onCapture }) {
  const inputRef = useRef(null)
  const [photo, setPhoto] = useState(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPhoto(url)
    onCapture?.(url)
  }

  return (
    <>
      <div className={`relative aspect-square overflow-hidden rounded-2xl border border-line ${placeholderBg}`}>
        {photo ? (
          <img src={photo} alt="기록 사진" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-6xl">{placeholderEmoji}</div>
        )}
        <div className="pointer-events-none absolute inset-8 rounded-lg border-2 border-dashed border-primary/70">
          {CORNERS.map((c) => (
            <span key={c} className={`absolute h-4 w-4 border-primary ${c}`} />
          ))}
        </div>
      </div>

      <input ref={inputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />

      <PrimaryButton
        className="mt-4"
        onClick={() => inputRef.current?.click()}
        icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 8h2.5l1-2h9l1 2H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="14" r="3.2" stroke="currentColor" strokeWidth="2" />
          </svg>
        }
      >
        사진 찍고 AI 분석하기
      </PrimaryButton>

      <h2 className="mt-7 text-[15px] font-bold text-ink">최근 기록 사진</h2>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {recent.map((emoji, i) => (
          <div
            key={i}
            className={`flex aspect-square items-center justify-center rounded-xl text-xl ${placeholderBg}`}
          >
            {emoji}
          </div>
        ))}
      </div>
    </>
  )
}
