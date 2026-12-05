import { SESSION_FLAG_COOKIE } from "@/lib/auth/constants"

export function markSignedIn() {
  if (typeof document === "undefined") return
  document.cookie = `${SESSION_FLAG_COOKIE}=1; Path=/; Max-Age=${60 * 60 * 24 * 30}; SameSite=Lax`
}

export function clearSignedIn() {
  if (typeof document === "undefined") return
  document.cookie = `${SESSION_FLAG_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
}
