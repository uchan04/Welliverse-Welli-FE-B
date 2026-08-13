import { useState } from "react"

function WheelColumn({ values, index, onChange, format }) {
  const wrap = (i) => (i + values.length) % values.length
  const rows = [wrap(index - 1), index, wrap(index + 1)]

  return (
    <div className="relative flex w-full flex-col items-center">
      {rows.map((i, pos) => (
        <button
          key={pos}
          type="button"
          onClick={() => onChange(i)}
          className={`w-full py-3 text-center transition ${
            pos === 1 ? "text-[19px] font-bold text-ink" : "text-[16px] font-medium text-faint"
          }`}
        >
          {format ? format(values[i]) : values[i]}
        </button>
      ))}
    </div>
  )
}

export default function TimePickerModal({ open, title, period, hour, minute, onChange, onClose, onConfirm, caption }) {
  if (!open) return null

  const periods = ["오전", "오후"]
  const hours = Array.from({ length: 12 }, (_, i) => i + 1)
  const minutes = Array.from({ length: 60 }, (_, i) => i)

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[430px] rounded-t-3xl bg-white pb-6">
        <div className="flex justify-center pt-2.5 pb-1">
          <span className="h-1 w-9 rounded-full bg-line" />
        </div>
        <div className="flex items-center justify-between px-5 py-3">
          <button type="button" onClick={onClose} className="text-[14px] font-semibold text-muted">
            취소
          </button>
          <p className="text-[15px] font-bold text-ink">{title}</p>
          <button type="button" onClick={onConfirm} className="text-[14px] font-bold text-primary">
            완료
          </button>
        </div>

        <div className="relative mx-5 mt-1">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-11 -translate-y-1/2 rounded-xl bg-primary-light" />
          <div className="relative grid grid-cols-3 gap-2">
            <WheelColumn
              values={periods}
              index={period}
              onChange={(i) => onChange({ period: i })}
            />
            <WheelColumn values={hours} index={hour} onChange={(i) => onChange({ hour: i })} />
            <WheelColumn
              values={minutes}
              index={minute}
              onChange={(i) => onChange({ minute: i })}
              format={(v) => String(v).padStart(2, "0")}
            />
          </div>
        </div>

        {caption && (
          <p className="mt-4 text-center text-[13px] font-semibold text-muted">{caption}</p>
        )}
      </div>
    </div>
  )
}
