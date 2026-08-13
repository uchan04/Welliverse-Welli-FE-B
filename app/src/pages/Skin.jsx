import DatePill from "../components/DatePill"
import PhotoCaptureCard from "../components/PhotoCaptureCard"
import { useRecords } from "../context/RecordsContext"

export default function Skin() {
  const { logSkin } = useRecords()

  return (
    <div className="px-4 pb-8">
      <DatePill />
      <div className="mt-4">
        <PhotoCaptureCard
          placeholderEmoji="🧑‍⚕️"
          placeholderBg="bg-[#FDEFF6]"
          recent={["🧴", "🌿", "🧑‍⚕️", "💆"]}
          onCapture={logSkin}
        />
      </div>
    </div>
  )
}
