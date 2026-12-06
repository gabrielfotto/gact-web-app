import { SESSION_FLAG_COOKIE } from "@/lib/auth/constants"

function sessionFlagAttributes(maxAge: number) {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : ""
  // Strict em HTTPS (mesmo host da API); Lax em HTTP local.
  const sameSite = secure ? "Strict" : "Lax"
  return `Path=/; Max-Age=${maxAge}; SameSite=${sameSite}${secure}`
}

export function markSignedIn() {
  if (typeof document === "undefined") return
  document.cookie = `${SESSION_FLAG_COOKIE}=1; ${sessionFlagAttributes(60 * 60 * 24 * 30)}`
}

export function clearSignedIn() {
  if (typeof document === "undefined") return
  document.cookie = `${SESSION_FLAG_COOKIE}=; ${sessionFlagAttributes(0)}`
}
