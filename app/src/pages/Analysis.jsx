import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts"
import Card from "../components/Card"
import { useRecords } from "../context/RecordsContext"
import { computeAnalysis } from "../lib/analysis"

export default function Analysis() {
  const { records } = useRecords()
  const { total, categories, comment } = computeAnalysis(records)
  const data = Object.entries(categories).map(([axis, value]) => ({ axis, value }))

  return (
    <div className="px-4 pb-6 pt-6">
      <h1 className="text-[20px] font-extrabold text-ink">AI 건강 분석</h1>

      <Card className="mt-4 bg-page">
        <p className="text-[13px] font-semibold text-muted">종합 점수</p>
        <p className="mt-1 text-[32px] font-extrabold text-ink">
          {total}
          <span className="text-[15px] font-semibold text-faint"> / 100</span>
        </p>
      </Card>

      <div className="mt-2 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="72%">
            <PolarGrid stroke="#E7E5F0" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: "#201c3f", fontSize: 12, fontWeight: 600 }}
            />
            <Radar
              dataKey="value"
              stroke="#5A48D8"
              strokeWidth={2}
              fill="#6C5CE5"
              fillOpacity={0.55}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <Card className="mt-2 border-none bg-primary-light">
        <p className="text-[14px] font-semibold leading-relaxed text-ink">{comment}</p>
      </Card>
    </div>
  )
}
