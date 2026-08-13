import { createContext, useContext, useMemo, useState } from "react"

const RecordsContext = createContext(null)

const INITIAL_RECORDS = {
  water: { amount: 0, goal: 2000 },
  meal: { count: 0, photo: null },
  exercise: { logged: false, type: null, minutes: 0, intensity: null, calories: 0 },
  sleep: { logged: false, sleepLabel: "", wakeLabel: "", totalMinutes: 0, mood: null },
  skin: { logged: false, photo: null },
}

export function RecordsProvider({ children }) {
  const [records, setRecords] = useState(INITIAL_RECORDS)

  const actions = useMemo(
    () => ({
      addWater: (amount) =>
        setRecords((r) => ({
          ...r,
          water: { ...r.water, amount: Math.max(0, r.water.amount + amount) },
        })),
      logMeal: (photo) =>
        setRecords((r) => ({ ...r, meal: { count: r.meal.count + 1, photo } })),
      logExercise: (payload) =>
        setRecords((r) => ({ ...r, exercise: { logged: true, ...payload } })),
      logSleep: (payload) =>
        setRecords((r) => ({ ...r, sleep: { logged: true, ...payload } })),
      logSkin: (photo) => setRecords((r) => ({ ...r, skin: { logged: true, photo } })),
    }),
    []
  )

  const value = useMemo(() => ({ records, ...actions }), [records, actions])

  return <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>
}

export function useRecords() {
  const ctx = useContext(RecordsContext)
  if (!ctx) throw new Error("useRecords must be used within RecordsProvider")
  return ctx
}
