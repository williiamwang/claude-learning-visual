export type DayStep = { title: string; minutes: number; required: boolean }

export type SourceMeta = {
  docsUrl: string
  courseUrl: string
  referenceUrl: string
  targetVersion: string
  verifiedAt: string
}

export type DayLesson = {
  concept: string
  example: {
    title: string
    prompt: string
    expected: string
  }
  pitfalls: string[]
  checklist: string[]
  miniQuiz: {
    question: string
    answer: string
  }
}

export type CourseDay = {
  day: number
  phase: string
  objective: string
  learn: DayStep
  practice: DayStep
  apply: DayStep
  reflect: DayStep
  doneDefinition: string
  sourceMeta: SourceMeta
  lesson: DayLesson
}
