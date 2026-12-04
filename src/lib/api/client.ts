import { ApiError, parseApiErrorBody } from "@/lib/api/errors"
import type { TokenPair } from "@/lib/api/types"
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAuthTokens,
} from "@/lib/auth/tokens"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  auth?: boolean
  /** Evita loop infinito no refresh. */
  skipRefresh?: boolean
}

let refreshPromise: Promise<TokenPair | null> | null = null

async function refreshTokens(): Promise<TokenPair | null> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshToken = getRefreshToken()
      if (!refreshToken) {
        return null
      }

      try {
        const tokens = await apiRequest<TokenPair>("/users/token/refresh", {
          method: "POST",
          body: { refreshToken },
          skipRefresh: true,
        })
        setAuthTokens(tokens)
        return tokens
      } catch {
        clearAuthTokens()
        return null
      } finally {
        refreshPromise = null
      }
    })()
  }

  return refreshPromise
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, auth = false, skipRefresh = false } = options
  const headers = new Headers()

  if (body !== undefined) {
    headers.set("Content-Type", "application/json")
  }

  if (auth) {
    const accessToken = getAccessToken()
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`)
    }
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 401 && auth && !skipRefresh) {
    const refreshed = await refreshTokens()
    if (refreshed) {
      return apiRequest<T>(path, { ...options, skipRefresh: true })
    }
  }

  if (response.status === 204) {
    return undefined as T
  }

  const text = await response.text()
  let parsed: unknown = null
  if (text) {
    try {
      parsed = JSON.parse(text) as unknown
    } catch {
      parsed = null
    }
  }

  if (!response.ok) {
    const errorBody = parseApiErrorBody(parsed)
    throw new ApiError(
      errorBody?.statusCode ?? response.status,
      errorBody?.message ?? "Erro inesperado",
      errorBody?.errorCode,
    )
  }

  return parsed as T
}
