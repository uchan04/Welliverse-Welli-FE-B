export default function PrimaryButton({ children, icon = null, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-[15px] font-bold text-white transition active:scale-[0.98] active:bg-primary-dark ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
