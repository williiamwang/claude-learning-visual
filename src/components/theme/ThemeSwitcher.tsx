import { useLearningStore } from '../../state/useLearningStore'

const themeLabel: Record<'A' | 'B' | 'C', string> = {
  A: 'A 主题 · 极简银白',
  B: 'B 主题 · 柔和深空',
  C: 'C 主题 · 成长激励',
}

export default function ThemeSwitcher() {
  const handleSwitchTheme = () => {
    const nextTheme = useLearningStore.switchThemeMode()
    document.documentElement.dataset.theme = nextTheme
  }

  const { themeMode } = useLearningStore.getState()

  return (
    <button type="button" className="switcher-btn" onClick={handleSwitchTheme} aria-label="主题切换入口">
      主题：{themeLabel[themeMode]}
    </button>
  )
}
