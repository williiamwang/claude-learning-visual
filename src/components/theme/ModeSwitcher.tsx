import { useLearningStore } from '../../state/useLearningStore'

const modeLabel: Record<'light' | 'dark', string> = {
  light: '浅色',
  dark: '深色',
}

export default function ModeSwitcher() {
  const handleSwitchMode = () => {
    const nextMode = useLearningStore.toggleColorMode()
    document.documentElement.dataset.mode = nextMode
  }

  const { colorMode } = useLearningStore.getState()

  return (
    <button type="button" className="switcher-btn" onClick={handleSwitchMode} aria-label="浅深色入口">
      外观：{modeLabel[colorMode]}
    </button>
  )
}
