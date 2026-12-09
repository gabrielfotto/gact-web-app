"use client"

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
import { useEffect } from "react"

import {
  THEME_COOKIE,
  isThemePreference,
  resolveSharedDomain,
  syncLocalStorage,
  writeSharedCookie,
} from "@/lib/shared-prefs"

function ThemeCookieSync() {
  const { theme } = useTheme()

  useEffect(() => {
    if (!isThemePreference(theme)) {
      return
    }
    writeSharedCookie(
      THEME_COOKIE,
      theme,
      resolveSharedDomain(process.env.NEXT_PUBLIC_SHARED_COOKIE_DOMAIN),
    )
    syncLocalStorage(THEME_COOKIE, theme)
  }, [theme])

  return null
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      storageKey={THEME_COOKIE}
      disableTransitionOnChange
    >
      <ThemeCookieSync />
      {children}
    </NextThemesProvider>
  )
}
