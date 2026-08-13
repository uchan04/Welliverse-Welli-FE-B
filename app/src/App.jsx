import { BrowserRouter, Routes, Route } from "react-router-dom"
import { RecordsProvider } from "./context/RecordsContext"
import TabLayout from "./layouts/TabLayout"
import DetailLayout from "./layouts/DetailLayout"

import Home from "./pages/Home"
import My from "./pages/My"
import Analysis from "./pages/Analysis"
import Water from "./pages/Water"
import Skin from "./pages/Skin"
import Exercise from "./pages/Exercise"
import Sleep from "./pages/Sleep"
import Meal from "./pages/Meal"

export default function App() {
  return (
    <BrowserRouter>
      <RecordsProvider>
        <Routes>
          <Route path="/" element={<TabLayout><Home /></TabLayout>} />
          <Route path="/analysis" element={<TabLayout><Analysis /></TabLayout>} />
          <Route path="/my" element={<TabLayout><My /></TabLayout>} />

          <Route path="/water" element={<DetailLayout title="물 섭취 기록"><Water /></DetailLayout>} />
          <Route path="/skin" element={<DetailLayout title="피부 상태 기록"><Skin /></DetailLayout>} />
          <Route path="/exercise" element={<DetailLayout title="운동 기록"><Exercise /></DetailLayout>} />
          <Route path="/sleep" element={<DetailLayout title="수면 기록"><Sleep /></DetailLayout>} />
          <Route path="/meal" element={<DetailLayout title="식사 기록"><Meal /></DetailLayout>} />
        </Routes>
      </RecordsProvider>
    </BrowserRouter>
  )
}
