import type { DayProgressState, LearningStep } from '../utils/progress'

export type ThemeMode = 'A' | 'B' | 'C'
export type ColorMode = 'light' | 'dark'

export type LearningState = {
  currentDay: number
  completedStepsByDay: Record<number, DayProgressState>
  themeMode: ThemeMode
  colorMode: ColorMode
}

const createInitialState = (): LearningState => ({
  currentDay: 1,
  completedStepsByDay: {},
  themeMode: 'A',
  colorMode: 'light',
})

const themeOrder: ThemeMode[] = ['A', 'B', 'C']

const getNextThemeMode = (current: ThemeMode): ThemeMode => {
  const currentIndex = themeOrder.indexOf(current)
  const nextIndex = (currentIndex + 1) % themeOrder.length
  return themeOrder[nextIndex]
}

const getNextColorMode = (current: ColorMode): ColorMode => (current === 'light' ? 'dark' : 'light')

let state: LearningState = createInitialState()
const listeners = new Set<() => void>()

const notify = (): void => {
  listeners.forEach((listener) => listener())
}

export const useLearningStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },

  getState(): LearningState {
    return state
  },

  reset(): void {
    state = createInitialState()
    notify()
  },

  setCurrentDay(day: number): void {
    state = {
      ...state,
      currentDay: day,
    }
    notify()
  },

  setThemeMode(mode: ThemeMode): void {
    state = {
      ...state,
      themeMode: mode,
    }
    notify()
  },

  setColorMode(mode: ColorMode): void {
    state = {
      ...state,
      colorMode: mode,
    }
    notify()
  },

  switchThemeMode(): ThemeMode {
    const nextMode = getNextThemeMode(state.themeMode)
    state = {
      ...state,
      themeMode: nextMode,
    }
    notify()
    return nextMode
  },

  toggleColorMode(): ColorMode {
    const nextMode = getNextColorMode(state.colorMode)
    state = {
      ...state,
      colorMode: nextMode,
    }
    notify()
    return nextMode
  },

  setStepCompleted(day: number, step: LearningStep, completed: boolean): void {
    const dayProgress = state.completedStepsByDay[day] ?? {}

    state = {
      ...state,
      completedStepsByDay: {
        ...state.completedStepsByDay,
        [day]: {
          ...dayProgress,
          [step]: completed,
        },
      },
    }
    notify()
  },
}
