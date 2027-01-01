'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { ThemeToggler } from '@/components/velora/theme-toggler'

const subscribe = () => () => {}

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const isDark = hydrated && resolvedTheme === 'dark'

  return (
    <ThemeToggler
      isDark={isDark}
      onToggle={() => setTheme(isDark ? 'light' : 'dark')}
      className="size-10 rounded-full"
    />
  )
}
