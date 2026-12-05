import { ApiError, parseApiErrorBody } from "@/lib/api/errors"
import { clearSignedIn } from "@/lib/auth/session-flag"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  body?: unknown
  auth?: boolean
  /** Evita loop infinito no refresh. */
  skipRefresh?: boolean
}

type SessionResponse = {
  expiresIn: number
}

let refreshPromise: Promise<boolean> | null = null

async function refreshSession(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        await apiRequest<SessionResponse>("/users/token/refresh", {
          method: "POST",
          skipRefresh: true,
        })
        return true
      } catch {
        clearSignedIn()
        return false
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

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "include",
  })

  if (response.status === 401 && auth && !skipRefresh) {
    const refreshed = await refreshSession()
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
