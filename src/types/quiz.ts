export type Answer = {
  id: string
  label: string
}

export type Question = {
  id: string
  prompt: string
  options: Answer[]
  correctOptionId?: string
}

