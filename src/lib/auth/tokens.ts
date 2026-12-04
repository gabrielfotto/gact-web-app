import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_MAX_AGE_SECONDS,
} from "@/lib/auth/constants"
import type { TokenPair } from "@/lib/api/types"

function readCookie(name: string): string | null {
  if (typeof document === "undefined") {
    return null
  }

  const prefix = `${name}=`
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim()
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length))
    }
  }

  return null
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  document.cookie = [
    `${name}=${encodeURIComponent(value)}`,
    "Path=/",
    `Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`,
    "SameSite=Lax",
  ].join("; ")
}

function clearCookie(name: string) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`
}

export function getAccessToken(): string | null {
  return readCookie(ACCESS_TOKEN_COOKIE)
}

export function getRefreshToken(): string | null {
  return readCookie(REFRESH_TOKEN_COOKIE)
}

export function hasAuthCookies(): boolean {
  return Boolean(getAccessToken() || getRefreshToken())
}

export function setAuthTokens(tokens: TokenPair) {
  writeCookie(ACCESS_TOKEN_COOKIE, tokens.accessToken, tokens.expiresIn)
  writeCookie(
    REFRESH_TOKEN_COOKIE,
    tokens.refreshToken,
    REFRESH_TOKEN_MAX_AGE_SECONDS,
  )
}

export function clearAuthTokens() {
  clearCookie(ACCESS_TOKEN_COOKIE)
  clearCookie(REFRESH_TOKEN_COOKIE)
}
