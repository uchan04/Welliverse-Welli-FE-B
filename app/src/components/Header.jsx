import { useNavigate } from "react-router-dom"

export default function Header({ title, right = null }) {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-10 flex items-center bg-white/95 px-4 py-4 backdrop-blur">
      <button
        type="button"
        onClick={() => navigate(-1)}
        aria-label="뒤로 가기"
        className="flex h-9 w-9 items-center justify-center rounded-full text-ink active:bg-page"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M15 5L8 12L15 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <h1 className="flex-1 text-center text-[17px] font-bold text-ink">{title}</h1>
      <div className="flex h-9 w-9 items-center justify-center">{right}</div>
    </header>
  )
}
