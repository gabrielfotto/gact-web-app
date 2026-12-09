export const THEME_COOKIE = "ottodev-color-mode"
export const LOCALE_COOKIE = "ottodev_i18n"

export const THEME_VALUES = ["light", "dark", "system"] as const
export type ThemePreference = (typeof THEME_VALUES)[number]

export const LOCALE_VALUES = ["pt", "en"] as const
export type AppLocale = (typeof LOCALE_VALUES)[number]

export const LOCALE_HTML_LANG: Record<AppLocale, string> = {
  pt: "pt-BR",
  en: "en-US",
}

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export function isThemePreference(value: string | null | undefined): value is ThemePreference {
  return THEME_VALUES.includes(value as ThemePreference)
}

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return LOCALE_VALUES.includes(value as AppLocale)
}

export function resolveSharedDomain(configured?: string): string | undefined {
  const fromConfig = String(configured || "").trim()
  if (fromConfig) {
    return fromConfig
  }

  if (typeof window === "undefined") {
    return undefined
  }

  const host = window.location.hostname
  if (host === "ottodev.me" || host.endsWith(".ottodev.me")) {
    return ".ottodev.me"
  }

  return undefined
}

function secureSuffix() {
  if (typeof window === "undefined") {
    return ""
  }
  return window.location.protocol === "https:" ? "; Secure" : ""
}

export function clearHostOnlyCookie(name: string) {
  if (typeof document === "undefined") {
    return
  }
  document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secureSuffix()}`
}

export function readCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null
  }

  const match = document.cookie
    .split("; ")
    .map((part) => part.split("="))
    .find(([key]) => key === name)

  if (!match?.[1]) {
    return null
  }

  try {
    return decodeURIComponent(match[1])
  } catch {
    return match[1]
  }
}

export function writeSharedCookie(
  name: string,
  value: string,
  domain = resolveSharedDomain(
    typeof process !== "undefined"
      ? process.env.NEXT_PUBLIC_SHARED_COOKIE_DOMAIN
      : undefined,
  ),
) {
  if (typeof document === "undefined") {
    return
  }

  clearHostOnlyCookie(name)
  const domainPart = domain ? `; Domain=${domain}` : ""
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${COOKIE_MAX_AGE}; Path=/${domainPart}; SameSite=Lax${secureSuffix()}`
}

export function syncLocalStorage(name: string, value: string) {
  try {
    window.localStorage?.setItem(name, value)
  } catch {
    // ignore quota / private mode
  }
}

export function readLocalStorage(name: string): string | null {
  try {
    return window.localStorage?.getItem(name) ?? null
  } catch {
    return null
  }
}

/** Inline script: clear host-only theme cookie, mirror shared cookie → localStorage before paint. */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){var n='${THEME_COOKIE}';var s=location.protocol==='https:'?'; Secure':'';document.cookie=n+'=; Max-Age=0; Path=/; SameSite=Lax'+s;var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));var v=m&&decodeURIComponent(m[1]);if(v==='light'||v==='dark'||v==='system'){try{localStorage.setItem(n,v)}catch(e){}}})();`

/** Inline script: seed locale from shared cookie before React hydrates. */
export const LOCALE_BOOTSTRAP_SCRIPT = `(function(){var n='${LOCALE_COOKIE}';var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));var v=m&&decodeURIComponent(m[1]);if(v==='pt'||v==='en'){try{localStorage.setItem(n,v)}catch(e){}document.documentElement.lang=v==='en'?'en-US':'pt-BR'}})();`
