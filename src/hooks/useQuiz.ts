import { useMemo, useState } from 'react'
import { type Question } from '../types/quiz'

const useQuiz = (questions: Question[]) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const selectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }))
  }

  const goNext = () => {
    setCurrentIndex((idx) => Math.min(idx + 1, questions.length - 1))
  }

  const goPrev = () => {
    setCurrentIndex((idx) => Math.max(idx - 1, 0))
  }

  const reset = () => {
    setCurrentIndex(0)
    setAnswers({})
  }

  const score = useMemo(() => {
    const correct = questions.filter(
      (q) => q.correctOptionId && answers[q.id] === q.correctOptionId,
    ).length
    return Math.round((correct / questions.length) * 100)
  }, [answers, questions])

  return {
    currentIndex,
    answers,
    selectOption,
    goNext,
    goPrev,
    reset,
    score,
  }
}

export default useQuiz

