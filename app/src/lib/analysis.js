const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)))

const MOOD_SCORE = { bad: 40, ok: 60, good: 80, great: 100 }

// TODO: 실제 서비스에서는 이 함수를 오늘의 기록(records)을 서버로 보내
// AI 건강 분석 API 응답으로 교체할 예정. 지금은 API 연동 전까지 화면을
// 완성하기 위한 임시 규칙 기반 점수 계산입니다.
export function computeAnalysis(records) {
  const { water, meal, exercise, sleep, skin } = records

  const categories = {
    피부: skin.logged ? 80 : 0,
    운동: exercise.logged ? clamp((exercise.calories / 400) * 100) : 0,
    스트레스: sleep.logged ? MOOD_SCORE[sleep.mood] ?? 60 : 0,
    영양: clamp(meal.count * 40 + (water.amount / water.goal) * 60),
    수면: sleep.logged ? clamp((sleep.totalMinutes / 480) * 100) : 0,
  }

  const total = clamp(Object.values(categories).reduce((sum, v) => sum + v, 0) / 5)
  const loggedCount = [water.amount > 0, meal.count > 0, exercise.logged, sleep.logged, skin.logged].filter(
    Boolean
  ).length

  const comment =
    loggedCount === 0
      ? "아직 오늘의 기록이 없어요. 기록을 남기면 건강 점수를 계산해드려요."
      : "오늘 기록을 바탕으로 계산한 점수예요. 기록이 쌓일수록 더 정확해져요."

  return { total, categories, comment, loggedCount }
}
