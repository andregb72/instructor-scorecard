import { MoonStar, SunMedium } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

export default function DarkModeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/80 text-gb-navy shadow-lg backdrop-blur transition hover:scale-105 dark:border-white/10 dark:bg-white/8 dark:text-white"
      aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
    >
      {isDark ? <SunMedium size={20} /> : <MoonStar size={20} />}
    </button>
  )
}
