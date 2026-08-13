export default function PhoneShell({ children, withBottomPadding = false }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[430px] bg-white">
      <div className={withBottomPadding ? "pb-24" : ""}>{children}</div>
    </div>
  )
}
