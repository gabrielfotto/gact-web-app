"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"

import { translate, type MessageKey } from "@/i18n"
import {
  LOCALE_COOKIE,
  LOCALE_HTML_LANG,
  type AppLocale,
  isAppLocale,
  readCookie,
  readLocalStorage,
  resolveSharedDomain,
  syncLocalStorage,
  writeSharedCookie,
} from "@/lib/shared-prefs"

type LocaleContextValue = {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
  t: (key: MessageKey, params?: Record<string, string | number>) => string
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function readInitialLocale(): AppLocale {
  if (typeof window === "undefined") {
    return "pt"
  }

  const fromCookie = readCookie(LOCALE_COOKIE)
  if (isAppLocale(fromCookie)) {
    return fromCookie
  }

  const fromStorage = readLocalStorage(LOCALE_COOKIE)
  if (isAppLocale(fromStorage)) {
    return fromStorage
  }

  return "pt"
}

function persistLocale(locale: AppLocale) {
  writeSharedCookie(
    LOCALE_COOKIE,
    locale,
    resolveSharedDomain(process.env.NEXT_PUBLIC_SHARED_COOKIE_DOMAIN),
  )
  syncLocalStorage(LOCALE_COOKIE, locale)
  document.documentElement.lang = LOCALE_HTML_LANG[locale]
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>("pt")

  useEffect(() => {
    const initial = readInitialLocale()
    setLocaleState(initial)
    persistLocale(initial)
  }, [])

  const setLocale = useCallback((next: AppLocale) => {
    setLocaleState(next)
    persistLocale(next)
  }, [])

  const t = useCallback(
    (key: MessageKey, params?: Record<string, string | number>) =>
      translate(locale, key, params),
    [locale],
  )

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t],
  )

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return ctx
}
