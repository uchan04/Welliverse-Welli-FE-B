import PhoneShell from "../components/PhoneShell"
import Header from "../components/Header"

export default function DetailLayout({ title, right, children }) {
  return (
    <PhoneShell>
      <Header title={title} right={right} />
      {children}
    </PhoneShell>
  )
}
