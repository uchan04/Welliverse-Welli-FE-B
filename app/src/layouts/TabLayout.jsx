import PhoneShell from "../components/PhoneShell"
import BottomNav from "../components/BottomNav"

export default function TabLayout({ children }) {
  return (
    <PhoneShell withBottomPadding>
      {children}
      <BottomNav />
    </PhoneShell>
  )
}
